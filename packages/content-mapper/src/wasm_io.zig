const std = @import("std");
const scanner = @import("scanner");
const rpc_wire = @import("rpc_wire.zig");
const Utf16Index = @import("utf16_positions.zig").Index;
const Span = @import("type_sharing.zig").Span;
const A = std.heap.wasm_allocator;

pub var buffers: Buffers = .{};

const Buffers = struct {
    input: []u8 = &.{},
    utf16_input: []u8 = &.{},
    output: std.ArrayList(u8) = .empty,
    shared_output: std.ArrayList(u8) = .empty,
    last_error_offset: usize = 0,
    last_error_name: []const u8 = "",
    spans: std.ArrayList(Span) = .empty,
    span_roles: std.ArrayList(u8) = .empty,
    input_length: usize = 0,
    rpc_length: usize = 0,
    generated_positions: Utf16Index = .{},
    original_positions: Utf16Index = .{},
    spans_are_utf16: bool = false,

    pub fn begin(self: *Buffers, len: usize) void {
        self.input_length = len;
        self.rpc_length = 0;
        self.last_error_offset = 0;
        self.last_error_name = "";
        self.clearOutput();
    }

    pub fn clearOutput(self: *Buffers) void {
        self.output.clearRetainingCapacity();
        self.spans.clearRetainingCapacity();
        self.span_roles.clearRetainingCapacity();
        self.spans_are_utf16 = false;
    }
};

// The host can fall back to UTF-8 spans if either index fails.
export fn spans_utf16() u32 {
    if (buffers.spans_are_utf16 or buffers.spans.items.len == 0) return 0;
    if (!(buffers.generated_positions.build(A, buffers.output.items) catch return 1)) return 1;
    convertOffsets(true) catch return 1;
    buffers.spans_are_utf16 = true;
    return 0;
}

pub fn convertOffsets(comptime generated: bool) !void {
    if (buffers.spans.items.len == 0) return;
    if (!try buffers.original_positions.build(A, buffers.input[0..buffers.input_length])) return error.Invalid;
    if ((generated and buffers.generated_positions.dense()) or buffers.original_positions.dense()) {
        convertSpansUtf16(generated, true);
    } else {
        convertSpansUtf16(generated, false);
    }
}

fn convertSpansUtf16(comptime generated: bool, comptime check_blocks: bool) void {
    const generated_non_ascii = generated and !buffers.generated_positions.empty();
    const original_non_ascii = !buffers.original_positions.empty();
    var generated_hint: usize = 0;
    var original_hint: usize = 0;
    if (generated_non_ascii or original_non_ascii) for (buffers.spans.items) |*span| {
        if (generated_non_ascii) {
            const start = buffers.generated_positions.position(span.generated, &generated_hint, check_blocks);
            span.generated_len = buffers.generated_positions.position(span.generated + span.generated_len, &generated_hint, check_blocks) - start;
            span.generated = start;
        }
        if (original_non_ascii) {
            const start = buffers.original_positions.position(span.original, &original_hint, check_blocks);
            span.original_len = buffers.original_positions.position(span.original + span.original_len, &original_hint, check_blocks) - start;
            span.original = start;
        }
    };
}

export fn input_ptr(len: usize) usize {
    return input_reserve(len, 0);
}

export fn decode_rpc_input(len: usize) usize {
    if (len > buffers.input.len) return 0;
    return scanner.unescapeRpcInput(buffers.input[0..len]) orelse 0;
}

export fn input_reserve(len: usize, used: usize) usize {
    if (used > buffers.input.len or used > len) return 0;
    if (len > buffers.input.len) {
        if (used != 0) {
            if (A.remap(buffers.input, len)) |resized| {
                buffers.input = resized;
                return @intFromPtr(buffers.input.ptr);
            }
        }
        const new_input = A.alloc(u8, len) catch return 0;
        @memcpy(new_input[0..used], buffers.input[0..used]);
        if (buffers.input.len > 0) A.free(buffers.input);
        buffers.input = new_input;
    }
    return if (buffers.input.len == 0) 0 else @intFromPtr(buffers.input.ptr);
}

export fn input_utf16_ptr(units: usize) usize {
    const capacity = std.math.mul(usize, units, 3) catch return 0;
    if (capacity > buffers.utf16_input.len) {
        const replacement = A.alloc(u8, capacity) catch return 0;
        if (buffers.utf16_input.len > 0) A.free(buffers.utf16_input);
        buffers.utf16_input = replacement;
    }
    return if (buffers.utf16_input.len == 0) 0 else @intFromPtr(buffers.utf16_input.ptr) + units;
}

export fn encode_utf16(units: usize, offset: usize) usize {
    if (units > buffers.utf16_input.len / 3 or offset > buffers.input.len) return 0;
    const scratch = buffers.utf16_input[0 .. units * 3];
    const source = scratch[units..];
    const destination = buffers.input[offset..];
    if (destination.len >= scratch.len) return scanner.utf16ToUtf8(source, destination);
    const length = scanner.utf16ToUtf8(source, scratch);
    if (length > destination.len) return 0;
    @memcpy(destination[0..length], scratch[0..length]);
    return length;
}

export fn output_ptr() [*]const u8 {
    return buffers.output.items.ptr;
}

export fn output_len() usize {
    return buffers.output.items.len;
}

export fn rpc_result(utf16: bool) usize {
    if (utf16 and spans_utf16() != 0) return 0;
    rpc_wire.encode(&buffers.shared_output, A, buffers.output.items, buffers.spans.items, buffers.span_roles.items) catch return 0;
    return buffers.shared_output.items.len;
}

export fn rpc_result_ptr() [*]const u8 {
    return if (buffers.rpc_length != 0) buffers.input.ptr else buffers.shared_output.items.ptr;
}

export fn error_offset() usize {
    return buffers.last_error_offset;
}

export fn error_name_ptr() [*]const u8 {
    return buffers.last_error_name.ptr;
}

export fn error_name_len() usize {
    return buffers.last_error_name.len;
}

export fn spans_ptr() [*]const Span {
    return buffers.spans.items.ptr;
}

export fn spans_len() usize {
    return buffers.spans.items.len;
}

export fn span_roles_ptr() [*]const u8 {
    return buffers.span_roles.items.ptr;
}
