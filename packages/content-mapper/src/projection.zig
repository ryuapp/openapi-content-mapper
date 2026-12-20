const std = @import("std");
const byte_string = @import("equal.zig");
const syntax = @import("document.zig");
const hashes = @import("hash.zig");
const NodeId = syntax.NodeId;
const Allocator = std.mem.Allocator;

pub const Mode = enum(u2) { input, output, multipart };
pub const prefix = "#/x-openapi-content-mapper-projections/";
const Entry = struct { source: NodeId, mode: Mode, defaults: bool, id: NodeId, external: ?u32 = null, value: ?NodeId = null };

// Node IDs are dense. Two bits per mode/default pair avoid hashing every
// visited schema while keeping unknown, false and true distinct.
const NeededCache = struct {
    allocator: Allocator,
    states: std.ArrayList(u16) = .empty,

    fn init(allocator: Allocator) NeededCache {
        return .{ .allocator = allocator };
    }
    fn get(self: *const NeededCache, cache_key: u64) ?bool {
        const index: usize = @intCast(cache_key >> 3);
        if (index >= self.states.items.len) return null;
        const shift: u4 = @intCast((cache_key & 7) * 2);
        return switch ((self.states.items[index] >> shift) & 3) {
            1 => false,
            2 => true,
            else => null,
        };
    }
    fn put(self: *NeededCache, cache_key: u64, value: bool) !void {
        const index: usize = @intCast(cache_key >> 3);
        if (index >= self.states.items.len) {
            const previous = self.states.items.len;
            try self.states.resize(self.allocator, index + 1);
            @memset(self.states.items[previous..], 0);
        }
        const shift: u4 = @intCast((cache_key & 7) * 2);
        const state: u16 = if (value) 2 else 1;
        self.states.items[index] = (self.states.items[index] & ~(@as(u16, 3) << shift)) | (state << shift);
    }
};

const Walk = struct {
    allocator: Allocator,
    flags: std.ArrayList(u32) = .empty,
    visited: std.ArrayList(NodeId) = .empty,
    pending: std.ArrayList(NodeId) = .empty,

    fn init(allocator: Allocator) Walk {
        return .{ .allocator = allocator };
    }
    fn deinit(self: *Walk) void {
        self.flags.deinit(self.allocator);
        self.visited.deinit(self.allocator);
        self.pending.deinit(self.allocator);
    }
    fn visit(self: *Walk, node: NodeId) !bool {
        const index = @backingInt(node) >> 5;
        const mask = @as(u32, 1) << @as(u5, @truncate(@backingInt(node)));
        if (index >= self.flags.items.len) {
            const previous = self.flags.items.len;
            try self.flags.resize(self.allocator, index + 1);
            @memset(self.flags.items[previous..], 0);
        }
        if (self.flags.items[index] & mask != 0) return false;
        try self.visited.append(self.allocator, node);
        self.flags.items[index] |= mask;
        return true;
    }
    fn take(self: *Walk) Walk {
        const borrowed = self.*;
        self.* = .init(self.allocator);
        return borrowed;
    }
    fn restore(self: *Walk, borrowed: Walk) void {
        // A reference lookup can reenter projection. Its temporary walk must
        // not overwrite the caller's borrowed tables or survive their return.
        self.deinit();
        self.* = borrowed;
        // Clearing the whole retained table makes small walks pay for the
        // largest prior walk. Reset only bits that this walk actually set.
        for (self.visited.items) |node| self.flags.items[@backingInt(node) >> 5] &= ~(@as(u32, 1) << @as(u5, @truncate(@backingInt(node))));
        self.visited.clearRetainingCapacity();
        self.pending.clearRetainingCapacity();
    }
};

