const scanner = @import("scanner");

pub inline fn findAny(s: []const u8, start: usize, comptime needles: []const u8) usize {
    if (s.len - start >= 8) return scanner.findAny(s, start, needles);
    for (s[start..], start..) |byte, i| {
        inline for (needles) |needle| if (byte == needle) return i;
    }
    return s.len;
}

pub inline fn containsAny(s: []const u8, comptime needles: []const u8) bool {
    return findAny(s, 0, needles) != s.len;
}

pub inline fn lastIndexOf(s: []const u8, comptime needle: u8) ?usize {
    if (s.len >= 8) {
        const index = scanner.findLastAny(s, s.len, &.{needle});
        return if (index == s.len) null else index;
    }
    var i = s.len;
    while (i > 0) {
        i -= 1;
        if (s[i] == needle) return i;
    }
    return null;
}
