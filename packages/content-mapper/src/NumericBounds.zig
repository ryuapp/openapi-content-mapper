const std = @import("std");
const syntax = @import("document.zig");
const Document = syntax.Document;
const NodeId = syntax.NodeId;
const NumericBounds = @This();

lower: ?Endpoint = null,
upper: ?Endpoint = null,

const Side = enum { lower, upper };

const Endpoint = struct {
    value: f64,
    exclusive: bool = false,

    fn integer(self: Endpoint, side: Side) i64 {
        const rounded = if (side == .lower) @ceil(self.value) else @floor(self.value);
        const result: i64 = @intFromFloat(rounded);
        if (!self.exclusive or rounded != self.value) return result;
        return if (side == .lower) result + 1 else result - 1;
    }
};

fn decimal(raw: []const u8) ?f64 {
    const mantissa = raw[0 .. std.mem.findAny(u8, raw, "eE") orelse raw.len];
    var digits: usize = 0;
    for (mantissa) |char| {
        if (char >= '1' and char <= '9' or char == '0' and digits != 0) digits += 1;
    }
    if (digits == 0) return 0;
    if (digits > 15) return null;
    const parsed = std.fmt.parseFloat(f64, raw) catch return null;
    return if (@abs(parsed) < std.math.floatMin(f64)) null else parsed;
}

fn number(tree: *const Document, id: ?NodeId) ?f64 {
    const value: f64 = switch (tree.value(id orelse return null)) {
        .integer => |i| @floatFromInt(i),
        .number_string => |raw| decimal(raw) orelse return null,
        else => return null,
    };
    return if (@abs(value) <= 1e15) value else null;
}

fn endpoint(tree: *const Document, schema: NodeId, openapi_30: bool, comptime side: Side) ?Endpoint {
    const inclusive = number(tree, tree.fieldKnown(schema, if (side == .lower) "minimum" else "maximum"));
    const exclusive = tree.fieldKnown(schema, if (side == .lower) "exclusiveMinimum" else "exclusiveMaximum");
    if (openapi_30) return .{ .value = inclusive orelse return null, .exclusive = exclusive == .true_value };
    if (number(tree, exclusive)) |value| {
        if (inclusive == null or (if (side == .lower) value >= inclusive.? else value <= inclusive.?)) {
            return .{ .value = value, .exclusive = true };
        }
    }
    return .{ .value = inclusive orelse return null };
}

pub fn read(tree: *const Document, schema: NodeId, openapi_30: bool) NumericBounds {
    const upper = endpoint(tree, schema, openapi_30, .upper) orelse return .{};
    return .{ .upper = upper, .lower = endpoint(tree, schema, openapi_30, .lower) };
}

pub fn allows(self: NumericBounds, tree: *const Document, id: NodeId) bool {
    const upper = self.upper orelse return true;
    const value = number(tree, id) orelse return true;
    if (value > upper.value or (upper.exclusive and value == upper.value)) return false;
    const lower = self.lower orelse return true;
    return value > lower.value or (!lower.exclusive and value == lower.value);
}

pub const Result = union(enum) {
    broad,
    empty,
    literal: NodeId,
    integers: struct { first: i64, last: i64 },
};

pub fn classify(tree: *const Document, schema: NodeId, openapi_30: bool, integer: bool, limit: usize) Result {
    const bounds = read(tree, schema, openapi_30);
    const lower = bounds.lower orelse return .broad;
    const upper = bounds.upper.?;
    if (lower.value > upper.value or (lower.value == upper.value and (lower.exclusive or upper.exclusive))) {
        return .empty;
    }
    if (!integer) {
        return if (lower.value == upper.value) .{ .literal = tree.fieldKnown(schema, "maximum").? } else .broad;
    }
    const first = lower.integer(.lower);
    const last = upper.integer(.upper);
    if (first > last) return .empty;
    return if (last - first < limit) .{ .integers = .{ .first = first, .last = last } } else .broad;
}
