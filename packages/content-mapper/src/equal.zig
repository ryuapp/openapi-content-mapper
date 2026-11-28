pub fn bytesEqual(a: []const u8, b: []const u8) bool {
    if (@inComptime()) return @import("std").mem.eql(u8, a, b);
    if (a.len != b.len) return false;
    const len = a.len;
    if (len == 0 or a.ptr == b.ptr) return true;
    if (len < 16) {
        if (len >= 8) return word(u64, a.ptr) == word(u64, b.ptr) and word(u64, a.ptr + len - 8) == word(u64, b.ptr + len - 8);
        if (len >= 4) return word(u32, a.ptr) == word(u32, b.ptr) and word(u32, a.ptr + len - 4) == word(u32, b.ptr + len - 4);
        return a[0] == b[0] and a[len / 2] == b[len / 2] and a[len - 1] == b[len - 1];
    }
    const V = @Vector(16, u8);
    const last = len - 16;
    var offset: usize = 0;
    while (offset < last) : (offset += 16) {
        if (@reduce(.Or, word(V, a.ptr + offset) != word(V, b.ptr + offset))) return false;
    }
    return @reduce(.And, word(V, a.ptr + last) == word(V, b.ptr + last));
}

inline fn word(comptime T: type, bytes: [*]const u8) T {
    return @as(*align(1) const T, @ptrCast(bytes)).*;
}

pub inline fn startsWith(text: []const u8, prefix: []const u8) bool {
    return text.len >= prefix.len and bytesEqual(text[0..prefix.len], prefix);
}

pub inline fn endsWith(text: []const u8, suffix: []const u8) bool {
    return text.len >= suffix.len and bytesEqual(text[text.len - suffix.len ..], suffix);
}

test "byte equality handles unaligned slices and every mismatch position" {
    const testing = @import("std").testing;
    var left: [80]u8 = undefined;
    var right: [81]u8 = undefined;
    for (&left, 0..) |*byte, index| byte.* = @truncate(index * 29);
    for (0..16) |alignment| {
        for (0..65) |len| {
            const a = left[alignment..][0..len];
            const b = right[alignment + 1 ..][0..len];
            @memcpy(b, a);
            try testing.expect(bytesEqual(a, a));
            try testing.expect(bytesEqual(a, b));
            if (len != 0) try testing.expect(!bytesEqual(a, b[0 .. len - 1]));
            for (b) |*byte| {
                byte.* ^= 0x80;
                try testing.expect(!bytesEqual(a, b));
                byte.* ^= 0x80;
            }
        }
    }
}

test "prefix and suffix equality handle empty, longer, and exact-length slices" {
    const testing = @import("std").testing;
    const text = "prefix\x00猫-middle-suffix";
    try testing.expect(startsWith(text, ""));
    try testing.expect(endsWith(text, ""));
    try testing.expect(startsWith(text, text));
    try testing.expect(endsWith(text, text));
    try testing.expect(startsWith(text, "prefix\x00猫"));
    try testing.expect(endsWith(text, "猫-middle-suffix"));
    try testing.expect(!startsWith(text, "prefix\x00犬"));
    try testing.expect(!endsWith(text, "犬-middle-suffix"));
    try testing.expect(!startsWith(text, text ++ "x"));
    try testing.expect(!endsWith(text, "x" ++ text));
}
