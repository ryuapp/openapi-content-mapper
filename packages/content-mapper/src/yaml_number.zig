const std = @import("std");
const syntax = @import("document.zig");
const byte_string = @import("equal.zig");
const containsAny = @import("search.zig").containsAny;
const Allocator = std.mem.Allocator;

fn decimalNumber(s: []const u8) bool {
    var i: usize = 0;
    if (s.len > 0 and (s[0] == '+' or s[0] == '-')) i += 1;
    var digits: usize = 0;
    while (i < s.len and std.ascii.isDigit(s[i])) : (i += 1) digits += 1;
    if (i < s.len and s[i] == '.') {
        i += 1;
        while (i < s.len and std.ascii.isDigit(s[i])) : (i += 1) digits += 1;
    }
    if (digits == 0) return false;
    if (i < s.len and (s[i] == 'e' or s[i] == 'E')) {
        i += 1;
        if (i < s.len and (s[i] == '+' or s[i] == '-')) i += 1;
        const start = i;
        while (i < s.len and std.ascii.isDigit(s[i])) : (i += 1) {}
        if (i == start) return false;
    }
    return i == s.len;
}

pub inline fn shortInteger(s: []const u8) ?i64 {
    const signed = s[0] == '-' or s[0] == '+';
    const start: usize = @intFromBool(signed);
    if (s.len == start or s.len - start > 18) return null;
    var value: i64 = 0;
    for (s[start..]) |byte| {
        if (byte < '0' or byte > '9') return null;
        value = value * 10 + (byte - '0');
    }
    return if (s[0] == '-') -value else value;
}
// YAML permits a leading plus, leading zeroes, and an omitted side of the
// decimal point. Normalize those forms to JSON without rounding the number.
fn normalizeDecimal(allocator: Allocator, input: []const u8) ![]const u8 {
    var result: std.ArrayList(u8) = .empty;
    var i: usize = 0;
    if (input[i] == '-' or input[i] == '+') {
        if (input[i] == '-') try result.append(allocator, '-');
        i += 1;
    }
    const integer_start = i;
    while (i < input.len and std.ascii.isDigit(input[i])) : (i += 1) {}
    var first = integer_start;
    while (first + 1 < i and input[first] == '0') : (first += 1) {}
    if (first == i) try result.append(allocator, '0') else try result.appendSlice(allocator, input[first..i]);
    if (i < input.len and input[i] == '.') {
        try result.append(allocator, '.');
        i += 1;
        const fraction_start = i;
        while (i < input.len and std.ascii.isDigit(input[i])) : (i += 1) {}
        if (fraction_start == i) try result.append(allocator, '0') else try result.appendSlice(allocator, input[fraction_start..i]);
    }
    if (i < input.len) try result.appendSlice(allocator, input[i..]);
    return result.toOwnedSlice(allocator);
}
// Convert bases with integer arithmetic to preserve precision in the JSON token.
fn decimalFromBase(allocator: Allocator, digits: []const u8, base: u8) ![]const u8 {
    var decimal: std.ArrayList(u8) = .empty;
    try decimal.append(allocator, 0);
    for (digits) |c| {
        var carry: u16 = std.fmt.charToDigit(c, base) catch return error.InvalidYaml;
        for (decimal.items) |*digit| {
            const value: u16 = @as(u16, digit.*) * base + carry;
            digit.* = @intCast(value % 10);
            carry = value / 10;
        }
        while (carry > 0) {
            try decimal.append(allocator, @intCast(carry % 10));
            carry /= 10;
        }
    }
    std.mem.reverse(u8, decimal.items);
    for (decimal.items) |*digit| digit.* += '0';
    return decimal.toOwnedSlice(allocator);
}
pub fn parseOrString(tree: *syntax.Document, s: []const u8) !syntax.NodeId {
    if (byte_string.startsWith(s, "0x") or byte_string.startsWith(s, "0o")) {
        const base: u8 = if (s[1] == 'x') 16 else 8;
        if (s.len > 2) {
            for (s[2..]) |c| _ = std.fmt.charToDigit(c, base) catch return tree.addString(s);
            const n = std.fmt.parseInt(i64, s[2..], base) catch |err| switch (err) {
                error.InvalidCharacter => return tree.addString(s),
                error.Overflow => return tree.addNumber(try decimalFromBase(tree.allocator, s[2..], base)),
            };
            return tree.addInteger(n);
        }
    }
    if (decimalNumber(s)) {
        const unsigned_plus = if (s[0] == '+') s[1..] else s;
        if (!containsAny(unsigned_plus, ".eE")) {
            const n = std.fmt.parseInt(i64, unsigned_plus, 10) catch |err| switch (err) {
                error.InvalidCharacter => return error.InvalidYaml,
                error.Overflow => {
                    const negative = unsigned_plus[0] == '-';
                    const digits = if (negative) unsigned_plus[1..] else unsigned_plus;
                    var start: usize = 0;
                    while (start + 1 < digits.len and digits[start] == '0') : (start += 1) {}
                    const normalized = if (negative)
                        try tree.allocator.print("-{s}", .{digits[start..]})
                    else
                        digits[start..];
                    return tree.addNumber(normalized);
                },
            };
            return tree.addInteger(n);
        }
        return tree.addNumber(try normalizeDecimal(tree.allocator, s));
    }
    return tree.addString(s);
}
