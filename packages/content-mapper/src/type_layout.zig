const std = @import("std");
const scanner = @import("scanner");
pub const Span = extern struct { generated: u32, generated_len: u32, original: u32, original_len: u32 };

pub const start = "\xfd";
pub const line = "\xfe";
pub const end = "\xff";
const word_width = @sizeOf(u64);
const spaces = 0x2020202020202020;

pub const Writer = struct {
    output: *std.ArrayList(u8),
    allocator: std.mem.Allocator,
    depth: usize = 0,
    pending: enum { none, open, line } = .none,

    fn indent(destination: [*]u8, len: usize) void {
        var i: usize = 0;
        while (i < len) : (i += word_width) {
            @as(*align(1) u64, @ptrCast(destination + i)).* = spaces;
        }
        destination[0] = '\n';
    }

    fn beginText(self: *Writer, len: usize) !usize {
        const prefix = if (self.pending == .none) 0 else 1 + self.depth * 2;
        try self.output.ensureUnusedCapacity(self.allocator, prefix + len + word_width);
        if (prefix != 0) {
            indent(self.output.items.ptr + self.output.items.len, prefix);
            self.output.items.len += prefix;
        }
        self.pending = .none;
        return self.output.items.len;
    }

    pub fn text(self: *Writer, bytes: []const u8) !void {
        _ = try self.beginText(bytes.len);
        self.output.appendSliceAssumeCapacity(bytes);
    }

    pub fn copy(self: *Writer, source: []const u8, start_offset: usize, source_spans: []const Span, spans: *std.ArrayList(Span)) !usize {
        var span_index: usize = 0;
        var from = start_offset;
        var generated = self.output.items.len;
        var capacity = self.output.capacity;
        var destination = self.output.items.ptr;
        var depth = self.depth;
        var pending = self.pending;
        while (from < source.len) {
            const next = if (source[from] >= start[0]) from else scanner.byteAtLeast(source, from + 1, start[0]);
            if (next > from) {
                const len = next - from;
                const prefix = if (pending == .none) 0 else 1 + depth * 2;
                if (generated + prefix + len + word_width > capacity) {
                    self.output.items.len = generated;
                    try self.output.ensureUnusedCapacity(self.allocator, prefix + len + word_width);
                    capacity = self.output.capacity;
                    destination = self.output.items.ptr;
                }
                if (prefix != 0) {
                    indent(destination + generated, prefix);
                    generated += prefix;
                    pending = .none;
                }
                @memcpy(destination[generated..][0..len], source[from..next]);
                while (span_index < source_spans.len and source_spans[span_index].generated < next) : (span_index += 1) {
                    var span = source_spans[span_index];
                    span.generated = @intCast(generated + span.generated - from);
                    spans.appendAssumeCapacity(span);
                }
                generated += len;
            }
            if (next == source.len) break;
            switch (source[next]) {
                start[0] => {
                    depth += 1;
                    pending = .open;
                },
                line[0] => pending = .line,
                end[0] => {
                    depth -= 1;
                    pending = if (pending == .open) .none else .line;
                },
                else => unreachable,
            }
            from = next + 1;
        }
        self.output.items.len = generated;
        self.depth = depth;
        self.pending = pending;
        return span_index;
    }
};
