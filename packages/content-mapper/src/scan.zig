// Full-width loads stay inside the input so callers need no padding.

// The tight-capacity caller can overlap the buffers because each consumed
// UTF-16 unit emits at most three bytes before the next unread unit.
pub fn utf16ToUtf8(bytes: []const u8, output: []u8) usize {
    const units = bytes.len / 2;
    const source: [*]align(1) const u16 = @ptrCast(bytes.ptr);
    var read: usize = 0;
    var written: usize = 0;
    while (read < units) {
        if (units - read >= 16) {
            const block = @as(*align(1) const @Vector(16, u16), @ptrCast(source + read)).*;
            if (!@reduce(.Or, block > @as(@Vector(16, u16), @splat(0x7f)))) {
                @as(*align(1) @Vector(16, u8), @ptrCast(output.ptr + written)).* = @truncate(block);
                read += 16;
                written += 16;
                continue;
            }
        }
        const unit = source[read];
        read += 1;
        if (unit < 0x80) {
            output[written] = @intCast(unit);
            written += 1;
        } else if (unit < 0x800) {
            output[written] = 0xc0 | @as(u8, @intCast(unit >> 6));
            output[written + 1] = 0x80 | @as(u8, @intCast(unit & 0x3f));
            written += 2;
        } else if (unit >= 0xd800 and unit <= 0xdbff and read < units and source[read] >= 0xdc00 and source[read] <= 0xdfff) {
            const codepoint = 0x10000 + ((@as(u32, unit) - 0xd800) << 10) + (@as(u32, source[read]) - 0xdc00);
            read += 1;
            output[written] = 0xf0 | @as(u8, @intCast(codepoint >> 18));
            output[written + 1] = 0x80 | @as(u8, @intCast((codepoint >> 12) & 0x3f));
            output[written + 2] = 0x80 | @as(u8, @intCast((codepoint >> 6) & 0x3f));
            output[written + 3] = 0x80 | @as(u8, @intCast(codepoint & 0x3f));
            written += 4;
        } else {
            const value: u16 = if (unit >= 0xd800 and unit <= 0xdfff) 0xfffd else unit;
            output[written] = 0xe0 | @as(u8, @intCast(value >> 12));
            output[written + 1] = 0x80 | @as(u8, @intCast((value >> 6) & 0x3f));
            output[written + 2] = 0x80 | @as(u8, @intCast(value & 0x3f));
            written += 3;
        }
    }
    return written;
}

inline fn matchAny(bytes: anytype, comptime needles: []const u8) @Vector(@typeInfo(@TypeOf(bytes)).vector.len, bool) {
    const classes = comptime blk: {
        const Class = struct { value: u8, ignore: u8 = 0 };
        var values: [needles.len]Class = undefined;
        var used: [needles.len]bool = @splat(false);
        var count: usize = 0;
        for (needles, 0..) |needle, index| {
            if (used[index]) continue;
            used[index] = true;
            var class = Class{ .value = needle };
            for (needles[index + 1 ..], index + 1..) |other, j| {
                if (used[j]) continue;
                const difference = needle ^ other;
                if (difference == 0) {
                    used[j] = true;
                } else if (class.ignore == 0 and difference & (difference - 1) == 0) {
                    // Two bytes differing in one bit share one comparison.
                    class.ignore = difference;
                    used[j] = true;
                }
            }
            values[count] = class;
            count += 1;
        }
        break :blk .{ .values = values, .count = count };
    };
    const V = @TypeOf(bytes);
    var matches: @Vector(@typeInfo(V).vector.len, bool) = @splat(false);
    inline for (classes.values[0..classes.count]) |class| {
        matches |= (bytes & @as(V, @splat(~class.ignore))) == @as(V, @splat(class.value & ~class.ignore));
    }
    return matches;
}

