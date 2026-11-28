const std = @import("std");
const document = @import("document.zig");
const json = @import("json.zig");

// Replace trivia with spaces to preserve the byte offsets used by source mappings.
pub fn parse(tree: *document.Document, source: []const u8, error_offset: *usize) !document.NodeId {
    const normalized = try tree.allocator.dupe(u8, source);
    var cursor: usize = 0;
    var previous: u8 = 0;
    var comma: ?usize = null;
    while (cursor < source.len) {
        const byte = source[cursor];
        switch (byte) {
            ' ', '\t', '\r', '\n' => cursor += 1,
            '"' => {
                comma = null;
                previous = '"';
                cursor += 1;
                while (cursor < source.len) {
                    if (source[cursor] == '\\') {
                        cursor = @min(cursor + 2, source.len);
                    } else if (source[cursor] == '"') {
                        cursor += 1;
                        break;
                    } else {
                        cursor += 1;
                    }
                }
            },
            '/' => {
                const start = cursor;
                if (cursor + 1 < source.len and source[cursor + 1] == '/') {
                    cursor += 2;
                    while (cursor < source.len and source[cursor] != '\r' and source[cursor] != '\n') cursor += 1;
                    @memset(normalized[start..cursor], ' ');
                } else if (cursor + 1 < source.len and source[cursor + 1] == '*') {
                    cursor += 2;
                    while (cursor + 1 < source.len and !(source[cursor] == '*' and source[cursor + 1] == '/')) cursor += 1;
                    if (cursor + 1 >= source.len) {
                        error_offset.* = start;
                        return error.UnterminatedComment;
                    }
                    cursor += 2;
                    for (normalized[start..cursor]) |*character| {
                        if (character.* != '\r' and character.* != '\n') character.* = ' ';
                    }
                } else {
                    comma = null;
                    previous = byte;
                    cursor += 1;
                }
            },
            ',' => {
                comma = switch (previous) {
                    0, '[', '{', ':', ',' => null,
                    else => cursor,
                };
                previous = byte;
                cursor += 1;
            },
            ']', '}' => {
                if (comma) |offset| normalized[offset] = ' ';
                comma = null;
                previous = byte;
                cursor += 1;
            },
            else => {
                comma = null;
                previous = byte;
                cursor += 1;
            },
        }
    }
    return json.parse(tree, normalized, error_offset);
}

test "JSONC preserves exact values and source origins" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = document.Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const source = "\xef\xbb\xbf// 猫🐾\r\n{\"na\\u006de\": /* \" ignored */ \"https://example.com/*literal*/\", \"number\": 9007199254740993, \"array\": [true, null, /* last */], /* end */ } // EOF";
    var offset: usize = 0;
    const root = try parse(&tree, source, &offset);
    const object_ = tree.object(root);
    const key = object_.keys()[0];
    const origin = tree.origin(key).?;
    try std.testing.expectEqualStrings("na\\u006de", source[origin.start..][0..origin.len]);
    try std.testing.expectEqualStrings("https://example.com/*literal*/", tree.string(tree.field(root, "name").?));
    try std.testing.expectEqualStrings("9007199254740993", tree.number(tree.field(root, "number").?));
    try std.testing.expectEqual(@as(usize, 2), tree.array(tree.field(root, "array").?).items.len);
}

test "JSONC rejects malformed input with an in-range byte offset" {
    for ([_][]const u8{
        "/*",
        "{} /* missing",
        "{,}",
        "[,]",
        "[1,,]",
        "{\"a\":,}",
        "{\"a\":1,,}",
        "{\"a\":1 \"b\":2}",
        "[1 2]",
        "{} []",
        "{unquoted:1}",
        "['single']",
        "{\"a\":undefined}",
        "{\"a\":NaN}",
        "{\"a\":Infinity}",
        "{\"a\":0x10}",
        "{\"a\":1,\"a\":2}",
        "{\"a\":\"unterminated}",
        "{\"a\":\"line\nbreak\"}",
        "{\"a\":tr/* split */ue}",
    }) |source| {
        errdefer std.debug.print("\nJSONC input: {s}\n", .{source});
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        var tree = document.Document.init(arena.allocator(), std.testing.allocator);
        defer tree.releaseScratch();
        var offset: usize = 0;
        if (parse(&tree, source, &offset)) |_| return error.ExpectedParseError else |_| {}
        try std.testing.expect(offset <= source.len);
    }
}

