const std = @import("std");
const byte_string = @import("../equal.zig");
const projection = @import("../projection.zig");
const syntax = @import("../document.zig");
const scanner = @import("scanner");
const type_sharing = @import("../type_sharing.zig");
const type_layout = @import("../type_layout.zig");
const findAny = @import("../search.zig").findAny;
const io = &@import("../wasm_io.zig").buffers;
const ctx = @import("context.zig");

const NodeId = syntax.NodeId;

const gen = &ctx.gen;
const tree = &ctx.tree;

pub const open_type = "{" ++ type_layout.start;
pub const close_type = type_layout.end ++ "}";
pub const end_member = ";" ++ type_layout.line;
pub const open_group = "(" ++ type_layout.start;
pub const close_group = type_layout.end ++ ")";
pub const next_variant = type_layout.line ++ "| ";
pub const multiline_variant_count = 8;
pub const multiline_composition_count = 4;

pub inline fn write(s: []const u8) !void {
    if (ctx.render_mode == .check) return;
    if (s.len > io.output.capacity - io.output.items.len) try growOutput(s.len);
    io.output.appendSliceAssumeCapacity(s);
}

noinline fn growOutput(unused: usize) !void {
    try io.output.ensureUnusedCapacity(ctx.allocator, unused);
}

pub inline fn endType(comptime suffix: []const u8) !void {
    if (ctx.render_mode == .check) return;
    const last = &io.output.items[io.output.items.len - 1];
    if (last.* == type_layout.line[0]) {
        last.* = type_layout.end[0];
        return write("}" ++ suffix);
    }
    try write(close_type ++ suffix);
}

pub fn recordReferenceToken(ref: []const u8, name: []const u8) !void {
    // Undecoded pointer tokens already borrow their exact source range. Only
    // allocated, decoded names need an explicit origin and another token scan.
    if (tree.sourceOrigin(name) != null) return;
    const origin = tree.origin(ref) orelse return;
    if (origin.len != ref.len or !byte_string.bytesEqual(io.input[origin.start..][0..origin.len], ref)) return;
    var last_separator_end: ?usize = null;
    var i: usize = 0;
    while (i < ref.len) {
        i = findAny(ref, i, "/%");
        if (i == ref.len) break;
        if (ref[i] == '/') {
            last_separator_end = i + 1;
            i += 1;
        } else if (ref[i] == '%' and i + 2 < ref.len) {
            if (ref[i + 1] == '2' and std.ascii.toLower(ref[i + 2]) == 'f') last_separator_end = i + 3;
            i += 3;
        } else i += 1;
    }
    const token_start = last_separator_end orelse return;
    const start = origin.start + token_start;
    const len = ref.len - token_start;
    if (name.len > 0 and len > 0) try tree.origins.put(@intFromPtr(name.ptr), .{ .start = start, .len = len });
}

inline fn findQuoteEscape(s: []const u8, start: usize) usize {
    if (s.len - start >= 8) return scanner.stringEscape(s, start);
    for (s[start..], start..) |byte, i| {
        if (byte < 0x20 or byte == '"' or byte == '\\') return i;
    }
    return s.len;
}

fn writeEscapedQuote(s: []const u8, first: usize) !void {
    try write("\"");
    var start: usize = 0;
    var i = first;
    while (i < s.len) : (i = findQuoteEscape(s, start)) {
        var unicode_escape: [6]u8 = undefined;
        const escaped: []const u8 = switch (s[i]) {
            '"' => "\\\"",
            '\\' => "\\\\",
            '\n' => "\\n",
            '\r' => "\\r",
            '\t' => "\\t",
            else => |c| blk: {
                const digits = "0123456789abcdef";
                unicode_escape = .{ '\\', 'u', '0', '0', digits[c >> 4], digits[c & 15] };
                break :blk &unicode_escape;
            },
        };
        try write(s[start..i]);
        try write(escaped);
        start = i + 1;
    }
    try write(s[start..]);
    try write("\"");
}

pub fn projectionKey(index: u32) !void {
    var buf: [10]u8 = undefined;
    try write("\"" ++ projection.prefix);
    try write(std.fmt.bufPrint(&buf, "{d}", .{index}) catch unreachable);
    try write("\"");
}

pub fn quoted(s: []const u8) !void {
    if (ctx.render_mode == .check) return;
    const generated_start = io.output.items.len;
    const first = findQuoteEscape(s, 0);
    if (first == s.len) {
        const width = s.len + 2;
        if (width > io.output.capacity - generated_start) try growOutput(width);
        const dest = io.output.addManyAsSliceAssumeCapacity(width);
        dest[0] = '"';
        @memcpy(dest[1..][0..s.len], s);
        dest[s.len + 1] = '"';
    } else {
        try writeEscapedQuote(s, first);
    }
    const origin = if (s.len == 0) null else tree.origin(s);
    if (origin) |span| {
        if (span.len > 0) {
            try io.spans.append(ctx.allocator, .{ .generated = @intCast(generated_start), .generated_len = @intCast(io.output.items.len - generated_start), .original = @intCast(span.start), .original_len = @intCast(span.len) });
            if (ctx.render_mode.navigable()) try io.span_roles.append(ctx.allocator, 0);
        }
    }
}

