const std = @import("std");
const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const NumericBounds = @import("../NumericBounds.zig");
const ctx = @import("context.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const end_member = writer.end_member;
const gen = &ctx.gen;
const open_type = writer.open_type;
const tree = &ctx.tree;
const write = writer.write;

pub fn scalarType(name: []const u8) ?[]const u8 {
    if (byte_string.bytesEqual(name, "integer")) return "number";
    inline for (.{ "string", "number", "boolean", "null" }) |scalar| {
        if (byte_string.bytesEqual(name, scalar)) return scalar;
    }
    return null;
}

pub fn writeBoundedNumber(v: NodeId, typ: []const u8) !bool {
    const integer = byte_string.bytesEqual(typ, "integer");
    if (!integer and !byte_string.bytesEqual(typ, "number")) return false;
    switch (NumericBounds.classify(tree, v, gen.openapi_30, integer, ctx.narrowing_limit)) {
        .broad => return false,
        .empty => try write("never"),
        .literal => |item| try literalType(item, 0),
        .integers => |range| {
            var value = range.first;
            while (true) : (value += 1) {
                var buffer: [24]u8 = undefined;
                try write(try std.mem.print(&buffer, "{d}", .{value}));
                if (value == range.last) break;
                try write(" | ");
            }
        },
    }
    return true;
}

pub fn stringType(limit: syntax.Document.StringLimit) []const u8 {
    return switch (limit) {
        .unbounded => "string",
        .empty => "\"\"",
        .impossible => "never",
    };
}

pub fn writeStringConstraint(limit: syntax.Document.StringLimit) !void {
    if (limit == .empty) try write("\"\" | ");
    try write("number | boolean | null | object");
}

pub fn literalType(value: NodeId, depth: usize) anyerror!void {
    if (depth > 100) return error.Unsupported;
    switch (tree.value(value)) {
        .string => |s| try writer.quoted(s),
        .bool => |b| try write(if (b) "true" else "false"),
        .null => try write("null"),
        .integer => |n| try write(try ctx.arena.allocator().print("{d}", .{n})),
        .float => |n| try write(try ctx.arena.allocator().print("{d}", .{n})),
        .number_string => |n| try write(n),
        .array => |items| {
            if (items.items.len == 0) {
                try write("Array<never>");
                return;
            }
            try write("[");
            for (items.items, 0..) |item, i| {
                if (i != 0) try write(", ");
                try literalType(item, depth + 1);
            }
            try write("]");
        },
        .object => |object| {
            if (object.count() == 0) {
                try write("Record<string, never>");
            } else {
                try write(open_type);
                var entries = object.iterator();
                while (entries.next()) |entry| {
                    try writer.quoted(entry.key_ptr.*);
                    try write(": ");
                    try literalType(entry.value_ptr.*, depth + 1);
                    try write(end_member);
                }
                try writer.endType("");
            }
        },
    }
}