pub noinline fn findAny(s: []const u8, start: usize, comptime needles: []const u8) usize {
    var i = start;
    while (s.len - i >= 16) : (i += 16) {
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        const matches = matchAny(bytes, needles);
        const mask: u16 = @bitCast(matches);
        if (mask != 0) return i + @ctz(mask);
    }
    if (s.len - i >= 8) {
        const bytes = @as(*align(1) const @Vector(8, u8), @ptrCast(s.ptr + i)).*;
        const matches = matchAny(bytes, needles);
        const mask: u8 = @bitCast(matches);
        if (mask != 0) return i + @ctz(mask);
        i += 8;
    }
    while (i < s.len) : (i += 1) {
        inline for (needles) |needle| if (s[i] == needle) return i;
    }
    return s.len;
}

pub noinline fn leadingSpaces(s: []const u8) usize {
    var i: usize = 0;
    while (s.len - i >= 16) : (i += 16) {
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        const mask: u16 = @bitCast(bytes != @as(@Vector(16, u8), @splat(' ')));
        if (mask != 0) return i + @ctz(mask);
    }
    if (s.len - i >= 8) {
        const bytes = @as(*align(1) const @Vector(8, u8), @ptrCast(s.ptr + i)).*;
        const mask: u8 = @bitCast(bytes != @as(@Vector(8, u8), @splat(' ')));
        if (mask != 0) return i + @ctz(mask);
        i += 8;
    }
    while (i < s.len and s[i] == ' ') : (i += 1) {}
    return i;
}

pub noinline fn scanLine(source: []const u8) struct { indent: usize, end: usize } {
    const indent = leadingSpaces(source);
    return .{ .indent = indent, .end = findAny(source, indent, "\n") };
}

pub noinline fn countByte(s: []const u8, comptime needle: u8) usize {
    var count: usize = 0;
    var i: usize = 0;
    while (s.len - i >= 16) : (i += 16) {
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        const mask: u16 = @bitCast(bytes == @as(@Vector(16, u8), @splat(needle)));
        count += @popCount(mask);
    }
    for (s[i..]) |byte| count += @intFromBool(byte == needle);
    return count;
}

// A slice can start at address zero, so a reverse load must stay within it.
pub noinline fn findLastAny(s: []const u8, end: usize, comptime needles: []const u8) usize {
    var i = end;
    while (i >= 16) {
        i -= 16;
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        const mask: u16 = @bitCast(matchAny(bytes, needles));
        if (mask != 0) return i + 15 - @clz(mask);
    }
    if (i >= 8) {
        i -= 8;
        const bytes = @as(*align(1) const @Vector(8, u8), @ptrCast(s.ptr + i)).*;
        const mask: u8 = @bitCast(matchAny(bytes, needles));
        if (mask != 0) return i + 7 - @clz(mask);
    }
    while (i > 0) {
        i -= 1;
        inline for (needles) |needle| if (s[i] == needle) return i;
    }
    return s.len;
}

// JSON and TypeScript strings share these escapes. Non-ASCII UTF-8 bytes
// remain unchanged; only quotes, backslashes and ASCII controls need work.
pub noinline fn stringEscape(s: []const u8, start: usize) usize {
    var i = start;
    while (s.len - i >= 16) : (i += 16) {
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        const matches = (bytes < @as(@Vector(16, u8), @splat(0x20))) |
            (bytes == @as(@Vector(16, u8), @splat('"'))) |
            (bytes == @as(@Vector(16, u8), @splat('\\')));
        const mask: u16 = @bitCast(matches);
        if (mask != 0) return i + @ctz(mask);
    }
    if (s.len - i >= 8) {
        const bytes = @as(*align(1) const @Vector(8, u8), @ptrCast(s.ptr + i)).*;
        const matches = (bytes < @as(@Vector(8, u8), @splat(0x20))) |
            (bytes == @as(@Vector(8, u8), @splat('"'))) |
            (bytes == @as(@Vector(8, u8), @splat('\\')));
        const mask: u8 = @bitCast(matches);
        if (mask != 0) return i + @ctz(mask);
        i += 8;
    }
    while (i < s.len) : (i += 1) {
        if (s[i] < 0x20 or s[i] == '"' or s[i] == '\\') return i;
    }
    return s.len;
}