pub const Projection = struct {
    tree: *syntax.Document,
    allocator: Allocator,
    lookup: *const fn ([]const u8) anyerror!NodeId,
    patched: *const fn (NodeId) NodeId,
    needed_cache: NeededCache,
    references: hashes.IntMap(u64, NodeId),
    wrapper: syntax.ObjectBuilder = .empty,
    blobs: hashes.IntMap(NodeId, void),
    needed_walk: Walk,
    excluded_walk: Walk,
    entries: std.ArrayList(Entry) = .empty,
    prepared: usize = 0,

    pub fn init(tree: *syntax.Document, allocator: Allocator, lookup: *const fn ([]const u8) anyerror!NodeId, patched: *const fn (NodeId) NodeId) Projection {
        return .{ .tree = tree, .allocator = allocator, .lookup = lookup, .patched = patched, .needed_cache = .init(allocator), .references = .init(allocator), .blobs = .init(allocator), .needed_walk = .init(allocator), .excluded_walk = .init(allocator) };
    }
    inline fn field(self: *const Projection, value: NodeId, comptime name: []const u8) ?NodeId {
        return self.tree.fieldKnown(value, name);
    }
    fn text(self: *const Projection, value: ?NodeId) ?[]const u8 {
        const node = value orelse return null;
        return if (self.tree.kind(node) == .string) self.tree.string(node) else null;
    }
    fn excludedFlag(self: *const Projection, value: NodeId, mode: Mode) bool {
        const node = (if (mode == .output) self.field(value, "writeOnly") else self.field(value, "readOnly")) orelse return false;
        return self.tree.kind(node) == .bool and self.tree.boolean(node);
    }
    fn key(value: NodeId, mode: Mode, defaults: bool) u64 {
        return (@as(u64, @backingInt(value)) << 3) | (@as(u64, @backingInt(mode)) << 1) | @intFromBool(defaults);
    }
    fn binary(self: *const Projection, value: NodeId) bool {
        if (self.field(value, "const") != null or self.field(value, "enum") != null or self.field(value, "contentEncoding") != null) return false;
        if (self.text(self.field(value, "format"))) |format| if (byte_string.bytesEqual(format, "binary")) {
            const typ = self.field(value, "type") orelse return true;
            if (self.text(typ)) |name| return byte_string.bytesEqual(name, "string");
            if (self.tree.kind(typ) == .array) {
                for (self.tree.array(typ).items) |item| if (self.text(item)) |name| if (byte_string.bytesEqual(name, "string")) return true;
            }
            return false;
        };
        return self.field(value, "type") == null and self.field(value, "contentMediaType") != null;
    }
    fn needed(self: *Projection, start: NodeId, mode: Mode, defaults: bool) anyerror!bool {
        const features: syntax.SubtreeFeatures = .{ .read_only = mode != .output, .write_only = mode == .output, .default = !defaults, .media_format = mode == .multipart, .reference = true };
        if (!self.tree.subtreeContains(start, features)) return false;
        const cache_key = key(start, mode, defaults);
        if (self.needed_cache.get(cache_key)) |result| return result;
        var walk = self.needed_walk.take();
        defer self.needed_walk.restore(walk);
        try walk.pending.append(self.allocator, start);
        while (walk.pending.pop()) |raw| {
            if (!self.tree.subtreeContains(raw, features)) continue;
            if (self.needed_cache.get(key(raw, mode, defaults))) |known| {
                if (!known) continue;
                try self.needed_cache.put(cache_key, true);
                return true;
            }
            if (!try walk.visit(raw)) continue;
            const value = self.patched(raw);
            if (self.excludedFlag(value, mode) or (mode == .multipart and self.binary(value))) {
                try self.needed_cache.put(cache_key, true);
                return true;
            }
            if (self.tree.kind(value) == .array) {
                try walk.pending.appendSlice(self.allocator, self.tree.array(value).items);
            } else if (self.tree.kind(value) == .object) {
                var fields = self.tree.object(value).iterator();
                while (fields.next()) |member| {
                    const child = member.value_ptr.*;
                    switch (member.keyword) {
                        .@"$ref" => if (self.text(child)) |ref| {
                            try walk.pending.append(self.allocator, try self.lookup(ref));
                        },
                        .properties, .patternProperties => if (self.tree.kind(child) == .object) {
                            if (!defaults and member.keyword == .properties) {
                                for (self.tree.object(child).values()) |property| if (self.field(property, "default") != null) {
                                    try self.needed_cache.put(cache_key, true);
                                    return true;
                                };
                            }
                            try walk.pending.appendSlice(self.allocator, self.tree.object(child).values());
                        },
                        .items, .prefixItems, .unevaluatedItems, .allOf, .anyOf, .oneOf, .additionalProperties, .unevaluatedProperties => try walk.pending.append(self.allocator, child),
                        else => {},
                    }
                }
            }
        }
        for (walk.visited.items) |node| try self.needed_cache.put(key(node, mode, defaults), false);
        return false;
    }
    pub fn project(self: *Projection, value: NodeId, mode: Mode, defaults: bool) anyerror!NodeId {
        if (!try self.needed(value, mode, defaults)) return value;
        const cache_key = key(value, mode, defaults);
        if (self.references.get(cache_key)) |reference| return reference;
        const id = try self.tree.addInteger(@intCast(self.entries.items.len));
        try self.wrapper.put(self.allocator, "$ref", id);
        const reference = try self.tree.addObject(self.wrapper);
        try self.entries.append(self.allocator, .{ .source = value, .mode = mode, .defaults = defaults, .id = id });
        try self.references.put(cache_key, reference);
        return reference;
    }
    pub fn prepare(self: *Projection) anyerror!void {
        // Drain before rendering: reference walks then see a stable node table,
        // and long chains of annotated references do not recurse on the stack.
        while (self.prepared < self.entries.items.len) : (self.prepared += 1) {
            _ = try self.resolve(self.prepared);
        }
    }
    pub fn index(self: *const Projection, id: NodeId) ?u32 {
        if (self.tree.kind(id) != .integer) return null;
        const i = std.math.cast(u32, self.tree.integer(id)) orelse return null;
        if (i >= self.entries.items.len or self.entries.items[i].id != id) return null;
        return i;
    }
    fn excluded(self: *Projection, raw: NodeId, mode: Mode) anyerror!bool {
        if (self.excludedFlag(raw, mode)) return true;
        if (self.text(self.field(raw, "$ref")) == null) return false;
        var value = raw;
        var walk = self.excluded_walk.take();
        defer self.excluded_walk.restore(walk);
        while (self.tree.kind(value) == .object and try walk.visit(value)) {
            if (self.excludedFlag(value, mode)) return true;
            const ref = self.text(self.field(value, "$ref")) orelse return false;
            value = try self.lookup(ref);
        }
        return false;
    }
    fn projectChild(self: *Projection, value: NodeId, entry: Entry) anyerror!NodeId {
        if (self.tree.kind(value) != .array) return self.project(value, entry.mode, entry.defaults);
        var children: std.ArrayList(NodeId) = .empty;
        for (self.tree.array(value).items) |item| try children.append(self.allocator, try self.project(item, entry.mode, entry.defaults));
        return self.tree.addArrayItems(children.items);
    }
    pub fn resolve(self: *Projection, i: usize) anyerror!NodeId {
        const entry = self.entries.items[i];
        if (entry.value) |value| return value;
        const value = self.patched(entry.source);
        if (self.tree.kind(value) != .object) return error.Invalid;
        var object: syntax.ObjectBuilder = .empty;
        var filtered_properties: ?NodeId = null;
        var it = self.tree.object(value).iterator();
        while (it.next()) |field_value| {
            const name = field_value.key_ptr.*;
            const original = field_value.value_ptr.*;
            var projected = original;
            switch (field_value.keyword) {
                .@"$ref" => {
                    const target = try self.lookup(self.text(original) orelse return error.Invalid);
                    const derived = try self.project(target, entry.mode, entry.defaults);
                    projected = self.field(derived, "$ref") orelse original;
                },
                .properties, .patternProperties => {
                    if (self.tree.kind(original) != .object) return error.Invalid;
                    var properties: syntax.ObjectBuilder = .empty;
                    var props = self.tree.object(original).iterator();
                    while (props.next()) |property| {
                        if (field_value.keyword == .properties and try self.excluded(property.value_ptr.*, entry.mode)) continue;
                        try properties.put(self.allocator, property.key_ptr.*, try self.project(property.value_ptr.*, entry.mode, entry.defaults));
                    }
                    projected = try self.tree.addObject(properties);
                    if (field_value.keyword == .properties and self.tree.object(projected).count() != self.tree.object(original).count()) {
                        filtered_properties = projected;
                    }
                },
                .items, .prefixItems, .unevaluatedItems, .allOf, .anyOf, .oneOf, .additionalProperties, .unevaluatedProperties => projected = try self.projectChild(original, entry),
                else => {},
            }
            try object.put(self.allocator, name, projected);
        }
        if (filtered_properties) |properties| if (self.field(value, "required")) |required| {
            if (self.tree.kind(required) != .array) return error.Invalid;
            const original = self.tree.object(self.field(value, "properties").?);
            const retained = self.tree.object(properties);
            var projected: std.ArrayList(NodeId) = .empty;
            const keys = self.tree.array(required).items;
            for (keys) |required_key| {
                const name = self.text(required_key) orelse return error.Invalid;
                if (original.get(name) == null or retained.get(name) != null) try projected.append(self.allocator, required_key);
            }
            if (projected.items.len != keys.len) try object.put(self.allocator, "required", try self.tree.addArrayItems(projected.items));
        };
        const result = try self.tree.addObject(object);
        if (entry.mode == .multipart and self.binary(value)) try self.blobs.put(result, {});
        self.entries.items[i].value = result;
        return result;
    }
};