test "JSONC comments and trailing commas retain exact JSON values" {
    const cases = [_]struct { label: []const u8, source: []const u8, expected: []const u8 }{
        .{ .label = "line comment", .source = "{// ignored\n\"type\":\"string\"}", .expected = "{\"type\":\"string\"}" },
        .{ .label = "CRLF comment", .source = "{// ignored\r\n\"type\":\"string\"}", .expected = "{\"type\":\"string\"}" },
        .{ .label = "CR comment", .source = "{// ignored\r\"type\":\"string\"}", .expected = "{\"type\":\"string\"}" },
        .{ .label = "block comment", .source = "{/* \" fake : [ , */\"type\":\"string\"}", .expected = "{\"type\":\"string\"}" },
        .{ .label = "object trailing comma", .source = "{\"type\":\"string\",/* last */}", .expected = "{\"type\":\"string\"}" },
        .{ .label = "array trailing comma", .source = "{\"enum\":[\"a\",\"b\",/* last */],}", .expected = "{\"enum\":[\"a\",\"b\"]}" },
        .{ .label = "empty containers", .source = "{\"enum\":[{},[]],}", .expected = "{\"enum\":[{},[]]}" },
        .{ .label = "comment tokens in strings", .source = "{\"const\":\"// /* */ , } ]\"}", .expected = "{\"const\":\"// /* */ , } ]\"}" },
        .{ .label = "escaped quotes", .source = "{\"const\":\"\\\"/*not a comment*/\\\"\"}", .expected = "{\"const\":\"\\\"/*not a comment*/\\\"\"}" },
        .{ .label = "escaped backslashes", .source = "{\"const\":\"\\\\//literal\"}", .expected = "{\"const\":\"\\\\//literal\"}" },
        .{ .label = "exact number", .source = "{\"const\":9007199254740993,}", .expected = "{\"const\":9007199254740993}" },
        .{ .label = "exponent", .source = "{\"const\":1e30,}", .expected = "{\"const\":1e30}" },
    };
    for (cases) |case| {
        errdefer std.debug.print("\nJSONC case: {s}\n", .{case.label});
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        var tree = document.Document.init(arena.allocator(), std.testing.allocator);
        defer tree.releaseScratch();
        var offset: usize = 0;
        const root = try parse(&tree, case.source, &offset);
        const value = try tree.materialize(root, arena.allocator());
        const actual = try std.json.Stringify.valueAlloc(arena.allocator(), value, .{});
        try std.testing.expectEqualStrings(case.expected, actual);
    }
}

test "JSONC preserves BOM, escaped keys, newlines and integers beyond f64 precision" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = document.Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const source = "\xef\xbb\xbf/* 猫🐾 */ {\"na\\u006de\":\"a\\nb\", \"value\":9007199254740993, \"items\":[true,null,/* end */],} //EOF";
    var offset: usize = 0;
    const root = try parse(&tree, source, &offset);
    try std.testing.expectEqualStrings("a\nb", tree.string(tree.field(root, "name").?));
    try std.testing.expectEqualStrings("9007199254740993", tree.number(tree.field(root, "value").?));
    const items = tree.array(tree.field(root, "items").?).items;
    try std.testing.expectEqualSlices(document.NodeId, &.{ .true_value, .null_value }, items);
}

test "unterminated JSONC comments retain byte offsets after BOM and Unicode" {
    for ([_]usize{ 1, 20000 }) |repetitions| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        const comment = try allocator.alloc(u8, repetitions * "猫🐾".len);
        for (0..repetitions) |i| @memcpy(comment[i * "猫🐾".len ..][0.."猫🐾".len], "猫🐾");
        const source = try allocator.print("\xef\xbb\xbf/* {s} */\r\n{{\"openapi\":\"3.1.0\",\"paths\":{{}}}}\n/* missing", .{comment});
        var tree = document.Document.init(allocator, std.testing.allocator);
        defer tree.releaseScratch();
        var offset: usize = 0;
        try std.testing.expectError(error.UnterminatedComment, parse(&tree, source, &offset));
        try std.testing.expectEqual(std.mem.findLast(u8, source, "/*").?, offset);
    }
}
