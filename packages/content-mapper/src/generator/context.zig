const std = @import("std");
const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const Generation = @import("../Generation.zig");

const NodeId = syntax.NodeId;

pub const allocator = std.heap.wasm_allocator;
pub const max_one_of_intersection_members = 32;
pub const narrowing_limit = 8;

pub const RenderMode = enum {
    types,
    navigation,
    modules,
    check,
    json,

    pub fn navigable(self: RenderMode) bool {
        return self == .navigation or self == .modules;
    }
};

pub var arena = std.heap.ArenaAllocator.init(allocator);
pub var tree: syntax.Document = undefined;
pub var snapshot = @import("../incremental.zig").Snapshot.init(allocator);
pub var gen: Generation = undefined;
pub var render_mode: RenderMode = .types;

pub inline fn field(v: NodeId, comptime key: []const u8) ?NodeId {
    return tree.fieldKnown(v, key);
}

pub inline fn fieldDynamic(v: NodeId, key: []const u8) ?NodeId {
    return tree.field(v, key);
}

pub fn string(v: ?NodeId) ?[]const u8 {
    const x = v orelse return null;
    return if (tree.kind(x) == .string) tree.string(x) else null;
}

pub fn isRequired(v: NodeId, key: []const u8) bool {
    return hasRequired(requiredEntries(v), key);
}

pub fn requiredEntries(v: NodeId) []const NodeId {
    const r = field(v, "required") orelse return &.{};
    return if (tree.kind(r) == .array) tree.array(r).items else &.{};
}

pub fn hasRequired(entries: []const NodeId, key: []const u8) bool {
    for (entries) |item| if (tree.kind(item) == .string and byte_string.bytesEqual(tree.string(item), key)) {
        return true;
    };
    return false;
}

pub fn copyObject(value: NodeId) !syntax.ObjectBuilder {
    var copy: syntax.ObjectBuilder = .empty;
    if (tree.kind(value) != .object) return error.Invalid;
    var entries = tree.object(value).iterator();
    while (entries.next()) |entry| try copy.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
    return copy;
}
