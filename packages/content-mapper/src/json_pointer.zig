const std = @import("std");
const scanner = @import("scanner");
const findAny = @import("search.zig").findAny;

pub const Segment = union(enum) { key: []const u8, index: usize };

pub fn decodeToken(allocator: std.mem.Allocator, raw: []const u8) ![]const u8 {
    const first = findAny(raw, 0, "~");
    if (first == raw.len) return raw;
    var result: std.ArrayList(u8) = .empty;
    errdefer result.deinit(allocator);
    try result.appendSlice(allocator, raw[0..first]);
    var i = first;
    while (i < raw.len) : (i += 1) {
        const escape = findAny(raw, i, "~");
        try result.appendSlice(allocator, raw[i..escape]);
        if (escape == raw.len) break;
        i = escape + 1;
        if (i >= raw.len) return error.Invalid;
        try result.append(allocator, switch (raw[i]) {
            '0' => '~',
            '1' => '/',
            else => return error.Invalid,
        });
    }
    return result.toOwnedSlice(allocator);
}

pub fn decodeFragment(allocator: std.mem.Allocator, ref: []const u8) ![]const u8 {
    if (ref.len == 0 or ref[0] != '#') return error.Unsupported;
    const first = findAny(ref, 0, "%");
    if (first == ref.len) {
        if (!validUtf8(ref)) return error.Invalid;
        return ref;
    }
    var decoded: std.ArrayList(u8) = .empty;
    errdefer decoded.deinit(allocator);
    try decoded.appendSlice(allocator, ref[0..first]);
    var i = first;
    while (i < ref.len) : (i += 1) {
        const escape = findAny(ref, i, "%");
        try decoded.appendSlice(allocator, ref[i..escape]);
        if (escape == ref.len) break;
        i = escape;
        if (i + 2 >= ref.len) return error.Invalid;
        const high = std.fmt.charToDigit(ref[i + 1], 16) catch return error.Invalid;
        const low = std.fmt.charToDigit(ref[i + 2], 16) catch return error.Invalid;
        try decoded.append(allocator, high * 16 + low);
        i += 2;
    }
    if (!validUtf8(decoded.items)) return error.Invalid;
    return decoded.toOwnedSlice(allocator);
}

inline fn validUtf8(s: []const u8) bool {
    if (s.len >= 16 and scanner.isAscii(s)) return true;
    return std.unicode.utf8ValidateSlice(s);
}

pub fn encodeFragment(allocator: std.mem.Allocator, parts: []const Segment) ![]const u8 {
    var ref: std.ArrayList(u8) = .empty;
    errdefer ref.deinit(allocator);
    try ref.append(allocator, '#');
    for (parts) |part| {
        try ref.append(allocator, '/');
        var number: [20]u8 = undefined;
        const text = switch (part) {
            .key => |key| key,
            .index => |index| try std.mem.print(&number, "{d}", .{index}),
        };
        for (text) |byte| {
            if (byte == '~' or byte == '/') {
                try ref.appendSlice(allocator, if (byte == '~') "~0" else "~1");
            } else if (std.ascii.isAlphanumeric(byte) or std.mem.findScalar(u8, "-._", byte) != null) {
                try ref.append(allocator, byte);
            } else {
                const hex = "0123456789ABCDEF";
                try ref.appendSlice(allocator, &.{ '%', hex[byte >> 4], hex[byte & 15] });
            }
        }
    }
    return ref.toOwnedSlice(allocator);
}

test "malformed escapes release partially decoded pointers" {
    try std.testing.expectError(error.Invalid, decodeToken(std.testing.allocator, "abc~1def~2"));
    try std.testing.expectError(error.Invalid, decodeFragment(std.testing.allocator, "#/%41%XX"));
}
