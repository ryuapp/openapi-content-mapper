const std = @import("std");
const byte_string = @import("equal.zig");
const syntax = @import("document.zig");
const sharing = @import("type_sharing.zig");
const Allocator = std.mem.Allocator;
const Span = sharing.Span;
const Interval = struct { start: u32, end: u32 };
const Event = struct { source: Interval, output: Interval, primitive: bool };
const Replacement = struct { start: usize, end: usize, value: []const u8 };
const max_width_change = 64;
pub const array_item_width = 96;
const WidthLimit = struct { start: u32, end: u32, array_item: bool };

fn firstDifference(left: []const u8, right: []const u8) usize {
    const len = @min(left.len, right.len);
    var i: usize = 0;
    while (len - i >= 8) : (i += 8) {
        const different = std.mem.readInt(u64, left[i..][0..8], .little) ^ std.mem.readInt(u64, right[i..][0..8], .little);
        if (different != 0) return i + @ctz(different) / 8;
    }
    while (i < len and left[i] == right[i]) i += 1;
    return i;
}

fn plainString(value: []const u8) bool {
    if (value.len == 0 or value.len > 4096 or value[value.len - 1] == ' ') return false;
    if (!std.ascii.isAlphabetic(value[0]) and value[0] < 128) return false;
    for (value) |c| {
        if (!(std.ascii.isAlphanumeric(c) or c >= 128 or c == ' ' or c == '-' or c == '_' or c == '.' or c == '/')) return false;
    }
    inline for (.{ "true", "false", "null" }) |atom| if (std.ascii.eqlIgnoreCase(value, atom)) return false;
    return std.unicode.utf8ValidateSlice(value);
}

fn changedValues(before: []const u8, after: []const u8, storage: *[8]Replacement) ?[]const Replacement {
    var count: usize = 0;
    var old: usize = 0;
    var new: usize = 0;
    while (true) {
        const common = firstDifference(before[old..], after[new..]);
        old += common;
        new += common;
        if (old == before.len and new == after.len) return storage[0..count];
        if (count == storage.len) return null;
        const begin = if (std.mem.findScalarLast(u8, before[0..old], '\n')) |at| at + 1 else 0;
        const prefix_len = old - begin;
        if (new < prefix_len) return null;
        const old_eol = std.mem.findScalarPos(u8, before, old, '\n') orelse before.len;
        const new_eol = std.mem.findScalarPos(u8, after, new, '\n') orelse after.len;
        if ((old_eol == before.len) != (new_eol == after.len)) return null;
        const old_cr = old_eol > begin and before[old_eol - 1] == '\r';
        const new_cr = new_eol > new - prefix_len and after[new_eol - 1] == '\r';
        if (old_cr != new_cr) return null;
        const end = old_eol - @intFromBool(old_cr);
        const new_end = new_eol - @intFromBool(new_cr);
        const colon = std.mem.find(u8, before[begin..end], ": ") orelse return null;
        const key = std.mem.trimStart(u8, before[begin..][0..colon], " ");
        if (key.len == 0) return null;
        for (key) |c| if (!std.ascii.isAlphanumeric(c) and c != '-' and c != '_') return null;
        if (colon + 2 > prefix_len) return null;
        const start = begin + colon + 2;
        const new_start = new - prefix_len + colon + 2;
        if (new_start > new_end or !plainString(before[start..end]) or !plainString(after[new_start..new_end])) return null;
        storage[count] = .{ .start = start, .end = end, .value = after[new_start..new_end] };
        count += 1;
        old = old_eol;
        new = new_eol;
    }
}

fn translate(position: usize, changes: []const Replacement) ?usize {
    var old: usize = 0;
    var new: usize = 0;
    for (changes) |change| {
        if (position <= change.start) break;
        if (position < change.end) return null;
        new += change.start - old + change.value.len;
        old = change.end;
    }
    return new + (position - old);
}

