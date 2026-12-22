//! Keys borrow the completed output buffer to avoid per-type text copies.
const std = @import("std");
const byte_string = @import("equal.zig");
const layout = @import("type_layout.zig");
const rpc = @import("rpc_wire.zig");
const Allocator = std.mem.Allocator;
const none = std.math.maxInt(u32);

pub const Span = layout.Span;
pub const minimum_offset = 8 * 1024;
pub const minimum_width = 32;
pub const maximum_width = 8192;
pub const Mark = struct { output: usize, index: usize };
const Block = struct { start: u32, end: u32, group: u32 = none, next: u32 = 0, fingerprint: u32 = 0 };
const Group = struct { first: u32, repeated: bool = false, alias: u32 = none };

pub const Sharing = struct {
    allocator: Allocator,
    blocks: std.ArrayList(Block) = .empty,

    pub fn init(allocator: Allocator) Sharing {
        return .{ .allocator = allocator };
    }

    pub fn begin(self: *const Sharing, start: usize) Mark {
        return .{ .output = start, .index = self.blocks.items.len };
    }

    pub fn finish(self: *Sharing, mark: Mark, output: []const u8) !void {
        const body = output[mark.output..];
        if (body.len < minimum_width or body.len > maximum_width or body[0] != '{' or body[body.len - 1] != '}') return;
        const block = Block{ .start = @intCast(mark.output), .end = @intCast(output.len) };
        if (mark.index == self.blocks.items.len) return self.blocks.append(self.allocator, block);
        const first = self.blocks.items[mark.index];
        if (first.start == block.start and first.end == block.end) return;
        try self.blocks.insert(self.allocator, mark.index, block);
    }

    pub fn emit(self: *Sharing, format: layout.Format, output: *std.ArrayList(u8), spans: *std.ArrayList(Span), roles: *std.ArrayList(u8), scratch: *std.ArrayList(u8), allocator: Allocator) !void {
        const source = output.items;
        var keys = std.HashMap(u32, u32, Context, 80).initContext(self.allocator, .{ .source = source, .blocks = self.blocks.items });
        var groups: std.ArrayList(Group) = .empty;
        var index = self.blocks.items.len;
        while (index != 0) {
            index -= 1;
            const block = &self.blocks.items[index];
            var hash = std.hash.XxHash32.init(0);
            var position = block.start;
            var child = index + 1;
            while (child < self.blocks.items.len and self.blocks.items[child].start < block.end) {
                const nested = self.blocks.items[child];
                hash.update(source[position..nested.start]);
                hash.update(std.mem.asBytes(&nested.group));
                position = nested.end;
                child = nested.next;
            }
            hash.update(source[position..block.end]);
            block.next = @intCast(child);
            block.fingerprint = hash.final();
            const entry = try keys.getOrPut(@intCast(index));
            if (!entry.found_existing) {
                entry.value_ptr.* = @intCast(groups.items.len);
                try groups.append(self.allocator, .{ .first = @intCast(index) });
            } else {
                groups.items[entry.value_ptr.*].repeated = true;
                groups.items[entry.value_ptr.*].first = @intCast(index);
            }
            block.group = entry.value_ptr.*;
        }
        var count: u32 = 0;
        for (groups.items) |*group| if (group.repeated) {
            group.alias = count;
            count += 1;
        };
        scratch.clearRetainingCapacity();
        if (format != .typescript) try rpc.begin(scratch, allocator, source.len, spans.items.len);
        var builder = Builder{
            .source = source,
            .source_spans = spans.items,
            .source_roles = roles.items,
            .writer = .{ .output = scratch, .allocator = allocator, .format = format },
            .blocks = if (count == 0) &.{} else self.blocks.items,
            .groups = groups.items,
        };
        try builder.spans.ensureTotalCapacity(self.allocator, spans.items.len);
        try builder.roles.ensureTotalCapacity(self.allocator, roles.items.len);
        try builder.render(0, source.len, 0);
        for (groups.items) |group| {
            if (group.alias == none) continue;
            try builder.writer.text("type ");
            try builder.name(group.alias);
            try builder.writer.text(" = ");
            const block = self.blocks.items[group.first];
            try builder.render(block.start, block.end, group.first + 1);
            try builder.writer.text(";\n");
        }
        std.debug.assert(builder.writer.depth == 0);
        if (format != .typescript) return rpc.finish(scratch, allocator, builder.spans.items, builder.roles.items);
        // Rendering copies each retained token at most once. Existing capacities
        // therefore cover the final mappings without another allocation.
        spans.clearRetainingCapacity();
        spans.appendSliceAssumeCapacity(builder.spans.items);
        roles.clearRetainingCapacity();
        roles.appendSliceAssumeCapacity(builder.roles.items);
        std.mem.swap(std.ArrayList(u8), output, scratch);
    }
};

