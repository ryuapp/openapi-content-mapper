const std = @import("std");
const scanner = @import("scanner");
pub const Span = extern struct { generated: u32, generated_len: u32, original: u32, original_len: u32 };
pub const Format = enum { typescript, rpc_utf8, rpc_utf16 };

pub const start = "\xfd";
pub const line = "\xfe";
pub const end = "\xff";
const word_width = @sizeOf(u64);
const spaces = 0x2020202020202020;

pub const Writer = struct {
    output: *std.ArrayList(u8),
    allocator: std.mem.Allocator,
    format: Format = .typescript,
    logical: usize = 0,
    depth: usize = 0,
    pending: enum { none, open, line } = .none,

    inline fn indent(destination: [*]u8, len: usize, wire: bool) void {
        const offset: usize = @intFromBool(wire);
        var i: usize = 0;
        while (i < len) : (i += word_width) {
            @as(*align(1) u64, @ptrCast(destination + offset + i)).* = spaces;
        }
        if (wire) {
            destination[0..2].* = .{ '\\', 'n' };
        } else destination[0] = '\n';
    }

    pub fn text(self: *Writer, bytes: []const u8) !void {
        const wire = self.format != .typescript;
        const prefix = if (self.pending == .none) 0 else 1 + self.depth * 2;
        try self.output.ensureUnusedCapacity(self.allocator, prefix + bytes.len * 6 + word_width + 1);
        if (prefix != 0) {
            indent(self.output.items.ptr + self.output.items.len, prefix, wire);
            self.output.items.len += prefix + @intFromBool(wire);
            self.pending = .none;
        }
        if (wire) {
            self.output.items.len += scanner.writeEscapedJson(bytes, self.output.unusedCapacitySlice());
            self.logical += prefix + bytes.len;
        } else self.output.appendSliceAssumeCapacity(bytes);
    }

    pub fn copy(self: *Writer, source: []const u8, start_offset: usize, source_spans: []const Span, spans: *std.ArrayList(Span)) !usize {
        if (self.format == .typescript) return self.copyRuns(false, source, start_offset, source_spans, spans);
        return self.copyRuns(true, source, start_offset, source_spans, spans);
    }

    fn copyRuns(self: *Writer, comptime wire: bool, source: []const u8, start_offset: usize, source_spans: []const Span, spans: *std.ArrayList(Span)) !usize {
        var span_index: usize = 0;
        var from = start_offset;
        var written = self.output.items.len;
        var logical = if (wire) self.logical else written;
        var capacity = self.output.capacity;
        var destination = self.output.items.ptr;
        var depth = self.depth;
        var pending = self.pending;
        while (from < source.len) {
            if (source[from] < start[0]) {
                var next = if (wire) from else scanner.byteAtLeast(source, from + 1, start[0]);
                const prefix = if (pending == .none) 0 else 1 + depth * 2;
                const need = prefix + if (wire) @as(usize, 24) else next - from + word_width;
                if (capacity - written < need) {
                    self.output.items.len = written;
                    try self.output.ensureUnusedCapacity(self.allocator, need);
                    capacity = self.output.capacity;
                    destination = self.output.items.ptr;
                }
                if (prefix != 0) {
                    indent(destination + written, prefix, wire);
                    written += prefix + @intFromBool(wire);
                    logical += prefix;
                    pending = .none;
                }
                var unicode = false;
                if (wire) {
                    while (next < source.len) {
                        if (capacity - written < 24) {
                            self.output.items.len = written;
                            try self.output.ensureUnusedCapacity(self.allocator, 24);
                            capacity = self.output.capacity;
                            destination = self.output.items.ptr;
                        }
                        if (source.len - next >= 16) {
                            const V = @Vector(16, u8);
                            const bytes = @as(*align(1) const V, @ptrCast(source.ptr + next)).*;
                            const mask: u16 = @bitCast((bytes < @as(V, @splat(32))) | (bytes == @as(V, @splat('"'))) | (bytes == @as(V, @splat('\\'))) | (bytes >= @as(V, @splat(128))));
                            @as(*align(1) V, @ptrCast(destination + written)).* = bytes;
                            const run = @ctz(mask);
                            written += run;
                            next += run;
                            if (mask == 0) continue;
                        }
                        const byte = source[next];
                        if (byte >= start[0]) break;
                        if (byte < 32 or byte >= 128) {
                            const tail = scanner.byteAtLeast(source, next + 1, start[0]);
                            self.output.items.len = written;
                            try @import("rpc_wire.zig").escapeText(self.output, self.allocator, source[next..tail]);
                            written = self.output.items.len;
                            capacity = self.output.capacity;
                            destination = self.output.items.ptr;
                            unicode = self.format == .rpc_utf16;
                            next = tail;
                            break;
                        }
                        if (byte == '"' or byte == '\\') {
                            destination[written] = '\\';
                            written += 1;
                        }
                        destination[written] = byte;
                        written += 1;
                        next += 1;
                    }
                } else {
                    @memcpy(destination[written..][0 .. next - from], source[from..next]);
                    written += next - from;
                }
                var measured = from;
                var extra: usize = 0;
                while (span_index < source_spans.len and source_spans[span_index].generated < next) : (span_index += 1) {
                    var span = source_spans[span_index];
                    const offset = span.generated;
                    if (unicode) {
                        extra += scanner.utf16Difference(source[measured..offset]);
                        measured = offset + span.generated_len;
                        const diff = scanner.utf16Difference(source[offset..measured]);
                        span.generated_len -= diff;
                        span.generated = @intCast(logical + offset - from - extra);
                        extra += diff;
                    } else span.generated = @intCast(logical + offset - from);
                    spans.appendAssumeCapacity(span);
                }
                if (unicode) extra += scanner.utf16Difference(source[measured..next]);
                logical += next - from - extra;
                if (next == source.len) break;
                from = next;
            }
            switch (source[from]) {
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
            from += 1;
        }
        self.output.items.len = written;
        if (wire) self.logical = logical;
        self.depth = depth;
        self.pending = pending;
        return span_index;
    }
};