test "plain YAML edits preserve original byte coordinates across lines" {
    var storage: [8]Replacement = undefined;
    const before = "summary: old\r\ntype: integer\r\nname: unchanged";
    const after = "summary: 猫🐾\r\ntype: string\r\nname: unchanged";
    const changes = changedValues(before, after, &storage).?;
    try std.testing.expectEqual(2, changes.len);
    try std.testing.expectEqualStrings("猫🐾", changes[0].value);
    try std.testing.expectEqualStrings("integer", before[changes[1].start..changes[1].end]);
    try std.testing.expectEqual(std.mem.find(u8, after, "unchanged"), translate(std.mem.find(u8, before, "unchanged").?, changes));
    try std.testing.expectEqual(null, translate(changes[0].start + 1, changes));
    for ([_][]const u8{ "null", "yes: no", "[array]", "word # comment", "word ", "2.5", "&anchor", "a\xff" }) |value| {
        var buffer: [64]u8 = undefined;
        const source = try std.mem.print(&buffer, "summary: {s}", .{value});
        try std.testing.expectEqual(null, changedValues("summary: old", source, &storage));
    }
    try std.testing.expectEqual(null, changedValues("type: string\n", "name: string\n", &storage));
    try std.testing.expectEqual(null, changedValues("type: string\n", "type: string\r\n", &storage));
}

const CaptureHint = struct {
    length: usize = 0,
    hashes: [32]u32 = undefined,

    fn width(len: usize) usize {
        return @min(8192, len / 32);
    }

    fn matches(bytes: []const u8, offset: usize, size: usize, expected: u32) bool {
        return offset <= bytes.len - size and std.hash.XxHash32.hash(0, bytes[offset..][0..size]) == expected;
    }

    fn observe(self: *CaptureHint, bytes: []const u8) bool {
        const size = width(bytes.len);
        const comparable = self.length != 0 and width(self.length) == size;
        var different: usize = 0;
        for (&self.hashes, 0..) |*hash, i| {
            const offset = (bytes.len - size) * i / (self.hashes.len - 1);
            const current = std.hash.XxHash32.hash(0, bytes[offset..][0..size]);
            if (comparable and current != hash.* and different <= 2) {
                const old_offset = (self.length - size) * i / (self.hashes.len - 1);
                const from_end = self.length - old_offset;
                const same_left = old_offset != offset and matches(bytes, old_offset, size, hash.*);
                const same_right = from_end <= bytes.len and bytes.len - from_end != offset and
                    bytes.len - from_end != old_offset and matches(bytes, bytes.len - from_end, size, hash.*);
                if (!same_left and !same_right) different += 1;
            }
            hash.* = current;
        }
        self.length = bytes.len;
        return comparable and different <= 2;
    }
};

