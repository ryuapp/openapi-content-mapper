const std = @import("std");
const byte_string = @import("equal.zig");
const document = @import("document.zig");
const NodeId = document.NodeId;

pub fn parse(tree: *document.Document, source: []const u8, error_offset: *usize) !NodeId {
    tree.source = source;
    const prefix: usize = if (byte_string.startsWith(source, "\xef\xbb\xbf")) 3 else 0;
    var scanner = std.json.Scanner.initCompleteInput(tree.allocator, source[prefix..]);
    defer scanner.deinit();
    var diagnostics: std.json.Diagnostics = .{};
    scanner.enableDiagnostics(&diagnostics);
    var parser = Parser{ .tree = tree, .scanner = &scanner, .diagnostics = &diagnostics, .source = source, .prefix = prefix };
    errdefer error_offset.* = prefix + @as(usize, @intCast(diagnostics.getByteOffset()));
    const value = try parser.value(try parser.next());
    if ((try parser.next()).token != .end_of_document) return error.UnexpectedToken;
    return value;
}
const TrackedToken = struct { token: std.json.Token, start: usize, end: usize };
const Parser = struct {
    tree: *document.Document,
    scanner: *std.json.Scanner,
    diagnostics: *std.json.Diagnostics,
    source: []const u8,
    prefix: usize,
    fn next(self: *Parser) !TrackedToken {
        const start = self.prefix + @as(usize, @intCast(self.diagnostics.getByteOffset()));
        const token = try self.scanner.nextAllocMax(self.tree.allocator, .alloc_if_needed, std.math.maxInt(usize));
        return .{ .token = token, .start = start, .end = self.prefix + @as(usize, @intCast(self.diagnostics.getByteOffset())) };
    }
    fn string(self: *Parser, tracked: TrackedToken) ![]const u8 {
        return switch (tracked.token) {
            .string => |text| text,
            .allocated_string => |text| blk: {
                if (text.len > 0) {
                    const quote = std.mem.findScalar(u8, self.source[tracked.start..tracked.end], '"') orelse return error.UnexpectedToken;
                    const start = tracked.start + quote + 1;
                    try self.tree.origins.put(@intFromPtr(text.ptr), .{ .start = start, .len = tracked.end - 1 - start });
                }
                break :blk text;
            },
            else => error.UnexpectedToken,
        };
    }
    fn value(self: *Parser, tracked: TrackedToken) anyerror!NodeId {
        return switch (tracked.token) {
            .null => .null_value,
            .true => .true_value,
            .false => .false_value,
            .number, .allocated_number => |number| self.tree.addNumber(number),
            .string, .allocated_string => self.tree.addString(try self.string(tracked)),
            .array_begin => blk: {
                const allocator = self.tree.scratch_arena.allocator();
                var items: std.ArrayList(NodeId) = .empty;
                while (true) {
                    const next_token = try self.next();
                    if (next_token.token == .array_end) break;
                    try items.append(allocator, try self.value(next_token));
                }
                break :blk self.tree.addArrayItems(items.items);
            },
            .object_begin => blk: {
                var members: document.ObjectBuilder = .empty;
                while (true) {
                    const next_token = try self.next();
                    if (next_token.token == .object_end) break;
                    const key = try self.string(next_token);
                    if (members.contains(key)) return error.DuplicateField;
                    try members.put(self.tree.scratch_arena.allocator(), key, try self.value(try self.next()));
                }
                break :blk self.tree.addObject(members);
            },
            else => error.UnexpectedToken,
        };
    }
};

test "JSON builds document nodes with exact numbers and escaped string origins" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = document.Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const source = "\xef\xbb\xbf{\"na\\u006de\": \"a\\nb\", \"number\": 9007199254740993, \"array\": [true, null, {}]}";
    var offset: usize = 0;
    const root = try parse(&tree, source, &offset);
    const text = tree.string(tree.field(root, "name").?);
    try std.testing.expectEqualStrings("a\nb", text);
    const origin = tree.origin(text).?;
    try std.testing.expectEqualStrings("a\\nb", source[origin.start..][0..origin.len]);
    try std.testing.expectEqualStrings("9007199254740993", tree.number(tree.field(root, "number").?));
    const items = tree.array(tree.field(root, "array").?).items;
    try std.testing.expectEqual(NodeId.true_value, items[0]);
    try std.testing.expectEqual(NodeId.null_value, items[1]);
    try std.testing.expectEqual(@as(usize, 0), tree.object(items[2]).count());
}

test "JSON frontend rejects duplicate keys, trailing values and invalid separators" {
    for ([_][]const u8{ "{\"a\":1,\"a\":2}", "{} []", "{\"a\" 1}", "[1,]", "{\"a\":}" }) |source| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        var tree = document.Document.init(arena.allocator(), std.testing.allocator);
        defer tree.releaseScratch();
        var offset: usize = 0;
        if (parse(&tree, source, &offset)) |_| return error.ExpectedParseError else |_| {}
    }
}