pub fn writeEscapedJson(text: []const u8, dest: []u8) usize {
    const digits = "0123456789abcdef";
    var from: usize = 0;
    var to: usize = 0;
    while (from < text.len) {
        if (text.len - from >= 16) {
            const V = @Vector(16, u8);
            const block = @as(*align(1) const V, @ptrCast(text.ptr + from)).*;
            const mask: u16 = @bitCast((block < @as(V, @splat(32))) | (block == @as(V, @splat('"'))) | (block == @as(V, @splat('\\'))));
            @as(*align(1) V, @ptrCast(dest.ptr + to)).* = block;
            const run = @ctz(mask);
            from += run;
            to += run;
            if (mask == 0) continue;
        }
        const byte = text[from];
        from += 1;
        const escape: u8 = switch (byte) {
            '"', '\\' => byte,
            '\n' => 'n',
            '\r' => 'r',
            '\t' => 't',
            8 => 'b',
            12 => 'f',
            else => 0,
        };
        if (escape != 0) {
            dest[to..][0..2].* = .{ '\\', escape };
            to += 2;
        } else if (byte < 32) {
            dest[to..][0..6].* = .{ '\\', 'u', '0', '0', digits[byte >> 4], digits[byte & 15] };
            to += 6;
        } else {
            dest[to] = byte;
            to += 1;
        }
    }
    return to;
}

pub fn nonAscii(s: []const u8, start: usize) usize {
    return byteAtLeast(s, start, 0x80);
}

pub fn unescapeRpcInput(bytes: []u8) ?usize {
    const std = @import("std");
    var read: usize = 0;
    var written: usize = 0;
    while (read < bytes.len) {
        const end = if (read - written >= 16 and bytes.len - read >= 16) blk: {
            const V = @Vector(16, u8);
            const block = @as(*align(1) const V, @ptrCast(bytes.ptr + read)).*;
            const mask: u16 = @bitCast((block < @as(V, @splat(0x20))) | (block == @as(V, @splat('"'))) | (block == @as(V, @splat('\\'))));
            @as(*align(1) V, @ptrCast(bytes.ptr + written)).* = block;
            if (mask == 0) {
                written += 16;
                read += 16;
                continue;
            }
            const length = @ctz(mask);
            written += length;
            break :blk read + length;
        } else blk: {
            const stop = stringEscape(bytes, read);
            const length = stop - read;
            if (written != read) @memmove(bytes[written..][0..length], bytes[read..stop]);
            written += length;
            break :blk stop;
        };
        if (end == bytes.len) break;
        if (bytes[end] != '\\' or end + 1 == bytes.len) return null;
        if (std.mem.startsWith(u8, bytes[end..], "\\r\\n")) {
            bytes[written..][0..2].* = .{ '\r', '\n' };
            written += 2;
            read = end + 4;
            continue;
        }
        if (bytes[end + 1] == 'u') {
            if (bytes.len - end < 6) return null;
            var unit: u16 = 0;
            for (bytes[end + 2 ..][0..4]) |digit| unit = (unit << 4) | (std.fmt.charToDigit(digit, 16) catch return null);
            written += std.unicode.utf8Encode(unit, bytes[written..]) catch return null;
            read = end + 6;
            continue;
        }
        bytes[written] = switch (bytes[end + 1]) {
            '\\', '"', '/' => |byte| byte,
            'n' => '\n',
            'r' => '\r',
            't' => '\t',
            'b' => 8,
            'f' => 12,
            else => return null,
        };
        written += 1;
        read = end + 2;
    }
    return written;
}

test "RPC input compaction preserves UTF-8 and falls back on unsupported JSON strings" {
    const std = @import("std");
    const escaped = "文\\n\\t\\\\\\/\\\"\\b\\f\\r\\u003c\\u732b𐀀";
    var bytes = escaped.*;
    const length = unescapeRpcInput(&bytes).?;
    try std.testing.expectEqualStrings("文\n\t\\/\"\x08\x0c\r<猫𐀀", bytes[0..length]);
    inline for (.{ "\\", "\\u123", "\\u000g", "\\ud800", "\"", "\t", "\\q" }) |invalid| {
        var copy = invalid.*;
        try std.testing.expectEqual(@as(?usize, null), unescapeRpcInput(&copy));
    }
}

