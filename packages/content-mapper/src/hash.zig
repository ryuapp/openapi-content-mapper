const std = @import("std");
const byte_string = @import("equal.zig");

// HashMap uses the high bits for fingerprints as well as low bucket bits.
// Replicate the 32-bit result so neither half needs a 128-bit multiply.
pub fn widen(value: u32) u64 {
    return (@as(u64, value) << 32) | value;
}
pub const StringContext = struct {
    pub fn hash(_: @This(), key: []const u8) u64 {
        return widen(std.hash.XxHash32.hash(0, key));
    }
    pub fn eql(_: @This(), a: []const u8, b: []const u8) bool {
        return byte_string.bytesEqual(a, b);
    }
};
pub const ArrayStringContext = struct {
    pub fn hash(_: @This(), key: []const u8) u32 {
        return std.hash.XxHash32.hash(0, key);
    }
    pub fn eql(_: @This(), a: []const u8, b: []const u8, _: usize) bool {
        return byte_string.bytesEqual(a, b);
    }
};
pub fn StringMap(comptime Value: type) type {
    return std.HashMap([]const u8, Value, StringContext, 80);
}
pub fn ArrayStringMap(comptime Value: type) type {
    return std.array_hash_map.Custom([]const u8, Value, ArrayStringContext, true);
}
pub fn IntMap(comptime Key: type, comptime Value: type) type {
    comptime switch (@typeInfo(Key)) {
        .int, .@"enum" => {},
        else => @compileError("Expected an integer or enum key"),
    };
    const Context = struct {
        pub fn hash(_: @This(), key: Key) u64 {
            return widen(std.hash.XxHash32.hash(0, std.mem.asBytes(&key)));
        }
        pub fn eql(_: @This(), a: Key, b: Key) bool {
            return a == b;
        }
    };
    return std.HashMap(Key, Value, Context, 80);
}

test "string maps retain key identity, updates and insertion order through growth" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    var map = StringMap(usize).init(allocator);
    var ordered: ArrayStringMap(usize) = .empty;
    try map.put("", 9999);
    for (0..2048) |i| {
        const name = try allocator.print("shared-long-key-prefix-\x00-猫-{d}", .{i});
        try map.put(name, i);
        try ordered.put(allocator, name, i);
    }
    for (0..2048) |i| {
        const name = try allocator.print("shared-long-key-prefix-\x00-猫-{d}", .{i});
        try std.testing.expectEqual(i, map.get(name).?);
        try std.testing.expectEqual(i, ordered.get(name).?);
        try std.testing.expectEqualStrings(name, ordered.keys()[i]);
    }
    const first = ordered.keys()[0];
    try map.put(first, 42);
    try ordered.put(allocator, first, 42);
    try std.testing.expectEqual(@as(usize, 2049), map.count());
    try std.testing.expectEqual(@as(usize, 2048), ordered.count());
    try std.testing.expectEqual(@as(usize, 42), ordered.values()[0]);
    try std.testing.expectEqual(@as(usize, 9999), map.get("").?);
    try std.testing.expectEqual(@as(?usize, null), map.get("missing"));
}

test "integer maps retain aligned pointer and enum keys through growth" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const Enum = enum(u32) { _ };
    var pointers = IntMap(usize, usize).init(arena.allocator());
    var ids = IntMap(Enum, usize).init(arena.allocator());
    for (0..4096) |i| {
        try pointers.put(i * 65536, i);
        try ids.put(@fromBackingInt(@intCast(i)), i);
    }
    for (0..4096) |i| {
        try std.testing.expectEqual(i, pointers.get(i * 65536).?);
        try std.testing.expectEqual(i, ids.get(@fromBackingInt(@intCast(i))).?);
    }
    try std.testing.expectEqual(@as(?usize, null), pointers.get(1));
    try std.testing.expectEqual(@as(?usize, null), ids.get(@fromBackingInt(4096)));
}