// Equality is exact: a hash collision still compares every immediate text
// segment and the already-verified identities of its nested object types.
// This avoids re-reading long child types at every level of their parents.
const Context = struct {
    source: []const u8,
    blocks: []const Block,

    pub fn hash(self: @This(), key: u32) u64 {
        const value = self.blocks[key].fingerprint;
        return (@as(u64, value) << 32) | value;
    }

    pub fn eql(self: @This(), a: u32, b: u32) bool {
        const left = self.blocks[a];
        const right = self.blocks[b];
        var l = a + 1;
        var r = b + 1;
        var left_start = left.start;
        var right_start = right.start;
        while (l < left.next and r < right.next) {
            const lc = self.blocks[l];
            const rc = self.blocks[r];
            if (lc.group != rc.group or !byte_string.bytesEqual(self.source[left_start..lc.start], self.source[right_start..rc.start])) return false;
            left_start = lc.end;
            right_start = rc.end;
            l = lc.next;
            r = rc.next;
        }
        return l == left.next and r == right.next and byte_string.bytesEqual(self.source[left_start..left.end], self.source[right_start..right.end]);
    }
};

const Builder = struct {
    source: []const u8,
    source_spans: []const Span,
    source_roles: []const u8,
    writer: layout.Writer,
    blocks: []const Block,
    groups: []const Group,
    spans: std.ArrayList(Span) = .empty,
    roles: std.ArrayList(u8) = .empty,
    span_index: usize = 0,

    fn name(self: *Builder, index: u32) !void {
        var buffer: [32]u8 = undefined;
        try self.writer.text(try std.mem.print(&buffer, "__Type{d}", .{index}));
    }

    fn seekSpan(self: *Builder, start: usize) void {
        var low = self.span_index;
        var high = self.source_spans.len;
        while (low < high) {
            const middle = low + (high - low) / 2;
            if (self.source_spans[middle].generated < start) low = middle + 1 else high = middle;
        }
        self.span_index = low;
    }

    fn copy(self: *Builder, start: usize, end: usize) !void {
        if (start == end) return;
        if (self.span_index + 8 < self.source_spans.len and self.source_spans[self.span_index + 8].generated < start) {
            self.seekSpan(start);
        } else {
            while (self.span_index < self.source_spans.len and self.source_spans[self.span_index].generated < start) self.span_index += 1;
        }
        const first = self.span_index;
        const count = try self.writer.copy(self.source[0..end], start, self.source_spans[first..], &self.spans);
        self.span_index += count;
        if (self.source_roles.len != 0) self.roles.appendSliceAssumeCapacity(self.source_roles[first..self.span_index]);
    }

    fn render(self: *Builder, start: usize, end: usize, first: usize) !void {
        self.span_index = 0;
        if (start != 0) self.seekSpan(start);
        var position = start;
        var index = first;
        while (index < self.blocks.len) : (index += 1) {
            const block = self.blocks[index];
            if (block.start >= end) break;
            if (block.start < position) continue;
            const group = self.groups[block.group];
            if (group.alias == none) continue;
            try self.copy(position, block.start);
            try self.name(group.alias);
            position = block.end;
        }
        try self.copy(position, end);
    }
};

fn exerciseSharing(allocator: Allocator) !void {
    var arena = std.heap.ArenaAllocator.init(allocator);
    defer arena.deinit();
    const a = arena.allocator();
    var sharing = Sharing.init(a);
    var output: std.ArrayList(u8) = .empty;
    var scratch: std.ArrayList(u8) = .empty;
    var spans: std.ArrayList(Span) = .empty;
    var roles: std.ArrayList(u8) = .empty;
    const body = "{ readonly value: string; optional?: number; }";
    for (0..2) |index| {
        try output.appendSlice(a, if (index == 0) "first: " else "; second: ");
        const mark = sharing.begin(output.items.len);
        try output.appendSlice(a, body);
        try spans.append(a, .{ .generated = @intCast(mark.output + 11), .generated_len = 5, .original = @intCast(100 + index * 100), .original_len = 5 });
        try roles.append(a, @intCast(index + 1));
        try sharing.finish(mark, output.items);
        try output.ensureTotalCapacity(a, 4096);
    }
    try output.appendSlice(a, ";\n");
    try sharing.emit(.typescript, &output, &spans, &roles, &scratch, a);
    try std.testing.expect(byte_string.startsWith(output.items, "first: __Type0; second: __Type0;\n"));
    try std.testing.expect(byte_string.endsWith(output.items, "type __Type0 = " ++ body ++ ";\n"));
    try std.testing.expectEqual(@as(usize, 1), spans.items.len);
    const span = spans.items[0];
    try std.testing.expectEqualStrings("value", output.items[span.generated..][0..span.generated_len]);
    try std.testing.expectEqual(@as(u32, 100), span.original);
    try std.testing.expectEqualSlices(u8, &.{1}, roles.items);
}