test "only generated reference nodes can select a projection by index" {
    const Callbacks = struct {
        fn lookup(_: []const u8) anyerror!NodeId {
            return error.Invalid;
        }
        fn patched(id: NodeId) NodeId {
            return id;
        }
    };
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    var tree = syntax.Document.init(allocator, allocator);
    defer tree.releaseScratch();
    var projections = Projection.init(&tree, allocator, Callbacks.lookup, Callbacks.patched);
    var offset: usize = 0;
    const source = try @import("json.zig").parse(&tree,
        \\{"type":"object","properties":{"id":{"readOnly":true},"secret":{"writeOnly":true}}}
    , &offset);
    const input = try projections.project(source, .input, false);
    const output = try projections.project(source, .output, false);
    try projections.prepare();
    const first = projections.index(tree.fieldKnown(input, "$ref").?).?;
    const second = projections.index(tree.fieldKnown(output, "$ref").?).?;
    try std.testing.expectEqual(@as(u32, 0), first);
    try std.testing.expectEqual(@as(u32, 1), second);
    try std.testing.expectEqual(input, try projections.project(source, .input, false));
    try std.testing.expectEqual(null, projections.index(try tree.addInteger(first)));
    try std.testing.expectEqual(null, projections.index(try tree.addString(prefix ++ "0")));
    const in_props = tree.fieldKnown(try projections.resolve(first), "properties").?;
    const out_props = tree.fieldKnown(try projections.resolve(second), "properties").?;
    try std.testing.expectEqual(1, tree.object(in_props).count());
    try std.testing.expectEqual(1, tree.object(out_props).count());
    try std.testing.expectEqualStrings("secret", tree.object(in_props).keys()[0]);
    try std.testing.expectEqualStrings("id", tree.object(out_props).keys()[0]);
}