test "RPC input compaction preserves adjacent escapes at every vector offset" {
    const std = @import("std");
    for (15..18) |gap| {
        for (0..32) |offset| {
            var prefix: [34]u8 = undefined;
            for (0..17) |i| @memcpy(prefix[2 * i ..][0..2], "\\n");
            const middle: [31]u8 = @splat('x');
            const tail = "\\r\\n\\r\\t\\n\\\\r\\\\n\\u732b\\t\\\\end";
            var buffer: [prefix.len + middle.len + tail.len]u8 = undefined;
            const input = try std.mem.print(&buffer, "{s}{s}{s}", .{ prefix[0 .. 2 * gap], middle[0..offset], tail });
            const len = unescapeRpcInput(input).?;
            const newlines: [17]u8 = @splat('\n');
            try std.testing.expectEqualSlices(u8, newlines[0..gap], buffer[0..gap]);
            try std.testing.expectEqualSlices(u8, middle[0..offset], buffer[gap..][0..offset]);
            try std.testing.expectEqualStrings("\r\n\r\t\n\\r\\n猫\t\\end", buffer[gap + offset .. len]);
        }
    }
}

const Utf8Block = @Vector(16, u8);

pub fn validatedUtf16Difference(bytes: []const u8) ?u32 {
    var buffer: [19]u8 = @splat(0);
    var i: usize = 0;
    if (bytes.len >= 16) {
        @memcpy(buffer[3..], bytes[0..16]);
        if (!validUtf8Block(buffer[3..].ptr)) return null;
        i = 16;
        while (bytes.len - i >= 16) : (i += 16) {
            if (!validUtf8Block(bytes.ptr + i)) return null;
        }
    }
    @memset(&buffer, 0);
    if (i != 0) @memcpy(buffer[0..3], bytes[i - 3 .. i]);
    @memcpy(buffer[3..][0 .. bytes.len - i], bytes[i..]);
    if (!validUtf8Block(buffer[3..].ptr)) return null;
    return utf16Difference(bytes);
}

inline fn utf8Load(address: [*]const u8) Utf8Block {
    return @as(*align(1) const Utf8Block, @ptrCast(address)).*;
}

inline fn validUtf8Block(address: [*]const u8) bool {
    const block = utf8Load(address);
    const lead = utf8Load(address - 1);
    const second = utf8Load(address - 2);
    const third = utf8Load(address - 3);
    const continuation = (block & @as(Utf8Block, @splat(0xc0))) == @as(Utf8Block, @splat(0x80));
    const expected = (lead >= @as(Utf8Block, @splat(0xc0))) |
        (second >= @as(Utf8Block, @splat(0xe0))) |
        (third >= @as(Utf8Block, @splat(0xf0)));
    const invalid = (continuation != expected) |
        (block == @as(Utf8Block, @splat(0xc0))) |
        (block == @as(Utf8Block, @splat(0xc1))) |
        (block > @as(Utf8Block, @splat(0xf4))) |
        ((lead == @as(Utf8Block, @splat(0xe0))) & (block < @as(Utf8Block, @splat(0xa0)))) |
        ((lead == @as(Utf8Block, @splat(0xed))) & (block >= @as(Utf8Block, @splat(0xa0)))) |
        ((lead == @as(Utf8Block, @splat(0xf0))) & (block < @as(Utf8Block, @splat(0x90)))) |
        ((lead == @as(Utf8Block, @splat(0xf4))) & (block >= @as(Utf8Block, @splat(0x90))));
    return @as(u16, @bitCast(invalid)) == 0;
}

