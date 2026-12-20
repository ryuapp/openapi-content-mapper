const std = @import("std");
const byte_string = @import("../equal.zig");
const hashes = @import("../hash.zig");
const syntax = @import("../document.zig");
const scanner = @import("scanner");
const findAny = @import("../search.zig").findAny;
const json_pointer = @import("../json_pointer.zig");
const ReferenceWalk = @import("../ReferenceWalk.zig");
const io = &@import("../wasm_io.zig").buffers;
const ctx = @import("context.zig");

const NodeId = syntax.NodeId;

const field = ctx.field;
const gen = &ctx.gen;
const string = ctx.string;
const tree = &ctx.tree;

pub var walk: ReferenceWalk = .{
    .allocator = ctx.allocator,
    .tree = tree,
    .lookup = lookupNode,
    .error_offset = &io.last_error_offset,
};

pub fn decodeFragmentAtReference(ref: []const u8) ![]const u8 {
    return json_pointer.decodeFragment(ctx.arena.allocator(), ref) catch |err| {
        if (tree.origin(ref)) |origin| io.last_error_offset = origin.start;
        return err;
    };
}

pub fn anchorMapKey(key: syntax.Keyword) bool {
    return switch (key) {
        .paths, .webhooks, .@"$defs", .schemas, .properties, .patternProperties, .responses, .parameters, .requestBodies, .headers, .content, .callbacks, .links, .securitySchemes, .additionalOperations, .mediaTypes, .mapping => true,
        else => false,
    };
}

pub fn dataKeyword(key: syntax.Keyword) bool {
    return switch (key) {
        .example, .examples, .default, .@"const", .@"enum" => true,
        else => false,
    };
}

fn findAnchor(value: NodeId, name: []const u8, is_map: bool, depth: usize, found: *?NodeId) anyerror!void {
    if (depth > 100) return error.Unsupported;
    if (tree.kind(value) == .array) {
        for (tree.array(value).items) |item| try findAnchor(item, name, false, depth + 1, found);
    } else if (tree.kind(value) == .object) {
        if (!is_map) {
            if (field(value, "$id") != null) return error.Unsupported;
            if (string(field(value, "$anchor"))) |anchor_name| {
                if (byte_string.bytesEqual(anchor_name, name)) {
                    if (found.* != null) return error.Invalid;
                    found.* = value;
                }
            }
        }
        var entries = tree.object(value).iterator();
        while (entries.next()) |entry| {
            const key = entry.key_ptr.*;
            if (!is_map and (byte_string.startsWith(key, "x-") or dataKeyword(entry.keyword))) continue;
            try findAnchor(entry.value_ptr.*, name, !is_map and anchorMapKey(entry.keyword), depth + 1, found);
        }
    }
}

pub fn lookupRef(ref: []const u8) !NodeId {
    if (gen.reference_targets.get(ref)) |target| return target;
    const target = lookupRefInner(ref) catch |err| {
        if (tree.origin(ref)) |origin| io.last_error_offset = origin.start;
        return err;
    };
    try gen.reference_targets.put(ctx.arena.allocator(), ref, target);
    return target;
}

pub fn lookupRefInner(ref: []const u8) !NodeId {
    const pointer = try json_pointer.decodeFragment(ctx.arena.allocator(), ref);
    if (byte_string.bytesEqual(pointer, "#")) return gen.document;
    if (!byte_string.startsWith(pointer, "#/")) {
        const name = pointer[1..];
        if (name.len == 0 or (!std.ascii.isAlphabetic(name[0]) and name[0] != '_')) return error.Invalid;
        for (name[1..]) |c| if (!std.ascii.isAlphanumeric(c) and c != '-' and c != '_' and c != '.') return error.Invalid;
        var found: ?NodeId = null;
        try findAnchor(gen.document, name, false, 0, &found);
        return found orelse error.Invalid;
    }
    var current = gen.document;
    var token_start: usize = 2;
    while (true) {
        const end = findAny(pointer, token_start, "/");
        const key = try json_pointer.decodeToken(ctx.arena.allocator(), pointer[token_start..end]);
        if (tree.kind(current) == .object) current = tree.object(current).get(key) orelse return error.Invalid else if (tree.kind(current) == .array) {
            if (key.len == 0 or (key.len > 1 and key[0] == '0')) return error.Invalid;
            for (key) |c| if (!std.ascii.isDigit(c)) return error.Invalid;
            const index = std.fmt.parseInt(usize, key, 10) catch return error.Invalid;
            if (index >= tree.array(current).items.len) return error.Invalid;
            current = tree.array(current).items[index];
        } else return error.Invalid;
        if (end == pointer.len) break;
        token_start = end + 1;
    }
    return current;
}