test "projection cache separates direction and defaults across node growth" {
    var cache = NeededCache.init(std.testing.allocator);
    defer cache.states.deinit(std.testing.allocator);
    const ids = [_]u32{ 0, 1, 31, 32, 1024, 65535 };
    for (ids) |id| {
        for ([_]Mode{ .input, .output, .multipart }, 0..) |mode, m| {
            for ([_]bool{ false, true }) |defaults| {
                const cache_key = Projection.key(@fromBackingInt(id), mode, defaults);
                try std.testing.expectEqual(@as(?bool, null), cache.get(cache_key));
                try cache.put(cache_key, (id + m + @intFromBool(defaults)) % 2 == 0);
            }
        }
    }
    for (ids) |id| {
        for ([_]Mode{ .input, .output, .multipart }, 0..) |mode, m| {
            for ([_]bool{ false, true }) |defaults| {
                const cache_key = Projection.key(@fromBackingInt(id), mode, defaults);
                const expected = (id + m + @intFromBool(defaults)) % 2 == 0;
                try std.testing.expectEqual(@as(?bool, expected), cache.get(cache_key));
                try cache.put(cache_key, !expected);
                try std.testing.expectEqual(@as(?bool, !expected), cache.get(cache_key));
            }
        }
    }
    try std.testing.expectEqual(@as(?bool, null), cache.get(Projection.key(@fromBackingInt(65536), .input, false)));
}