pub fn utf16Difference(bytes: []const u8) u32 {
    const Vec = @Vector(16, u8);
    var continuations: u32 = 0;
    var supplementary: u32 = 0;
    var i: usize = 0;
    while (bytes.len - i >= 16) : (i += 16) {
        const block = @as(*align(1) const Vec, @ptrCast(bytes.ptr + i)).*;
        continuations += @popCount(@as(u16, @bitCast((block & @as(Vec, @splat(0xc0))) == @as(Vec, @splat(0x80)))));
        supplementary += @popCount(@as(u16, @bitCast(block >= @as(Vec, @splat(0xf0)))));
    }
    for (bytes[i..]) |byte| {
        continuations += @intFromBool(byte & 0xc0 == 0x80);
        supplementary += @intFromBool(byte >= 0xf0);
    }
    return continuations - supplementary;
}

pub noinline fn byteAtLeast(s: []const u8, start: usize, comptime minimum: u8) usize {
    var i = start;
    while (s.len - i >= 16) : (i += 16) {
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        const mask: u16 = @bitCast(bytes >= @as(@Vector(16, u8), @splat(minimum)));
        if (mask != 0) return i + @ctz(mask);
    }
    if (s.len - i >= 8) {
        const bytes = @as(*align(1) const @Vector(8, u8), @ptrCast(s.ptr + i)).*;
        const mask: u8 = @bitCast(bytes >= @as(@Vector(8, u8), @splat(minimum)));
        if (mask != 0) return i + @ctz(mask);
        i += 8;
    }
    while (i < s.len) : (i += 1) if (s[i] >= minimum) return i;
    return s.len;
}

// ASCII is already valid UTF-8. Other inputs still need the full validator.
pub noinline fn isAscii(s: []const u8) bool {
    var i: usize = 0;
    while (s.len - i >= 16) : (i += 16) {
        const bytes = @as(*align(1) const @Vector(16, u8), @ptrCast(s.ptr + i)).*;
        if (@reduce(.Or, bytes >= @as(@Vector(16, u8), @splat(0x80)))) return false;
    }
    if (s.len - i >= 8) {
        const bytes = @as(*align(1) const @Vector(8, u8), @ptrCast(s.ptr + i)).*;
        if (@reduce(.Or, bytes >= @as(@Vector(8, u8), @splat(0x80)))) return false;
        i += 8;
    }
    for (s[i..]) |byte| if (byte >= 0x80) return false;
    return true;
}

test "block UTF-8 validation and UTF-16 differences match the scalar decoder" {
    const std = @import("std");
    const seed = "aé猫🐾\u{d7ff}\u{e000}\u{10ffff}\u{800}\u{10000}";
    var storage: [16 + seed.len * 2]u8 = undefined;
    for (0..16) |prefix| {
        const text = storage[0 .. prefix + seed.len * 2];
        @memset(text[0..prefix], 'x');
        @memcpy(text[prefix..][0..seed.len], seed);
        @memcpy(text[prefix + seed.len ..], seed);
        for (prefix..text.len) |i| {
            const original = text[i];
            for (0..256) |value| {
                text[i] = @intCast(value);
                const expected = if (std.unicode.Utf8View.init(text)) |view| blk: {
                    var iterator = view.iterator();
                    var difference: u32 = 0;
                    while (iterator.nextCodepointSlice()) |sequence| {
                        difference += @intCast(sequence.len - @as(usize, if (sequence.len == 4) 2 else 1));
                    }
                    break :blk @as(?u32, difference);
                } else |_| null;
                try std.testing.expectEqual(expected, validatedUtf16Difference(text));
            }
            text[i] = original;
        }
        for (0..text.len + 1) |len| {
            try std.testing.expectEqual(std.unicode.utf8ValidateSlice(text[0..len]), validatedUtf16Difference(text[0..len]) != null);
        }
    }
}

test "byte searches retain the first match across vector boundaries and unaligned tails" {
    const std = @import("std");
    var storage: [96]u8 = undefined;
    inline for (.{ "\n", "\"\\", "'\"#[]{}:" }) |needles| {
        for (0..16) |alignment| {
            for (0..66) |len| {
                const bytes = storage[alignment..][0..len];
                for (0..len + 1) |position| {
                    @memset(bytes, 'x');
                    if (position < len) bytes[position] = needles[position % needles.len];
                    for ([_]usize{ 0, len / 2, len }) |start| {
                        var expected = len;
                        for (bytes[start..], start..) |byte, i| {
                            if (std.mem.findScalar(u8, needles, byte) != null) {
                                expected = i;
                                break;
                            }
                        }
                        try std.testing.expectEqual(expected, findAny(bytes, start, needles));
                    }
                }
            }
        }
    }
}

