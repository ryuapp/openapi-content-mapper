const std = @import("std");
const scanner = @import("scanner");
const Span = @import("type_layout.zig").Span;
const Bytes = std.ArrayList(u8);
const Allocator = std.mem.Allocator;

const digits = "0123456789abcdef";
const pairs = blk: {
    var table: [200]u8 = undefined;
    for (0..100) |i| table[i * 2 ..][0..2].* = .{ digits[i / 10], digits[i % 10] };
    break :blk table;
};

pub fn escapeText(output: *Bytes, allocator: Allocator, text: []const u8) !void {
    var remaining = text;
    while (remaining.len != 0) {
        const size = @min(remaining.len, 4096);
        try output.ensureUnusedCapacity(allocator, size * 6);
        output.items.len += scanner.writeEscapedJson(remaining[0..size], output.unusedCapacitySlice());
        remaining = remaining[size..];
    }
}

inline fn fourDigits(dest: *[4]u8, value: u32) void {
    dest[0..2].* = pairs[(value / 100) * 2 ..][0..2].*;
    dest[2..4].* = pairs[(value % 100) * 2 ..][0..2].*;
}

inline fn number(output: *Bytes, value: u32) void {
    var leading = value;
    if (value >= 10000) leading /= 10000;
    if (leading >= 10000) {
        const prefix = leading / 10000;
        if (prefix >= 10) {
            output.appendSliceAssumeCapacity(pairs[prefix * 2 ..][0..2]);
        } else output.appendAssumeCapacity(digits[prefix]);
        fourDigits(output.addManyAsArrayAssumeCapacity(4), leading % 10000);
    } else if (leading >= 1000) {
        fourDigits(output.addManyAsArrayAssumeCapacity(4), leading);
    } else if (leading >= 100) {
        output.appendAssumeCapacity(digits[leading / 100]);
        output.appendSliceAssumeCapacity(pairs[(leading % 100) * 2 ..][0..2]);
    } else if (leading >= 10) {
        output.appendSliceAssumeCapacity(pairs[leading * 2 ..][0..2]);
    } else output.appendAssumeCapacity(digits[leading]);
    if (value >= 10000) fourDigits(output.addManyAsArrayAssumeCapacity(4), value % 10000);
}

pub fn encode(output: *Bytes, allocator: Allocator, text: []const u8, spans: []const Span, roles: []const u8) !void {
    try begin(output, allocator, text.len, spans.len);
    try escapeText(output, allocator, text);
    try finish(output, allocator, spans, roles);
}

pub fn begin(output: *Bytes, allocator: Allocator, len: usize, count: usize) !void {
    output.clearRetainingCapacity();
    try output.ensureTotalCapacityPrecise(allocator, len +| (len / 8) +| (count *| 29) +| 64);
    output.appendSliceAssumeCapacity("{\"extension\":\".ts\",\"text\":\"");
}

pub fn finish(output: *Bytes, allocator: Allocator, spans: []const Span, roles: []const u8) !void {
    try output.appendSlice(allocator, "\",\"mappings\":[");
    for (spans, 0..) |span, i| {
        try output.ensureUnusedCapacity(allocator, 52);
        if (i != 0) output.appendAssumeCapacity(',');
        output.appendAssumeCapacity('[');
        const role = if (roles.len == 0) 0 else roles[i];
        const trim_quote: u32 = @intFromBool(role == 2);
        number(output, span.generated + trim_quote);
        output.appendAssumeCapacity(',');
        number(output, span.generated_len - 2 * trim_quote);
        output.appendAssumeCapacity(',');
        number(output, span.original);
        output.appendAssumeCapacity(',');
        number(output, span.original_len);
        output.appendSliceAssumeCapacity(if (role == 0) ",1,249]" else ",0,505]");
    }
    try output.appendSlice(allocator, "]}");
}

test "mapping positions preserve decimal group boundaries" {
    var storage: [10]u8 = undefined;
    var expected: [10]u8 = undefined;
    var power: u32 = 1;
    for (0..10) |_| {
        for ([_]u32{ power - 1, power, power + 1 }) |value| {
            var out = Bytes.initBuffer(&storage);
            number(&out, value);
            try std.testing.expectEqualStrings(try std.mem.print(&expected, "{d}", .{value}), out.items);
        }
        power *%= 10;
    }
}

test "wire results escape text and serialize full-width positions and navigation roles" {
    const allocator = std.testing.allocator;
    var output: Bytes = .empty;
    defer output.deinit(allocator);
    const spans = [_]Span{
        .{ .generated = 4294967295, .generated_len = 100, .original = 0, .original_len = 99 },
        .{ .generated = 0, .generated_len = 3, .original = 10, .original_len = 1 },
        .{ .generated = 3, .generated_len = 9, .original = 1000000000, .original_len = 10000 },
    };
    try encode(&output, allocator, "\"\\\x00\x1f\x08\x0c\n\r\t猫🐾", &spans, &.{ 0, 2, 1 });
    try std.testing.expectEqualStrings(
        \\{"extension":".ts","text":"\"\\\u0000\u001f\b\f\n\r\t猫🐾","mappings":[[4294967295,100,0,99,1,249],[1,1,10,1,0,505],[3,9,1000000000,10000,0,505]]}
    , output.items);
    try encode(&output, allocator, "", &.{}, &.{});
    try std.testing.expectEqualStrings("{\"extension\":\".ts\",\"text\":\"\",\"mappings\":[]}", output.items);
}