pub const Snapshot = struct {
    pool: std.heap.ArenaAllocator,
    previous_len: usize = 0,
    inline_types: bool = false,
    prefix: [48]u8 = undefined,
    suffix: [48]u8 = undefined,
    hint: CaptureHint = .{},
    misses: u8 = 6,
    retry_after: u8 = 6,
    recording: bool = false,
    valid: bool = false,
    source: []const u8 = &.{},
    text: []const u8 = &.{},
    spans: []const Span = &.{},
    roles: []const u8 = &.{},
    blocks: []const Interval = &.{},
    near_limits: std.ArrayList(WidthLimit) = .empty,
    events: std.ArrayList(Event) = .empty,
    editable: std.bit_set.Dynamic = .{},
    observed: std.bit_set.Dynamic = .{},

    pub fn init(allocator: Allocator) Snapshot {
        return .{ .pool = .init(allocator) };
    }

    pub fn discard(self: *Snapshot) void {
        const allocator = self.pool.child_allocator;
        self.pool.deinit();
        self.* = init(allocator);
    }

    pub fn consider(self: *Snapshot, bytes: []const u8) void {
        const prefix = bytes[0..self.prefix.len];
        const suffix = bytes[bytes.len - self.suffix.len ..];
        const similar = @max(self.previous_len, bytes.len) - @min(self.previous_len, bytes.len) <= bytes.len / 8 and
            (byte_string.bytesEqual(&self.prefix, prefix) or byte_string.bytesEqual(&self.suffix, suffix));
        if (!similar and self.previous_len != 0) self.discard();
        self.misses +|= 1;
        if (similar and self.misses >= self.retry_after) {
            if (self.hint.length == 0 and (self.valid or self.pool.queryCapacity() != 0)) {
                const delay = self.retry_after;
                self.discard();
                self.retry_after = delay;
                self.misses = delay;
            }
            if (self.hint.observe(bytes)) {
                self.hint.length = 0;
                self.misses = 0;
                self.retry_after = @min(self.retry_after * 2, 96);
                self.recording = true;
            }
        }
        self.previous_len = bytes.len;
        @memcpy(&self.prefix, prefix);
        @memcpy(&self.suffix, suffix);
    }

    pub fn note(self: *Snapshot, source: syntax.Origin, position: usize, width: usize, primitive: bool) void {
        if (self.events.items.len == self.events.capacity and self.pool.queryCapacity() >= 16 * 1024 * 1024) {
            self.recording = false;
            return;
        }
        self.events.append(self.pool.allocator(), .{
            .source = .{ .start = @intCast(source.start), .end = @intCast(source.start + source.len) },
            .output = .{ .start = @intCast(position), .end = @intCast(position + width) },
            .primitive = primitive,
        }) catch {
            self.recording = false;
        };
    }

    pub fn noteBlock(self: *Snapshot, start: usize, output: []const u8) void {
        const body = output[start..];
        if (body.len == 0 or body[0] != '{' or body[body.len - 1] != '}') return;
        if (body.len > sharing.minimum_width + max_width_change and
            (body.len < sharing.maximum_width - max_width_change or body.len > sharing.maximum_width + max_width_change)) return;
        self.noteLimit(start, output.len, false);
    }

    pub fn noteArrayItem(self: *Snapshot, start: usize, end: usize) void {
        const width = end - start;
        if (width < array_item_width - max_width_change or width > array_item_width + max_width_change) return;
        self.noteLimit(start, end, true);
    }

    fn noteLimit(self: *Snapshot, start: usize, end: usize, array_item: bool) void {
        if (self.near_limits.items.len == self.near_limits.capacity and self.pool.queryCapacity() >= 16 * 1024 * 1024) {
            self.recording = false;
            return;
        }
        self.near_limits.append(self.pool.allocator(), .{ .start = @intCast(start), .end = @intCast(end), .array_item = array_item }) catch {
            self.recording = false;
        };
    }

    pub fn save(self: *Snapshot, tree: *const syntax.Document, output: []const u8, spans: []const Span, roles: []const u8, types: *const sharing.Sharing) !void {
        const size = @as(u64, tree.source.len) + output.len + @as(u64, spans.len) * @sizeOf(Span) + roles.len +
            @as(u64, types.blocks.items.len) * @sizeOf(Interval) + tree.source.len / 4 + self.pool.queryCapacity();
        if (size > 64 * 1024 * 1024) return;
        const allocator = self.pool.allocator();
        try self.editable.resize(allocator, tree.source.len, false);
        try self.observed.resize(allocator, tree.source.len, false);
        tree.indexScalarUses(&self.editable, &self.observed);
        for (spans) |s| {
            if (s.original > tree.source.len or s.original_len > tree.source.len - s.original) return;
            self.observed.setRangeValue(.{ .start = s.original, .end = s.original + s.original_len }, true);
        }
        self.source = try allocator.dupe(u8, tree.source);
        self.text = try allocator.dupe(u8, output);
        self.spans = try allocator.dupe(Span, spans);
        self.roles = try allocator.dupe(u8, roles);
        const blocks = try allocator.alloc(Interval, types.blocks.items.len);
        for (blocks, types.blocks.items) |*dest, b| dest.* = .{ .start = b.start, .end = b.end };
        self.blocks = blocks;
        self.misses = 0;
        self.valid = true;
    }

    pub fn replay(self: *Snapshot, bytes: []const u8, output: *std.ArrayList(u8), spans: *std.ArrayList(Span), roles: *std.ArrayList(u8), types: *sharing.Sharing, allocator: Allocator, comptime scalarType: fn ([]const u8) ?[]const u8) !bool {
        if (!self.valid) return false;
        var storage: [8]Replacement = undefined;
        const edits = changedValues(self.source, bytes, &storage) orelse return false;
        for (edits) |edit| {
            if (!self.editable.isSet(edit.start)) return false;
            for (edit.start..edit.end) |pos| if (self.observed.isSet(pos)) return false;
        }
        var patches: std.ArrayList(Replacement) = .empty;
        var total: usize = 0;
        for (self.events.items) |event| {
            for (edits) |edit| {
                if (edit.end <= event.source.start or edit.start >= event.source.end) continue;
                if (edit.start != event.source.start or edit.end != event.source.end) return false;
                const value = if (event.primitive) scalarType(edit.value) orelse return false else edit.value;
                const width = event.output.end - event.output.start;
                if (event.output.start < sharing.minimum_offset and width != value.len) return false;
                total += @max(width, value.len) - @min(width, value.len);
                if (total > max_width_change or patches.items.len >= 64) return false;
                try patches.append(types.allocator, .{ .start = event.output.start, .end = event.output.end, .value = value });
            }
        }
        for (self.near_limits.items) |block| {
            const start = translate(block.start, patches.items) orelse return false;
            const end = translate(block.end, patches.items) orelse return false;
            const old = block.end - block.start;
            const new = end - start;
            if (block.array_item) {
                if ((old >= array_item_width) != (new >= array_item_width)) return false;
            } else if ((old >= sharing.minimum_width and old <= sharing.maximum_width) != (new >= sharing.minimum_width and new <= sharing.maximum_width)) return false;
        }
        try output.ensureTotalCapacity(allocator, self.text.len + total);
        var cursor: usize = 0;
        for (patches.items) |patch| {
            if (patch.start < cursor or patch.end > self.text.len) return false;
            output.appendSliceAssumeCapacity(self.text[cursor..patch.start]);
            output.appendSliceAssumeCapacity(patch.value);
            cursor = patch.end;
        }
        output.appendSliceAssumeCapacity(self.text[cursor..]);
        try spans.ensureTotalCapacity(allocator, self.spans.len);
        for (self.spans) |span| {
            const start = translate(span.generated, patches.items) orelse return false;
            const end = translate(span.generated + span.generated_len, patches.items) orelse return false;
            const original = translate(span.original, edits) orelse return false;
            spans.appendAssumeCapacity(.{ .generated = @intCast(start), .generated_len = @intCast(end - start), .original = @intCast(original), .original_len = span.original_len });
        }
        try roles.appendSlice(allocator, self.roles);
        try types.blocks.ensureTotalCapacity(types.allocator, self.blocks.len);
        for (self.blocks) |block| {
            const start = translate(block.start, patches.items) orelse return false;
            const end = translate(block.end, patches.items) orelse return false;
            types.blocks.appendAssumeCapacity(.{ .start = @intCast(start), .end = @intCast(end) });
        }
        self.misses = 0;
        self.retry_after = 6;
        return true;
    }
};