pub fn reference(value: NodeId) ?NodeId {
    const id = field(value, "$ref") orelse return null;
    return if (tree.kind(id) == .string or gen.projections.index(id) != null) id else null;
}

pub fn lookupNode(id: NodeId) anyerror!NodeId {
    if (string(id)) |ref| return lookupRef(ref);
    const i = gen.projections.index(id) orelse return error.Invalid;
    return gen.projections.resolve(i);
}

pub fn resolve(value: NodeId) anyerror!NodeId {
    var current = value;
    var remaining = gen.projections.entries.items.len;
    while (field(current, "$ref")) |id| {
        if (string(id)) |ref| return resolveReference(ref);
        const i = gen.projections.index(id) orelse break;
        if (remaining == 0) return error.CyclicReference;
        remaining -= 1;
        current = try gen.projections.resolve(i);
    }
    return current;
}

pub fn resolveReference(first: []const u8) anyerror!NodeId {
    var current = try lookupRef(first);
    // Direct references do not need to allocate a set for cycle detection.
    if (string(field(current, "$ref")) == null) return current;
    var seen: hashes.StringMap(void) = .init(ctx.arena.allocator());
    try seen.put(first, {});
    while (string(field(current, "$ref"))) |ref| {
        if (seen.contains(ref)) {
            if (tree.origin(ref)) |origin| io.last_error_offset = origin.start;
            return error.CyclicReference;
        }
        try seen.put(ref, {});
        current = try lookupRef(ref);
    }
    return current;
}