pub fn identifierName(s: []const u8) bool {
    if (s.len == 0) return false;
    if (!std.ascii.isAlphabetic(s[0]) and s[0] != '_' and s[0] != '$') return false;
    for (s[1..]) |c| {
        if (!std.ascii.isAlphanumeric(c) and c != '_' and c != '$') return false;
    }
    return true;
}

pub fn propertyName(s: []const u8) !void {
    try memberName(s, true);
}

pub fn memberName(s: []const u8, comptime navigable: bool) !void {
    if (ctx.render_mode == .check) return;
    if ((gen.inline_common_types or (ctx.render_mode.navigable() and navigable)) and identifierName(s)) {
        const origin = tree.origin(s);
        const exact = if (origin) |loc| loc.len == s.len and byte_string.bytesEqual(io.input[loc.start..][0..loc.len], s) else false;
        if (gen.inline_common_types or exact) {
            const start = io.output.items.len;
            try write(s);
            if (origin) |loc| if (loc.len != 0) {
                try io.spans.append(ctx.allocator, .{ .generated = @intCast(start), .generated_len = @intCast(s.len), .original = @intCast(loc.start), .original_len = @intCast(loc.len) });
                if (ctx.render_mode.navigable()) try io.span_roles.append(ctx.allocator, @intFromBool(navigable and exact));
            };
            return;
        }
    }
    try quoted(s);
}

pub fn referenceName(s: []const u8) !void {
    const count = io.spans.items.len;
    try quoted(s);
    if (ctx.render_mode.navigable() and identifierName(s) and io.spans.items.len > count) {
        const span = io.spans.items[io.spans.items.len - 1];
        if (span.generated_len == span.original_len + 2 and byte_string.bytesEqual(io.output.items[span.generated + 1 ..][0..span.original_len], io.input[span.original..][0..span.original_len])) {
            io.span_roles.items[io.span_roles.items.len - 1] = 2;
        }
    }
}

pub fn emittedString(v: ?NodeId) ?[]const u8 {
    const id = v orelse return null;
    if (tree.kind(id) != .string) return null;
    const value = tree.outputString(id);
    if (ctx.snapshot.recording and tree.sourceOrigin(value) == null) return tree.string(id);
    return value;
}

pub fn docComment(v: NodeId) !void {
    if (tree.kind(v) != .object) return;
    const object = tree.object(v);
    var summary: ?[]const u8 = null;
    var description: ?[]const u8 = null;
    var deprecated: NodeId = .false_value;
    if (object.count() <= 16) {
        for (object.keywords(), 0..) |keyword, i| switch (keyword) {
            .summary => summary = emittedString(object.values()[i]),
            .description => description = emittedString(object.values()[i]),
            .deprecated => deprecated = object.values()[i],
            else => {},
        };
    } else {
        summary = emittedString(object.getKnown("summary"));
        description = emittedString(object.getKnown("description"));
        deprecated = object.getKnown("deprecated") orelse .false_value;
    }
    if (deprecated != .false_value and deprecated != .true_value) return error.Invalid;
    if (ctx.render_mode == .check or (summary == null and description == null and deprecated == .false_value)) return;
    try write("/**" ++ type_layout.line);
    for ([_]?[]const u8{ summary, description }) |part| {
        const text = part orelse continue;
        try write(" * ");
        const position = io.output.items.len;
        var i: usize = 0;
        var start: usize = 0;
        while (i < text.len) : (i += 1) {
            if (text.len - i >= 8) {
                i = scanner.findAny(text, i, "*\n\r");
                if (i == text.len) break;
            }
            if (text[i] == '*' and i + 1 < text.len and text[i + 1] == '/') {
                try write(text[start..i]);
                try write("* /");
                i += 1;
                start = i + 1;
            } else if (text[i] == '\n') {
                try write(text[start..i]);
                try write(type_layout.line ++ " * ");
                start = i + 1;
            } else if (text[i] == '\r') {
                try write(text[start..i]);
                start = i + 1;
            }
        }
        try write(text[start..]);
        if (ctx.snapshot.recording) if (tree.sourceOrigin(text)) |loc| ctx.snapshot.note(loc, position, io.output.items.len - position, false);
        try write(type_layout.line);
    }
    if (deprecated == .true_value) try write(" * @deprecated" ++ type_layout.line);
    try write(" */" ++ type_layout.line);
}

pub fn sharingMark() ?type_sharing.Mark {
    // Small documents do not repay the setup cost. Module generation can roll
    // back speculative declarations, so keep those independent module types inline.
    return if (ctx.render_mode != .check and !gen.inline_common_types and ctx.render_mode != .modules and io.output.items.len >= type_sharing.minimum_offset) gen.shared_types.begin(io.output.items.len) else null;
}

pub fn finishSharing(mark: ?type_sharing.Mark) !void {
    if (mark) |value| {
        if (ctx.snapshot.recording) ctx.snapshot.noteBlock(value.output, io.output.items);
        try gen.shared_types.finish(value, io.output.items);
    }
}
