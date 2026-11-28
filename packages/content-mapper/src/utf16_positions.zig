const std = @import("std");
const scanner = @import("scanner");
const Allocator = std.mem.Allocator;
const Adjustment = struct { boundary: u32, difference: u32 };
const sparse_limit = 4096;
const block_size = 256;

pub const Index = struct {
    bytes: []const u8 = &.{},
    points: std.ArrayList(Adjustment) = .empty,
    blocks: std.ArrayList(u32) = .empty,

    pub fn build(self: *Index, allocator: Allocator, bytes: []const u8) !bool {
        self.bytes = bytes;
        self.points.clearRetainingCapacity();
        self.blocks.clearRetainingCapacity();
        var i: usize = 0;
        var difference: u32 = 0;
        while (true) {
            i = scanner.nonAscii(bytes, i);
            if (i == bytes.len) return true;
            if (self.points.items.len == sparse_limit) return self.buildBlocks(allocator, i);
            const width = sequenceWidth(bytes[i..]) orelse return false;
            i += width;
            difference += differenceForWidth(width);
            try self.points.append(allocator, .{ .boundary = @intCast(i), .difference = difference });
        }
    }

    fn buildBlocks(self: *Index, allocator: Allocator, start: usize) !bool {
        const bytes = self.bytes;
        try self.blocks.resize(allocator, bytes.len / block_size + 2);
        const blocks = self.blocks.items;
        var next_block: usize = 0;
        var difference: u32 = 0;
        for (self.points.items) |point| {
            fillBefore(blocks, &next_block, point.boundary, difference);
            difference = point.difference;
        }
        var i = start;
        while (i < bytes.len) {
            if (bytes[i] < 0x80) i = scanner.nonAscii(bytes, i);
            if (i == bytes.len) break;
            fillBefore(blocks, &next_block, i + 1, difference);
            const boundary = if (next_block > bytes.len / block_size) bytes.len else next_block * block_size;
            const end = codepointStart(bytes, boundary);
            if (end < i) return false;
            difference += scanner.validatedUtf16Difference(bytes[i..end]) orelse return false;
            blocks[next_block] = difference;
            next_block += 1;
            i = end;
        }
        @memset(blocks[next_block..], difference);
        return true;
    }

    pub fn empty(self: *const Index) bool {
        return self.points.items.len == 0;
    }

    pub fn dense(self: *const Index) bool {
        return self.blocks.items.len != 0;
    }

    pub inline fn position(self: *const Index, offset: u32, hint: *usize, comptime check_blocks: bool) u32 {
        if (check_blocks and self.dense()) return self.blockPosition(offset);
        const points = self.points.items;
        const current = hint.*;
        if ((current == 0 or points[current - 1].boundary <= offset) and
            (current == points.len or offset < points[current].boundary))
        {
            return offset - if (current == 0) @as(u32, 0) else points[current - 1].difference;
        }
        var low: usize = 0;
        var high = points.len;
        while (low < high) {
            const middle = (low + high) / 2;
            if (points[middle].boundary <= offset) low = middle + 1 else high = middle;
        }
        hint.* = low;
        return offset - if (low == 0) @as(u32, 0) else points[low - 1].difference;
    }

    fn blockPosition(self: *const Index, offset: u32) u32 {
        const bounded = @min(offset, self.bytes.len);
        const block = bounded / block_size;
        const difference = self.blocks.items[block];
        const base = block * block_size;
        if (bounded == base or difference == self.blocks.items[block + 1]) return offset - difference;
        const start = codepointStart(self.bytes, base);
        const end = codepointStart(self.bytes, bounded);
        return offset - difference - scanner.utf16Difference(self.bytes[start..end]);
    }
};

fn sequenceWidth(bytes: []const u8) ?usize {
    const width: usize = std.unicode.utf8ByteSequenceLength(bytes[0]) catch return null;
    if (width > bytes.len) return null;
    switch (width) {
        1 => {},
        2 => _ = std.unicode.utf8Decode2(bytes[0..2].*) catch return null,
        3 => _ = std.unicode.utf8Decode3(bytes[0..3].*) catch return null,
        4 => _ = std.unicode.utf8Decode4(bytes[0..4].*) catch return null,
        else => unreachable,
    }
    return width;
}

inline fn differenceForWidth(width: usize) u32 {
    return @intCast(if (width == 4) 2 else width - 1);
}

fn fillBefore(blocks: []u32, next_block: *usize, boundary: usize, difference: u32) void {
    const end = (boundary - 1) / block_size + 1;
    if (end <= next_block.*) return;
    @memset(blocks[next_block.*..end], difference);
    next_block.* = end;
}

fn codepointStart(bytes: []const u8, offset: usize) usize {
    var i = offset;
    while (i > 0 and i < bytes.len and bytes[i] & 0xc0 == 0x80) i -= 1;
    return i;
}

test "dense positions agree at block crossings and inside multibyte sequences" {
    const allocator = std.testing.allocator;
    var bytes: std.ArrayList(u8) = .empty;
    defer bytes.deinit(allocator);
    for (0..sparse_limit) |_| try bytes.appendSlice(allocator, "猫");
    @memset(try bytes.addManyAsSlice(allocator, block_size * 3 - 1), 'a');
    for (0..block_size) |_| try bytes.appendSlice(allocator, "🐾é猫☃");
    @memset(try bytes.addManyAsSlice(allocator, block_size * 3), 'z');
    var index: Index = .{};
    defer index.points.deinit(allocator);
    defer index.blocks.deinit(allocator);
    try std.testing.expect(try index.build(allocator, bytes.items));
    try std.testing.expect(index.blocks.items.len > 0);
    var hint: usize = 0;
    var start: u32 = 0;
    var expected: u32 = 0;
    var view = (try std.unicode.Utf8View.init(bytes.items)).iterator();
    while (view.nextCodepointSlice()) |sequence| {
        for (0..sequence.len) |i| {
            const delta: u32 = @intCast(i);
            try std.testing.expectEqual(expected + delta, index.position(start + delta, &hint, true));
        }
        start += @intCast(sequence.len);
        expected += if (sequence.len == 4) @as(u32, 2) else 1;
    }
    try std.testing.expectEqual(expected, index.position(start, &hint, true));
    try std.testing.expectEqual(@as(u32, 1), index.position(3, &hint, true));
    try bytes.append(allocator, 0xff);
    try std.testing.expect(!try index.build(allocator, bytes.items));
}