pub fn resolvePathItem(value: NodeId) anyerror!NodeId {
    var seen: hashes.StringMap(void) = .init(ctx.arena.allocator());
    var chain: std.ArrayList(NodeId) = .empty;
    var current = value;
    while (true) {
        if (tree.kind(current) != .object) return error.Invalid;
        const ref = string(field(current, "$ref")) orelse break;
        if (seen.contains(ref)) {
            if (tree.origin(ref)) |origin| io.last_error_offset = origin.start;
            return error.CyclicReference;
        }
        try seen.put(ref, {});
        try chain.append(ctx.arena.allocator(), current);
        current = try lookupRef(ref);
    }
    if (chain.items.len == 0) return current;
    var merged: syntax.ObjectBuilder = .empty;
    var base_entries = tree.object(current).iterator();
    while (base_entries.next()) |entry| try merged.put(ctx.arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
    std.mem.reverse(NodeId, chain.items);
    for (chain.items) |item| {
        var own_entries = tree.object(item).iterator();
        while (own_entries.next()) |entry| {
            if (!byte_string.bytesEqual(entry.key_ptr.*, "$ref")) try merged.put(ctx.arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
        }
    }
    return try tree.addObject(merged);
}

pub fn patchedSchema(raw: NodeId) NodeId {
    return if (walk.isPatched(raw)) gen.discriminator_targets.get(raw).?.schema else raw;
}

pub fn requiresUriResolution(root: NodeId) bool {
    return mayNeedUriResolution() and needsUriResolution(root, .other, 0);
}

// URI identifiers require the host's URL resolver. Keep ordinary documents
// on the single-parse Wasm path; only scoped documents need normalization.
fn mayNeedUriResolution() bool {
    // A conservative flat-column filter avoids walking every child when
    // nothing can require URI scopes. Candidate keys in data/maps still take
    // the original context-sensitive walk, preserving its exclusions.
    const tags = tree.members.items(.keyword);
    const bytes = std.mem.sliceAsBytes(tags);
    const candidates = [_]u8{ @backingInt(syntax.Keyword.@"$id"), @backingInt(syntax.Keyword.@"$self"), @backingInt(syntax.Keyword.@"$ref"), @backingInt(syntax.Keyword.@"$dynamicRef"), @backingInt(syntax.Keyword.@"$dynamicAnchor"), @backingInt(syntax.Keyword.discriminator) };
    var index: usize = 0;
    while (index < tags.len) {
        index = scanner.findAny(bytes, index, &candidates);
        if (index == tags.len) break;
        const tag = tags[index];
        const value = tree.members.items(.value)[index];
        index += 1;
        switch (tag) {
            .@"$id", .@"$self", .@"$dynamicRef", .@"$dynamicAnchor" => return true,
            .@"$ref" => if (string(value)) |ref| {
                if (ref.len == 0 or ref[0] != '#') return true;
            },
            .discriminator => {
                if (field(value, "mapping")) |mapping| {
                    if (tree.kind(mapping) == .object) for (tree.object(mapping).values()) |target| {
                        if (string(target)) |ref| if (ref.len > 0 and ref[0] != '#') return true;
                    };
                }
                if (string(field(value, "defaultMapping"))) |ref| if (ref.len > 0 and ref[0] != '#') return true;
            },
            else => {},
        }
    }
    return false;
}

fn needsUriResolution(value: NodeId, context: syntax.Keyword, depth: usize) bool {
    if (depth > 100) return false;
    const is_map = anchorMapKey(context) or context == .componentResponses;
    if (tree.kind(value) == .array) {
        for (tree.array(value).items) |item| if (needsUriResolution(item, .other, depth + 1)) return true;
    } else if (tree.kind(value) == .object) {
        if (!is_map and (field(value, "$id") != null or field(value, "$dynamicRef") != null or field(value, "$dynamicAnchor") != null or (depth == 0 and field(value, "$self") != null))) return true;
        if (!is_map) {
            if (string(field(value, "$ref"))) |ref| {
                if (ref.len == 0 or ref[0] != '#') return true;
            }
            if (field(value, "discriminator")) |discriminator| {
                if (field(discriminator, "mapping")) |mapping| {
                    if (tree.kind(mapping) == .object) {
                        var targets = tree.object(mapping).iterator();
                        while (targets.next()) |target| {
                            if (string(target.value_ptr.*)) |ref| {
                                if (ref.len > 0 and ref[0] != '#' and !hasComponentSchema(ref)) return true;
                            }
                        }
                    }
                }
                if (string(field(discriminator, "defaultMapping"))) |ref| {
                    if (ref.len > 0 and ref[0] != '#' and !hasComponentSchema(ref)) return true;
                }
            }
        }
        var entries = tree.object(value).iterator();
        while (entries.next()) |entry| {
            const key = entry.key_ptr.*;
            if ((context == .paths or context == .responses) and byte_string.startsWith(key, "x-")) continue;
            if (!is_map and (byte_string.startsWith(key, "x-") or dataKeyword(entry.keyword))) continue;
            const child_context: syntax.Keyword = if (is_map) .other else if (context == .components and entry.keyword == .responses) .componentResponses else entry.keyword;
            if (needsUriResolution(entry.value_ptr.*, child_context, depth + 1)) return true;
        }
    }
    return false;
}

fn hasComponentSchema(name: []const u8) bool {
    const components = field(gen.document, "components") orelse return false;
    const schemas = field(components, "schemas") orelse return false;
    return ctx.fieldDynamic(schemas, name) != null;
}