test "projection cache retains existing values after failed growth" {
    var failing = std.testing.FailingAllocator.init(std.testing.allocator, .{});
    var cache = NeededCache.init(failing.allocator());
    defer cache.states.deinit(failing.allocator());
    const key = Projection.key(.true_value, .output, true);
    try cache.put(key, false);
    failing.fail_index = failing.alloc_index;
    failing.resize_fail_index = failing.resize_index;
    try std.testing.expectError(error.OutOfMemory, cache.put(Projection.key(@fromBackingInt(65535), .input, false), true));
    try std.testing.expectEqual(@as(?bool, false), cache.get(key));
    try std.testing.expectEqual(@as(?bool, null), cache.get(Projection.key(@fromBackingInt(65535), .input, false)));
}

test "walk buffers require no further allocations after warming" {
    var counting = std.testing.FailingAllocator.init(std.testing.allocator, .{});
    var idle = Walk.init(counting.allocator());
    defer idle.deinit();
    for (0..8) |iteration| {
        var walk = idle.take();
        defer idle.restore(walk);
        for (0..512) |i| {
            const node: NodeId = @fromBackingInt(@intCast(i * 33));
            try std.testing.expect(try walk.visit(node));
            try std.testing.expect(!try walk.visit(node));
            try walk.pending.append(walk.allocator, node);
        }
        if (iteration == 0) {
            counting.fail_index = counting.alloc_index;
            counting.resize_fail_index = counting.resize_index;
        }
    }
    try std.testing.expect(!counting.has_induced_failure);
}

test "walks reset sparse bits across word boundaries and growth" {
    var idle = Walk.init(std.testing.allocator);
    defer idle.deinit();
    for (0..4) |_| {
        var walk = idle.take();
        defer idle.restore(walk);
        for ([_]u32{ 0, 1, 31, 32, 33, 63, 64, 65535, 2000000 }) |value| {
            const node: NodeId = @fromBackingInt(value);
            try std.testing.expect(try walk.visit(node));
            try std.testing.expect(!try walk.visit(node));
        }
        try std.testing.expectEqual(@as(usize, 9), walk.visited.items.len);
    }
}

test "nested walks leave active callers intact" {
    var idle = Walk.init(std.testing.allocator);
    defer idle.deinit();
    var outer = idle.take();
    defer idle.restore(outer);
    try std.testing.expect(try outer.visit(.true_value));
    try outer.pending.append(outer.allocator, .false_value);
    {
        var inner = idle.take();
        defer idle.restore(inner);
        try std.testing.expect(try inner.visit(.true_value));
        try std.testing.expect(try inner.visit(@fromBackingInt(65535)));
        try inner.pending.append(inner.allocator, .empty_object);
    }
    try std.testing.expect(!try outer.visit(.true_value));
    try std.testing.expect(try outer.visit(@fromBackingInt(65535)));
    try std.testing.expectEqual(NodeId.false_value, outer.pending.pop().?);
    try std.testing.expect(outer.pending.pop() == null);
}

test "walk allocation failures release nested storage" {
    const Check = struct {
        fn run(allocator: Allocator) !void {
            var idle = Walk.init(allocator);
            defer idle.deinit();
            var outer = idle.take();
            defer idle.restore(outer);
            for (0..64) |i| {
                const node: NodeId = @fromBackingInt(@intCast(i * 33));
                _ = try outer.visit(node);
                try outer.pending.append(allocator, node);
            }
            var inner = idle.take();
            defer idle.restore(inner);
            for (0..64) |i| _ = try inner.visit(@fromBackingInt(@intCast(i * 65)));
        }
    };
    try std.testing.checkAllAllocationFailures(std.testing.allocator, Check.run, .{});
}