test "type sharing borrows completed text and retains ordered source mappings" {
    try exerciseSharing(std.testing.allocator);
}

test "type sharing handles every allocation failure" {
    try std.testing.checkAllAllocationFailures(std.testing.allocator, exerciseSharing, .{});
}

test "a single range reported twice is not a repeated type" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const a = arena.allocator();
    var sharing = Sharing.init(a);
    var output: std.ArrayList(u8) = .empty;
    var scratch: std.ArrayList(u8) = .empty;
    var spans: std.ArrayList(Span) = .empty;
    var roles: std.ArrayList(u8) = .empty;
    const body = "{ value: string; optional?: number; }";
    const outer = sharing.begin(0);
    const inner = sharing.begin(0);
    try output.appendSlice(a, body);
    try sharing.finish(inner, output.items);
    try sharing.finish(outer, output.items);
    try sharing.emit(.typescript, &output, &spans, &roles, &scratch, a);
    try std.testing.expectEqualStrings(body, output.items);
}

test "nested repeated types use verified child identities without alias cycles" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const a = arena.allocator();
    var sharing = Sharing.init(a);
    var output: std.ArrayList(u8) = .empty;
    var scratch: std.ArrayList(u8) = .empty;
    var spans: std.ArrayList(Span) = .empty;
    var roles: std.ArrayList(u8) = .empty;
    for (0..2) |index| {
        try output.appendSlice(a, if (index == 0) "first: " else "; second: ");
        const outer = sharing.begin(output.items.len);
        try output.appendSlice(a, "{ ");
        for ([_][]const u8{ "left: ", "; right: " }) |label| {
            try output.appendSlice(a, label);
            const inner = sharing.begin(output.items.len);
            try output.appendSlice(a, "{ value: string; optional?: number; }");
            try sharing.finish(inner, output.items);
        }
        try output.appendSlice(a, "; }");
        try sharing.finish(outer, output.items);
    }
    try output.appendSlice(a, ";\n");
    try sharing.emit(.typescript, &output, &spans, &roles, &scratch, a);
    try std.testing.expectEqualStrings("first: __Type1; second: __Type1;\ntype __Type0 = { value: string; optional?: number; };\ntype __Type1 = { left: __Type0; right: __Type0; };\n", output.items);
}

test "hash collisions do not merge distinct object types" {
    const first = "{ value: string; optional?: number; }";
    const second = "{ value: number; optional?: number; }";
    const blocks = [_]Block{
        .{ .start = 0, .end = first.len, .next = 1, .fingerprint = 7 },
        .{ .start = first.len, .end = first.len + second.len, .next = 2, .fingerprint = 7 },
    };
    const context = Context{ .source = first ++ second, .blocks = &blocks };
    try std.testing.expectEqual(context.hash(0), context.hash(1));
    try std.testing.expect(!context.eql(0, 1));
    try std.testing.expect(context.eql(0, 0));
}

test "unique, short and non-object expressions stay unchanged" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const a = arena.allocator();
    var sharing = Sharing.init(a);
    var output: std.ArrayList(u8) = .empty;
    var scratch: std.ArrayList(u8) = .empty;
    var spans: std.ArrayList(Span) = .empty;
    var roles: std.ArrayList(u8) = .empty;
    for ([_][]const u8{
        "{ value: string; optional?: number; }",
        "{ value?: string; optional?: number; }",
        "{ readonly value: string; optional?: number; }",
        "{ value: number; optional?: number; }",
        "Array<{ value: string; optional?: number; }>",
        "{ x: string; }",
    }) |body| {
        const mark = sharing.begin(output.items.len);
        try output.appendSlice(a, body);
        try sharing.finish(mark, output.items);
    }
    const expected = try a.dupe(u8, output.items);
    try sharing.emit(.typescript, &output, &spans, &roles, &scratch, a);
    try std.testing.expectEqualStrings(expected, output.items);
}