test "bulk edits defer capture until consecutive versions support a small edit" {
    var snapshot = Snapshot.init(std.testing.allocator);
    defer snapshot.discard();
    const padding: [64]u8 = @splat(' ');
    var buffer: [512]u8 = undefined;
    for (0..30) |i| {
        var writer = std.Io.Writer.fixed(&buffer);
        try writer.print("#{s}\n", .{padding});
        for (0..16) |key| try writer.print("field{d}: value{d}\n", .{ key, i });
        try writer.print("#{s}", .{padding});
        snapshot.consider(writer.buffered());
        try std.testing.expect(!snapshot.recording);
    }
    const stable = buffer[0..snapshot.previous_len];
    stable[std.mem.find(u8, stable, "value29").?] = 'V';
    snapshot.consider(stable);
    try std.testing.expect(snapshot.recording);
}

test "captures that remain unused are retried less often" {
    var snapshot = Snapshot.init(std.testing.allocator);
    defer snapshot.discard();
    const source: [256]u8 = @splat('x');
    var attempts: usize = 0;
    var last: usize = 0;
    var delay: u8 = 0;
    for (0..200) |i| {
        snapshot.consider(&source);
        if (snapshot.recording) {
            if (attempts > 0) try std.testing.expect(i - last > delay);
            last = i;
            delay = snapshot.retry_after;
            attempts += 1;
            snapshot.recording = false;
        }
    }
    try std.testing.expectEqual(5, attempts);
}