test "indentation scans stop at tabs and non-ASCII bytes without reading past a tail" {
    const std = @import("std");
    var storage: [96]u8 = undefined;
    for (0..16) |alignment| {
        for (0..66) |len| {
            const bytes = storage[alignment..][0..len];
            for (0..len + 1) |position| {
                for ([_]u8{ '\t', 0, 0x80, 'x' }) |byte| {
                    @memset(bytes, ' ');
                    if (position < len) bytes[position] = byte;
                    try std.testing.expectEqual(position, leadingSpaces(bytes));
                }
            }
        }
    }
}

test "string escape scans distinguish every byte at vector and slice boundaries" {
    const std = @import("std");
    var storage: [96]u8 = undefined;
    for (0..16) |alignment| {
        for ([_]usize{ 0, 1, 15, 16, 17, 31, 32, 33, 64 }) |len| {
            const bytes = storage[alignment..][0..len];
            for ([_]usize{ 0, len / 2, len -| 1 }) |position| {
                for (0..256) |value| {
                    @memset(bytes, 'x');
                    if (position < len) bytes[position] = @intCast(value);
                    for ([_]usize{ 0, position, @min(position + 1, len), len }) |start| {
                        const expected = if (position < len and position >= start and
                            (value < 0x20 or value == '"' or value == '\\')) position else len;
                        try std.testing.expectEqual(expected, stringEscape(bytes, start));
                    }
                }
            }
        }
    }
}

test "folded character classes never match another byte" {
    const std = @import("std");
    var bytes: [65]u8 = undefined;
    inline for (.{ "", "''", "'\"#[]{}:", "'\"[]{}:", "[{", "\x00\x01\x80\x81\xff", "/%", "\\", "*\r\n" }) |needles| {
        for (0..256) |value| {
            @memset(&bytes, @intCast(value));
            for ([_]usize{ 0, 1, 7, 8, 9, 15, 16, 17, 31, 32, 33, 65 }) |len| {
                const expected: usize = if (len > 0 and std.mem.findScalar(u8, needles, @intCast(value)) != null) 0 else len;
                try std.testing.expectEqual(expected, findAny(bytes[0..len], 0, needles));
            }
        }
    }
}

test "ASCII detection checks all bytes at unaligned vector and tail positions" {
    const std = @import("std");
    var storage: [96]u8 = undefined;
    for (0..16) |alignment| {
        for ([_]usize{ 0, 1, 7, 8, 9, 15, 16, 17, 31, 32, 33, 65 }) |len| {
            const bytes = storage[alignment..][0..len];
            for ([_]usize{ 0, len / 2, len -| 1 }) |position| {
                for (0..256) |value| {
                    @memset(bytes, 'x');
                    if (position < len) bytes[position] = @intCast(value);
                    try std.testing.expectEqual(len == 0 or value < 0x80, isAscii(bytes));
                }
            }
        }
    }
}

test "reverse searches respect every end position and retain the last match" {
    const std = @import("std");
    var storage: [96]u8 = undefined;
    for (0..16) |alignment| {
        for (0..66) |len| {
            const bytes = storage[alignment..][0..len];
            for (0..len + 1) |position| {
                @memset(bytes, 'x');
                if (len > 0) bytes[0] = '/';
                if (position < len) bytes[position] = '%';
                for ([_]usize{ 0, position, @min(position + 1, len), len }) |end| {
                    var expected = len;
                    var i = end;
                    while (i > 0) {
                        i -= 1;
                        if (bytes[i] == '/' or bytes[i] == '%') {
                            expected = i;
                            break;
                        }
                    }
                    try std.testing.expectEqual(expected, findLastAny(bytes, end, "/%"));
                }
            }
        }
    }
}
