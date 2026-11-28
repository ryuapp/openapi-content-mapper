const std = @import("std");
const byte_string = @import("equal.zig");
const syntax = @import("document.zig");
const hashes = @import("hash.zig");
const NodeId = syntax.NodeId;

// Conditional applicators need instance-dependent annotations, so they use the fallback.
pub const Unevaluated = struct {
    tree: *syntax.Document,
    allocator: std.mem.Allocator,
    lookup: *const fn ([]const u8) anyerror!NodeId,
    cache: hashes.IntMap(NodeId, NodeId),

    pub fn init(tree: *syntax.Document, allocator: std.mem.Allocator, lookup: *const fn ([]const u8) anyerror!NodeId) Unevaluated {
        return .{ .tree = tree, .allocator = allocator, .lookup = lookup, .cache = .init(allocator) };
    }
    inline fn field(self: *const Unevaluated, value: NodeId, comptime name: []const u8) ?NodeId {
        return self.tree.fieldKnown(value, name);
    }
    pub fn normalize(self: *Unevaluated, value: NodeId) anyerror!NodeId {
        const constraint = self.field(value, "unevaluatedProperties") orelse return value;
        if (self.cache.get(value)) |cached| return cached;
        if (self.tree.kind(constraint) != .object and self.tree.kind(constraint) != .bool) return error.Invalid;
        var evaluated: syntax.ObjectBuilder = .empty;
        var alternatives: std.ArrayList(NodeId) = .empty;
        try alternatives.append(self.allocator, constraint);
        var seen = hashes.IntMap(NodeId, void).init(self.allocator);
        var pending: std.ArrayList(NodeId) = .empty;
        try pending.append(self.allocator, value);
        var conditional = false;
        var covered = false;
        while (pending.pop()) |current| {
            if (seen.contains(current)) continue;
            try seen.put(current, {});
            inline for ([_][]const u8{ "anyOf", "oneOf", "if", "then", "else", "not", "$dynamicRef" }) |name| {
                if (self.field(current, name) != null) conditional = true;
            }
            if (self.field(current, "additionalProperties")) |additional| {
                if (self.tree.kind(additional) != .bool or self.tree.boolean(additional)) covered = true;
            }
            if (current != value and self.field(current, "unevaluatedProperties") != null) covered = true;
            if (self.field(current, "properties")) |properties| {
                if (self.tree.kind(properties) != .object) return error.Invalid;
                var it = self.tree.object(properties).iterator();
                while (it.next()) |property| {
                    try evaluated.put(self.allocator, property.key_ptr.*, .true_value);
                    try alternatives.append(self.allocator, property.value_ptr.*);
                }
            }
            if (self.field(current, "patternProperties")) |patterns| {
                if (self.tree.kind(patterns) != .object) return error.Invalid;
                try alternatives.appendSlice(self.allocator, self.tree.object(patterns).values());
            }
            if (self.field(current, "$ref")) |reference| {
                if (self.tree.kind(reference) != .string) return error.Invalid;
                try pending.append(self.allocator, try self.lookup(self.tree.string(reference)));
            }
            if (self.field(current, "allOf")) |members| {
                if (self.tree.kind(members) != .array) return error.Invalid;
                try pending.appendSlice(self.allocator, self.tree.array(members).items);
            }
        }
        var object: syntax.ObjectBuilder = .empty;
        var fields = self.tree.object(value).iterator();
        while (fields.next()) |member| {
            if (!byte_string.bytesEqual(member.key_ptr.*, "unevaluatedProperties")) try object.put(self.allocator, member.key_ptr.*, member.value_ptr.*);
        }
        if (!conditional and !covered) {
            if (self.field(value, "properties")) |properties| {
                var it = self.tree.object(properties).iterator();
                while (it.next()) |property| try evaluated.put(self.allocator, property.key_ptr.*, property.value_ptr.*);
            }
            if (evaluated.count() > 0) try object.put(self.allocator, "properties", try self.tree.addObject(evaluated));
            var additional = constraint;
            if (self.tree.kind(constraint) != .bool and alternatives.items.len > 1) {
                // TS index signatures also apply to declared properties. Include
                // their values to avoid rejecting valid heterogeneous objects.
                var union_schema: syntax.ObjectBuilder = .empty;
                try union_schema.put(self.allocator, "anyOf", try self.tree.addArrayItems(alternatives.items));
                additional = try self.tree.addObject(union_schema);
            }
            try object.put(self.allocator, "additionalProperties", additional);
        }
        const normalized = try self.tree.addObject(object);
        try self.cache.put(value, normalized);
        return normalized;
    }
};
