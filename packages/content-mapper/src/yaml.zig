const std = @import("std");
const byte_string = @import("equal.zig");
const syntax = @import("document.zig");
const NodeId = syntax.NodeId;
const yaml_number = @import("yaml_number.zig");
const hashes = @import("hash.zig");
const ObjectBuilder = std.array_hash_map.Custom([]const u8, NodeId, hashes.ArrayStringContext, false);
const IndexedObjectBuilder = hashes.ArrayStringMap(NodeId);
// Stack storage avoids heap allocation and hashing for most schema mappings.
const MappingBuilder = struct {
    const inline_capacity = 8;
    names: [inline_capacity][]const u8 = undefined,
    children: [inline_capacity]NodeId = undefined,
    keywords: [inline_capacity]syntax.Keyword = undefined,
    // Wasm32's default bit set uses multiple 32-bit words. A single integer
    // keeps membership tests in registers even when there are >32 keywords.
    known: std.bit_set.Integer(@typeInfo(syntax.Keyword).@"enum".field_names.len) = .empty,
    len: usize = 0,
    overflow: IndexedObjectBuilder = undefined,

    const Slot = struct { found_existing: bool, value_ptr: *NodeId };
    fn getOrPut(self: *MappingBuilder, allocator: Allocator, name: []const u8) !Slot {
        if (self.len <= self.names.len) {
            const tag = syntax.keyword(name);
            if (self.known.isSet(@backingInt(tag))) {
                for (self.names[0..self.len], self.keywords[0..self.len], 0..) |key_name, existing, i| {
                    if (if (tag != .other) existing == tag else existing == .other and byte_string.bytesEqual(name, key_name)) return .{ .found_existing = true, .value_ptr = &self.children[i] };
                }
            }
            if (self.len < self.names.len) {
                const i = self.len;
                self.names[i] = name;
                self.keywords[i] = tag;
                self.known.set(@backingInt(tag));
                self.len += 1;
                return .{ .found_existing = false, .value_ptr = &self.children[i] };
            }
        }
        return self.getOrPutOverflow(allocator, name);
    }
    noinline fn getOrPutOverflow(self: *MappingBuilder, allocator: Allocator, name: []const u8) !Slot {
        if (self.len == inline_capacity) {
            self.overflow = .empty;
            try self.overflow.entries.ensureTotalCapacity(allocator, inline_capacity * 2);
            self.overflow.entries.len = inline_capacity;
            @memcpy(self.overflow.keys(), &self.names);
            @memcpy(self.overflow.values(), &self.children);
            try self.overflow.reIndex(allocator);
            self.len += 1;
        }
        const slot = try self.overflow.getOrPut(allocator, name);
        return .{ .found_existing = slot.found_existing, .value_ptr = slot.value_ptr };
    }
    pub fn count(self: *const MappingBuilder) usize {
        return if (self.len <= self.names.len) self.len else self.overflow.count();
    }
    pub fn keys(self: *const MappingBuilder) []const []const u8 {
        return if (self.len <= self.names.len) self.names[0..self.len] else self.overflow.keys();
    }
    pub fn values(self: *const MappingBuilder) []const NodeId {
        return if (self.len <= self.names.len) self.children[0..self.len] else self.overflow.values();
    }
    pub fn cachedKeywords(self: *const MappingBuilder) ?[]const syntax.Keyword {
        return if (self.len <= self.names.len) self.keywords[0..self.len] else null;
    }
    pub fn cachedKeywordMask(self: *const MappingBuilder) ?u64 {
        return if (self.len <= self.names.len) self.known.mask else null;
    }
    pub fn cachedHashes(self: *const MappingBuilder) ?[]const u32 {
        return if (self.len <= self.names.len) null else self.overflow.entries.items(.hash);
    }
};

// Stack storage avoids a scratch allocation for short sequences.
const SequenceBuilder = struct {
    local: [8]NodeId = undefined,
    len: usize = 0,
    overflow: std.ArrayList(NodeId) = .empty,

    inline fn append(self: *SequenceBuilder, allocator: Allocator, value: NodeId) !void {
        if (self.len < self.local.len) {
            self.local[self.len] = value;
            self.len += 1;
            return;
        }
        if (self.len == self.local.len) {
            try self.overflow.ensureTotalCapacity(allocator, self.local.len * 2);
            self.overflow.appendSliceAssumeCapacity(&self.local);
            self.len += 1;
        }
        try self.overflow.append(allocator, value);
    }

    inline fn finish(self: *const SequenceBuilder, tree: *syntax.Document) !NodeId {
        return tree.addArrayItems(if (self.len <= self.local.len) self.local[0..self.len] else self.overflow.items);
    }
};
const Allocator = std.mem.Allocator;
// Borrowing plain strings from the mapping value avoids a second slice per line.
const Literal = enum(u32) { none, plain, _ };
const Line = struct { indent: usize, text: []const u8, source_offset: usize, colon: usize, literal: Literal = .none };
const RawLine = struct { text: []const u8, indent: usize };
fn wordMapping(text: []const u8, indent: usize, offset: usize, raw_lines: *RawLines) ?Line {
    if (text.len < 2 or text.len > 32 or !std.ascii.isAlphabetic(text[0])) return null;
    var colon: usize = 1;
    while (colon < text.len and std.ascii.isAlphabetic(text[colon])) colon += 1;
    if (colon == text.len or text[colon] != ':') return null;
    var literal: Literal = .none;
    if (colon + 1 < text.len) {
        if (text[colon + 1] != ' ' or colon + 2 == text.len) return null;
        const value = text[colon + 2 ..];
        for (value) |byte| if (!std.ascii.isAlphabetic(byte)) return null;
        if (raw_lines.peek()) |next| {
            if (next.indent > indent or blankLine(next.text, next.indent)) return null;
        }
        literal = if (plainAtom(value)) |atom| @fromBackingInt(@backingInt(atom) + 2) else .plain;
    }
    return .{ .indent = indent, .text = text, .source_offset = offset, .colon = colon, .literal = literal };
}
// Keeping only one lookahead line avoids storing every physical line.
const RawLines = struct {
    source: []const u8,
    position: usize = 0,
    pending: ?RawLine = null,
    pending_start: usize = 0,
    pending_end: usize = 0,

    fn next(self: *RawLines) ?RawLine {
        const line = self.peek() orelse return null;
        self.position = self.pending_end;
        return line;
    }

    fn peek(self: *RawLines) ?RawLine {
        if (self.position == self.source.len) return null;
        if (self.pending != null and self.pending_start == self.position) return self.pending;
        const line = scanner.scanLine(self.source[self.position..]);
        const indent = line.indent;
        const end = self.position + line.end;
        const text = std.mem.trimEnd(u8, self.source[self.position..end], "\r");
        self.pending_start = self.position;
        self.pending_end = if (end == self.source.len) end else end + 1;
        self.pending = .{ .text = text, .indent = indent };
        return self.pending;
    }
};
pub const Origin = syntax.Origin;
pub const Origins = syntax.Origins;

const scanner = @import("scanner");
const findAny = @import("search.zig").findAny;
const containsAny = @import("search.zig").containsAny;
const leadingSpaces = scanner.leadingSpaces;

fn plainAtom(text: []const u8) ?NodeId {
    switch (text.len) {
        4 => switch (text[0]) {
            'n', 'N' => if (byte_string.bytesEqual(text, "null") or byte_string.bytesEqual(text, "Null") or byte_string.bytesEqual(text, "NULL")) return .null_value,
            't', 'T' => if (byte_string.bytesEqual(text, "true") or byte_string.bytesEqual(text, "True") or byte_string.bytesEqual(text, "TRUE")) return .true_value,
            else => {},
        },
        5 => if ((text[0] == 'f' or text[0] == 'F') and (byte_string.bytesEqual(text, "false") or byte_string.bytesEqual(text, "False") or byte_string.bytesEqual(text, "FALSE"))) return .false_value,
        else => {},
    }
    return null;
}

fn parse(allocator: Allocator, source: []const u8) !std.json.Value {
    var tree = syntax.Document.init(allocator, std.testing.allocator);
    defer tree.releaseScratch();
    return tree.materialize(try parseDocument(&tree, source, null), allocator);
}

fn parseLocated(allocator: Allocator, source: []const u8, error_offset: ?*usize) !std.json.Value {
    var tree = syntax.Document.init(allocator, std.testing.allocator);
    defer tree.releaseScratch();
    return tree.materialize(try parseDocument(&tree, source, error_offset), allocator);
}

const DocumentState = struct {
    started: bool = false,
    marker_seen: bool = false,
    yaml_directive: bool = false,
    directive_seen: bool = false,
    ended: bool = false,
};

pub fn parseDocument(tree: *syntax.Document, source: []const u8, error_offset: ?*usize) !NodeId {
    return (try parseOne(tree, source, error_offset, false, false, {})) orelse .null_value;
}

pub fn parseStream(tree: *syntax.Document, source: []const u8, error_offset: ?*usize, comptime preserve_entries: bool) !NodeId {
    var position: usize = 0;
    var documents: std.ArrayList(NodeId) = .empty;
    while (try parseOne(tree, source, error_offset, true, preserve_entries, &position)) |document| {
        try documents.append(tree.allocator, document);
        _ = tree.scratch_arena.reset(.retain_capacity);
    }
    return tree.addArrayItems(documents.items);
}

fn parseOne(tree: *syntax.Document, source: []const u8, error_offset: ?*usize, comptime stream: bool, comptime preserve_entries: bool, position: if (stream) *usize else void) !?NodeId {
    tree.source = source;
    const allocator = tree.allocator;
    const scratch = tree.scratch_arena.allocator();
    const origins = &tree.origins;
    if (error_offset) |offset| offset.* = 0;
    const document = if (byte_string.startsWith(source, "\xef\xbb\xbf")) source[3..] else source;
    const reserve_lines = !stream and document.len >= 64 * 1024;
    const line_allocator = if (reserve_lines) tree.scratch_arena.child_allocator else scratch;
    var lines: std.ArrayList(Line) = .empty;
    defer lines.deinit(line_allocator);
    var raw_lines = RawLines{ .source = document, .position = if (stream) position.* else 0 };
    defer if (stream) {
        position.* = raw_lines.position;
    };
    if (reserve_lines) {
        const line_count = scanner.countByte(document, '\n') + 1;
        try lines.ensureTotalCapacityPrecise(line_allocator, line_count);
        // Reserve node storage here because block scalars allocate during preparation.
        try tree.reserveNodes(line_count / 8);
    }
    var document_state: DocumentState = .{};
    var tag_handles: std.ArrayList(TagHandle) = .empty;
    while (raw_lines.next()) |raw_line| {
        const raw = raw_line.text;
        if (error_offset) |offset| offset.* = @intFromPtr(raw.ptr) - @intFromPtr(source.ptr);
        const line = raw;
        const n = raw_line.indent;
        if (document_state.started and !document_state.ended) {
            if (wordMapping(line[n..], n, @intFromPtr(line.ptr) + n - @intFromPtr(source.ptr), &raw_lines)) |mapped| {
                try lines.append(line_allocator, mapped);
                continue;
            }
        }
        var content_start = n;
        if (n < line.len and line[n] == '\t') {
            if (blankLine(line, n)) continue;
            content_start = line.len - std.mem.trimStart(u8, line[n..], " \t").len;
            if (sequenceItem(line[content_start..]) or scanLine(line[content_start..], true).mappingSeparator() != null) return error.InvalidYaml;
        }
        var scan = scanLine(line[content_start..], true);
        const uncommented = line[content_start..][0..scan.end];
        var text = std.mem.trimEnd(u8, uncommented, " \t");
        const has_inline_comment = uncommented.len < line[content_start..].len;
        if (text.len == 0) continue;
        if (text[0] == '%') {
            if (n != 0 or document_state.started or document_state.marker_seen or document_state.ended) return error.InvalidYaml;
            var directive = std.mem.tokenizeAny(u8, text, " \t");
            const name = directive.next() orelse return error.InvalidYaml;
            if (byte_string.bytesEqual(name, "%TAG")) {
                const handle = directive.next() orelse return error.InvalidYaml;
                const prefix = directive.next() orelse return error.InvalidYaml;
                if (directive.next() != null or !validTagHandle(handle) or !validTagUri(prefix, false)) return error.InvalidYaml;
                for (tag_handles.items) |previous| {
                    if (byte_string.bytesEqual(previous.handle, handle)) return error.InvalidYaml;
                }
                try tag_handles.append(scratch, .{ .handle = handle, .prefix = prefix });
            } else if (byte_string.bytesEqual(name, "%YAML")) {
                if (document_state.yaml_directive) return error.InvalidYaml;
                const version = directive.next() orelse return error.InvalidYaml;
                try validateVersion(version);
                if (directive.next() != null) return error.InvalidYaml;
                document_state.yaml_directive = true;
            }
            document_state.directive_seen = true;
            continue;
        }
        if (n == 0 and text[0] == '-' and documentMarker(text)) {
            if (document_state.started or document_state.marker_seen or document_state.ended) {
                if (!stream) return error.UnsupportedYaml;
                raw_lines.position = raw_lines.pending_start;
                break;
            }
            document_state.marker_seen = true;
            text = std.mem.trimStart(u8, text[3..], " \t");
            if (text.len == 0) continue;
            scan = scanLine(text, false);
            if (scan.mappingSeparator() != null) return error.InvalidYaml;
        }
        if (n == 0 and byte_string.bytesEqual(text, "...")) {
            if (stream) {
                if (document_state.directive_seen and !document_state.marker_seen) return error.InvalidYaml;
                if (document_state.started or document_state.marker_seen) break;
                continue;
            }
            if (document_state.ended) return error.InvalidYaml;
            document_state.ended = true;
            continue;
        }
        if (document_state.ended) return error.UnsupportedYaml;
        if (document_state.directive_seen and !document_state.marker_seen) return error.InvalidYaml;
        document_state.started = true;
        const lexical = scan;
        const colon = lexical.mappingSeparator();
        if (lexical.extra_colon and colon != 0 and !explicitKey(text)) return error.InvalidYaml;
        const initial_text = text;
        const raw_indicator = if (colon) |pos| std.mem.trimStart(u8, text[pos + 1 ..], " \t") else if (sequenceItem(text) or explicitKey(text)) std.mem.trimStart(u8, text[1..], " \t") else text;
        const block_indicator = try blockIndicator(raw_indicator);
        if (block_indicator.len > 0 and (block_indicator[0] == '\'' or block_indicator[0] == '"') and lexical.unclosed_quote and !quoteClosed(block_indicator)) {
            text = try prepareQuoted(allocator, &raw_lines, text, raw, n, colon, block_indicator);
        }
        const flow_depth = if (text.ptr != initial_text.ptr)
            try flowDepth(text, 0)
        else
            lexical.flow_depth;
        const was_flow = flow_depth > 0;
        if (was_flow) {
            text = try prepareFlow(allocator, &raw_lines, text, raw, n, lexical, colon);
        } else if (!has_inline_comment and plainStart(block_indicator)) {
            var base_indent = n;
            if (colon != null and byte_string.startsWith(text, "- ")) {
                const pos = 1 + leadingSpaces(text[1..]);
                base_indent += pos;
            }
            const allow_same = colon == null and !sequenceItem(text) and !explicitKey(text);
            if (raw_lines.peek()) |next| {
                if (next.indent > base_indent or blankLine(next.text, next.indent) or allow_same) {
                    text = try preparePlain(allocator, &raw_lines, text, base_indent, allow_same);
                }
            }
        }
        var literal: Literal = .none;
        const is_literal = block_indicator.len > 0 and block_indicator[0] == '|';
        const is_folded = block_indicator.len > 0 and block_indicator[0] == '>';
        if (is_literal or is_folded) {
            literal = @fromBackingInt(@backingInt(try prepareBlockScalar(tree, document, &raw_lines, lines.items, n, colon, text, block_indicator, is_folded)) + 2);
        }
        if (literal == .none and colon != null and text.ptr == initial_text.ptr and block_indicator.len > 0) {
            const first = block_indicator[0];
            if (std.ascii.isAlphabetic(first)) {
                literal = if (plainAtom(block_indicator)) |atom| @fromBackingInt(@backingInt(atom) + 2) else .plain;
            } else if (((first >= '0' and first <= '9') or first == '+' or first == '-') and !sequenceItem(block_indicator)) {
                const node = if (yaml_number.shortInteger(block_indicator)) |value| try tree.addInteger(value) else try yaml_number.parseOrString(tree, block_indicator);
                literal = @fromBackingInt(@backingInt(node) + 2);
            }
        }
        const final_colon = if (text.ptr == initial_text.ptr) colon else blk: {
            const joined_colon = separator(text, ':');
            if (was_flow and colon == null and joined_colon != null) return error.InvalidYaml;
            break :blk joined_colon;
        };
        try lines.append(line_allocator, .{ .indent = n, .text = text, .source_offset = @intFromPtr(line.ptr) + content_start - @intFromPtr(source.ptr), .colon = final_colon orelse text.len, .literal = literal });
    }
    if (lines.items.len == 0) {
        if (document_state.directive_seen and !document_state.marker_seen) return error.InvalidYaml;
        if (stream and !document_state.marker_seen) return null;
        return NodeId.null_value;
    }
    // Each ordinary block line contributes roughly one node/member, in
    // addition to prepared strings. Flow collections may still grow further.
    if (lines.items.len >= 1024) {
        try tree.reserveNodes(tree.nodes.items.len + lines.items.len);
        try tree.reserveMembers(lines.items.len);
    }
    var anchors: ObjectBuilder = .empty;
    var parser = Parser(preserve_entries){ .tree = tree, .allocator = allocator, .scratch = scratch, .lines = lines.items, .anchors = &anchors, .source = source, .error_offset = error_offset, .origins = origins, .tag_handles = tag_handles.items };
    if (lines.items[0].colon == lines.items[0].text.len and !sequenceItem(lines.items[0].text) and !explicitKey(lines.items[0].text) and lines.items[0].text[0] != '&' and lines.items[0].text[0] != '!') {
        if (lines.items.len != 1) {
            parser.mark(lines.items[1].source_offset);
            return error.InvalidYaml;
        }
        parser.mark(lines.items[0].source_offset);
        return if (try parser.prepared(lines.items[0], lines.items[0].text)) |value| value else try parser.scalar(lines.items[0].text);
    }
    const result = try parser.block(lines.items[0].indent, 0);
    if (parser.index != parser.lines.len) {
        parser.mark(parser.lines[parser.index].source_offset);
        return error.InvalidYaml;
    }
    return result;
}

fn validateVersion(version: []const u8) !void {
    const dot = std.mem.findScalar(u8, version, '.') orelse return error.InvalidYaml;
    if (dot == 0 or dot + 1 == version.len) return error.InvalidYaml;
    for (version[0..dot]) |digit| if (!std.ascii.isDigit(digit)) return error.InvalidYaml;
    for (version[dot + 1 ..]) |digit| if (!std.ascii.isDigit(digit)) return error.InvalidYaml;
    const major = std.mem.trimStart(u8, version[0..dot], "0");
    const minor = std.mem.trimStart(u8, version[dot + 1 ..], "0");
    if (!byte_string.bytesEqual(major, "1") or minor.len == 0) return error.UnsupportedYaml;
}

fn preparePlain(allocator: Allocator, raw_lines: *RawLines, text: []const u8, base_indent: usize, allow_same: bool) ![]const u8 {
    var joined: std.ArrayList(u8) = .empty;
    var committed = raw_lines.position;
    var blanks: usize = 0;
    var appended = false;
    while (raw_lines.peek()) |raw_part_line| {
        const raw_part = raw_part_line.text;
        const spaces = raw_part_line.indent;
        if (blankLine(raw_part, spaces)) {
            blanks += 1;
            _ = raw_lines.next();
            continue;
        }
        if (spaces < base_indent or (spaces == base_indent and !allow_same) or raw_part[spaces] == '#') break;
        if (spaces == 0 and documentMarker(raw_part)) break;
        const clean = stripComment(raw_part[spaces..]);
        const part = std.mem.trim(u8, clean, " \t");
        if (separator(part, ':') != null) break;
        if (!appended) try joined.appendSlice(allocator, text);
        if (blanks == 0) try joined.append(allocator, ' ') else for (0..blanks) |_| try joined.append(allocator, '\n');
        try joined.appendSlice(allocator, part);
        appended = true;
        blanks = 0;
        _ = raw_lines.next();
        committed = raw_lines.position;
        if (clean.len < raw_part[spaces..].len) break;
    }
    raw_lines.position = committed;
    return if (appended) try joined.toOwnedSlice(allocator) else text;
}

fn prepareQuoted(allocator: Allocator, raw_lines: *RawLines, text: []const u8, raw: []const u8, n: usize, colon: ?usize, block_indicator: []const u8) ![]const u8 {
    var joined: std.ArrayList(u8) = .empty;
    const double = block_indicator[0] == '"';
    var part = trimQuotedLine(raw[@intFromPtr(text.ptr) - @intFromPtr(raw.ptr) ..], double);
    try joined.appendSlice(allocator, part);
    var blanks: usize = 0;
    while (true) {
        const continuation_line = raw_lines.next() orelse return error.InvalidYaml;
        const continuation = continuation_line.text;
        const spaces = continuation_line.indent;
        if (blankLine(continuation, spaces)) {
            blanks += 1;
            continue;
        }
        if (spaces == 0 and documentMarker(continuation)) return error.InvalidYaml;
        if (spaces < n or (spaces == n and (colon != null or sequenceItem(text)))) return error.InvalidYaml;
        const escaped = double and (part.len - std.mem.trimEnd(u8, part, "\\").len) % 2 == 1;
        if (escaped) _ = joined.pop();
        if (blanks > 0) {
            for (0..blanks) |_| try joined.appendSlice(allocator, if (block_indicator[0] == '"') "\\n" else "\n");
        } else if (!escaped) try joined.append(allocator, ' ');
        blanks = 0;
        part = trimQuotedLine(std.mem.trimStart(u8, continuation[spaces..], " \t"), double);
        try joined.appendSlice(allocator, part);
        if (quotedContentEnd(part, 0, block_indicator[0])) |end| {
            if (colon == null and byte_string.startsWith(std.mem.trimStart(u8, part[end..], " \t"), ":")) return error.InvalidYaml;
            break;
        }
    }
    return std.mem.trimEnd(u8, stripComment(try joined.toOwnedSlice(allocator)), " \t");
}

fn prepareFlow(allocator: Allocator, raw_lines: *RawLines, text: []const u8, raw: []const u8, n: usize, lexical: LineScan, colon: ?usize) ![]const u8 {
    var joined: std.ArrayList(u8) = .empty;
    var state: FlowState = .{};
    const first = if (lexical.unclosed_quote) raw[@intFromPtr(text.ptr) - @intFromPtr(raw.ptr) ..] else text;
    try joined.appendSlice(allocator, first[0..try state.feed(first)]);
    const root_flow = colon == null and !sequenceItem(text);
    var comment_break = false;
    while (state.depth > 0 or state.quote != 0) {
        const continuation_line = raw_lines.next() orelse return error.InvalidYaml;
        const continuation = continuation_line.text;
        const spaces = continuation_line.indent;
        if (state.quote == 0 and !blankLine(continuation, spaces) and continuation[spaces] != '#' and continuation[spaces] != ']' and continuation[spaces] != '}' and !root_flow and spaces <= n) return error.InvalidYaml;
        if (spaces == 0 and documentMarker(continuation)) return error.InvalidYaml;
        const end = try state.feed(continuation);
        const part = continuation[0..end];
        const clean = std.mem.trim(u8, part, " \t");
        if (comment_break and clean.len > 0 and std.mem.findScalar(u8, ",]}", clean[0]) == null) return error.InvalidYaml;
        if (clean.len > 0) comment_break = false;
        if (end < continuation.len) {
            const previous = if (clean.len > 0) clean else std.mem.trimEnd(u8, joined.items, " \t\n");
            comment_break = previous.len > 0 and std.mem.findScalar(u8, ",[{", previous[previous.len - 1]) == null;
        }
        try joined.append(allocator, '\n');
        try joined.appendSlice(allocator, part);
    }
    return std.mem.trimEnd(u8, try joined.toOwnedSlice(allocator), " \t");
}

fn prepareBlockScalar(tree: *syntax.Document, document: []const u8, raw_lines: *RawLines, lines: []const Line, n: usize, colon: ?usize, text: []const u8, block_indicator: []const u8, is_folded: bool) !NodeId {
    const allocator = tree.allocator;
    var explicit_indent: ?usize = null;
    var chomp: u8 = 0;
    for (block_indicator[1..]) |c| {
        if (c >= '1' and c <= '9' and explicit_indent == null) {
            explicit_indent = c - '0';
        } else if ((c == '+' or c == '-') and chomp == 0) {
            chomp = c;
        } else return error.InvalidYaml;
    }
    var base_indent = n;
    var nested = colon != null or sequenceItem(text) or explicitKey(text);
    if (colon != null and byte_string.startsWith(text, "- ")) {
        const pos = 1 + leadingSpaces(text[1..]);
        base_indent += pos;
    } else if (!nested and n > 0) {
        var i = lines.len;
        while (i > 0) {
            i -= 1;
            const parent = lines[i];
            if (parent.indent >= n) continue;
            const mapping = parent.colon < parent.text.len;
            if (!mapping and !sequenceItem(parent.text) and !explicitKey(parent.text)) continue;
            base_indent = parent.indent;
            if (mapping and byte_string.startsWith(parent.text, "- ")) base_indent += 1 + leadingSpaces(parent.text[1..]);
            nested = true;
            break;
        }
    }
    const start = raw_lines.position;
    var content_indent: ?usize = if (explicit_indent) |amount| base_indent + amount else null;
    const minimum_indent = base_indent + @intFromBool(nested);
    var leading_empty_indent: usize = 0;
    while (raw_lines.peek()) |content_line| {
        const content = content_line.text;
        const spaces = content_line.indent;
        if (spaces != content.len) {
            if (spaces < minimum_indent and content[spaces] == '\t') return error.InvalidYaml;
            if (spaces < minimum_indent or (spaces == 0 and documentMarker(content))) break;
            if (content_indent == null) {
                if (spaces < leading_empty_indent) return error.InvalidYaml;
                content_indent = spaces;
            }
            if (spaces < content_indent.?) {
                if (content[spaces] == '#') break;
                return error.InvalidYaml;
            }
        } else if (content_indent == null) leading_empty_indent = @max(leading_empty_indent, spaces);
        _ = raw_lines.next();
    }
    var bytes: std.ArrayList(u8) = .empty;
    var seen_content = false;
    var previous_more_indented = false;
    var content_lines = RawLines{ .source = document, .position = start };
    while (content_lines.position < raw_lines.position) {
        const content_line = content_lines.next().?;
        const content = content_line.text;
        const spaces = content_line.indent;
        const nonempty = content_indent != null and content.len > content_indent.?;
        if (nonempty) try bytes.appendSlice(allocator, content[content_indent.?..]);
        if (nonempty) {
            seen_content = true;
            previous_more_indented = spaces > content_indent.? or content[content_indent.?] == '\t';
        }
        {
            if (!is_folded or content_lines.position >= raw_lines.position) {
                try bytes.append(allocator, '\n');
            } else {
                const next_line = content_lines.peek().?;
                const next = next_line.text;
                const next_spaces = next_line.indent;
                const next_nonempty = content_indent != null and next.len > content_indent.?;
                const next_more_indented = next_nonempty and (next_spaces > content_indent.? or next[content_indent.?] == '\t');
                if (nonempty and next_nonempty and !previous_more_indented and !next_more_indented) {
                    try bytes.append(allocator, ' ');
                } else if (nonempty or !next_nonempty or !seen_content or previous_more_indented or next_more_indented) {
                    try bytes.append(allocator, '\n');
                }
            }
        }
    }
    if (chomp != '+') {
        const had_newline = bytes.items.len > 0 and bytes.items[bytes.items.len - 1] == '\n';
        while (bytes.items.len > 0 and bytes.items[bytes.items.len - 1] == '\n') _ = bytes.pop();
        if (had_newline and chomp != '-' and seen_content) try bytes.append(allocator, '\n');
    }
    return tree.addString(try bytes.toOwnedSlice(allocator));
}

fn sequenceItem(s: []const u8) bool {
    return s.len > 0 and s[0] == '-' and (s.len == 1 or s[1] == ' ' or s[1] == '\t');
}

inline fn plainStart(s: []const u8) bool {
    if (s.len == 0) return false;
    return switch (s[0]) {
        '\'', '"', '[', ']', '{', '}', '&', '*', '!', '|', '>' => false,
        '-' => !sequenceItem(s),
        else => true,
    };
}

fn explicitKey(s: []const u8) bool {
    return s.len > 0 and s[0] == '?' and (s.len == 1 or s[1] == ' ' or s[1] == '\t');
}

fn documentMarker(s: []const u8) bool {
    return s.len >= 3 and (byte_string.startsWith(s, "---") or byte_string.startsWith(s, "...")) and (s.len == 3 or s[3] == ' ' or s[3] == '\t');
}

inline fn blankLine(s: []const u8, spaces: usize) bool {
    return spaces == s.len or (s[spaces] == '\t' and std.mem.trim(u8, s[spaces..], " \t").len == 0);
}

fn trimQuotedLine(s: []const u8, double: bool) []const u8 {
    var end = s.len;
    while (end > 0 and (s[end - 1] == ' ' or s[end - 1] == '\t')) {
        var slashes: usize = 0;
        if (double) while (slashes + 1 < end and s[end - 2 - slashes] == '\\') : (slashes += 1) {};
        if (slashes % 2 == 1) break;
        end -= 1;
    }
    return s[0..end];
}

const core_tag_prefix = "tag:yaml.org,2002:";
const CoreTag = enum { str, int, float, bool, null, map, seq, any };
const TagProperty = struct { kind: CoreTag, rest: []const u8 };
const TagHandle = struct { handle: []const u8, prefix: []const u8 };

fn validTagHandle(handle: []const u8) bool {
    if (handle.len == 0 or handle[0] != '!') return false;
    if (handle.len == 1) return true;
    if (handle[handle.len - 1] != '!') return false;
    for (handle[1 .. handle.len - 1]) |byte| {
        if (!std.ascii.isAlphanumeric(byte) and byte != '-') return false;
    }
    return true;
}

fn validTagUri(uri: []const u8, shorthand: bool) bool {
    if (uri.len == 0) return false;
    var i: usize = 0;
    while (i < uri.len) : (i += 1) {
        const byte = uri[i];
        if (std.ascii.isAlphanumeric(byte) or std.mem.findScalar(u8, "-#;/?:@&=+$_.~*'()", byte) != null) continue;
        if (!shorthand and std.mem.findScalar(u8, "!,[]", byte) != null) continue;
        if (byte != '%' or uri.len - i < 3) return false;
        _ = std.fmt.charToDigit(uri[i + 1], 16) catch return false;
        _ = std.fmt.charToDigit(uri[i + 2], 16) catch return false;
        i += 2;
    }
    return true;
}

fn coreTag(prefix: []const u8, suffix: []const u8) CoreTag {
    const lookup = struct {
        fn matches(first: []const u8, second: []const u8, comptime full: []const u8) bool {
            return first.len <= full.len and byte_string.bytesEqual(first, full[0..first.len]) and byte_string.bytesEqual(second, full[first.len..]);
        }
    };
    inline for (@typeInfo(CoreTag).@"enum".field_names[0..7], 0..) |name, index| {
        if (lookup.matches(prefix, suffix, core_tag_prefix ++ name)) return @fromBackingInt(index);
    }
    if (lookup.matches(prefix, suffix, core_tag_prefix ++ "binary")) return .str;
    if (lookup.matches(prefix, suffix, core_tag_prefix ++ "set")) return .map;
    if (lookup.matches(prefix, suffix, core_tag_prefix ++ "omap")) return .seq;
    return .any;
}

inline fn blockIndicator(s: []const u8) ![]const u8 {
    if (s.len > 0 and (s[0] == '&' or s[0] == '!')) return propertyIndicator(s);
    return s;
}

noinline fn propertyIndicator(s: []const u8) ![]const u8 {
    const original = if (try Parser(false).anchor(s)) |a| a.rest else s;
    if (original.len == 0 or original[0] != '!') return original;
    const body = std.mem.trimStart(u8, original[findAny(original, 1, " \t\n")..], " \t\n");
    const rest = if (try Parser(false).anchor(body)) |a| a.rest else body;
    if (rest.len > 0 and std.mem.findScalar(u8, "'\"|>", rest[0]) != null) return rest;
    return original;
}

const FlowState = struct {
    stack: [128]u8 = undefined,
    depth: usize = 0,
    quote: u8 = 0,

    fn feed(self: *FlowState, s: []const u8) !usize {
        var i: usize = 0;
        while (i < s.len) : (i += 1) {
            if (self.quote != 0) {
                i = if (self.quote == '"') findAny(s, i, "\"\\") else findAny(s, i, "'");
                if (i == s.len) break;
                if (self.quote == '"' and s[i] == '\\') {
                    i += 1;
                } else if (self.quote == '\'' and i + 1 < s.len and s[i + 1] == '\'') {
                    i += 1;
                } else self.quote = 0;
                continue;
            }
            i = findAny(s, i, "'\"[]{}#");
            if (i == s.len) break;
            switch (s[i]) {
                '\'', '"' => if (quoteStarts(s, i)) {
                    self.quote = s[i];
                },
                '[', '{' => {
                    if (self.depth == self.stack.len) return error.InvalidYaml;
                    self.stack[self.depth] = s[i];
                    self.depth += 1;
                },
                ']', '}' => {
                    if (self.depth == 0 or self.stack[self.depth - 1] != (if (s[i] == ']') @as(u8, '[') else '{')) return error.InvalidYaml;
                    self.depth -= 1;
                },
                '#' => if (i == 0 or s[i - 1] == ' ' or s[i - 1] == '\t') return i,
                else => {},
            }
        }
        return s.len;
    }
};

fn quoteClosed(s: []const u8) bool {
    if (s.len == 0 or (s[0] != '\'' and s[0] != '"')) return false;
    return quotedEnd(s, 0) != null;
}

// Skip a quoted token as a whole. Ordinary bytes inside strings need no
// nesting, comment, or quote-start checks in the surrounding scanners.
fn quotedEnd(s: []const u8, start: usize) ?usize {
    return quotedContentEnd(s, start + 1, s[start]);
}

fn quotedContentEnd(s: []const u8, start: usize, quote: u8) ?usize {
    return if (quote == '"') quotedEndWith(s, start, '"') else quotedEndWith(s, start, '\'');
}

fn quotedEndWith(s: []const u8, start: usize, comptime quote: u8) ?usize {
    var i: usize = start;
    while (i < s.len) : (i += 1) {
        i = findAny(s, i, if (quote == '"') "\"\\" else "'");
        if (i == s.len) return null;
        if (quote == '"' and s[i] == '\\') {
            i += 1;
        } else if (s[i] == quote) {
            if (quote == '\'' and i + 1 < s.len and s[i + 1] == '\'') {
                i += 1;
            } else return i + 1;
        }
    }
    return null;
}

fn quoteStarts(s: []const u8, index: usize) bool {
    if (index == 0) return true;
    if (s[index - 1] != ' ' and s[index - 1] != '\t') return switch (s[index - 1]) {
        ':', ',', '[', '{' => true,
        '-' => index == 1 or s[index - 2] == ' ' or s[index - 2] == '[',
        else => false,
    };
    var start = index;
    while (start > 0 and (s[start - 1] == ' ' or s[start - 1] == '\t')) : (start -= 1) {}
    if (start == 0) return true;
    switch (s[start - 1]) {
        ':', ',', '[', '{' => return true,
        else => {},
    }
    var token = start;
    while (token > 0 and s[token - 1] != ' ' and s[token - 1] != '\t' and s[token - 1] != ',' and s[token - 1] != '[' and s[token - 1] != '{') : (token -= 1) {}
    if (token < start and (s[token] == '&' or s[token] == '!')) return quoteStarts(s, token);
    return switch (s[start - 1]) {
        ':', ',', '[', '{' => true,
        '-', '?' => start == 1 or s[start - 2] == ' ' or s[start - 2] == '[',
        else => false,
    };
}

const LineScan = struct {
    end: usize,
    colon_pos: usize = std.math.maxInt(usize),
    flow_depth: usize = 0,
    unclosed_quote: bool = false,
    extra_colon: bool = false,

    inline fn mappingSeparator(self: LineScan) ?usize {
        return if (self.colon_pos == std.math.maxInt(usize)) null else self.colon_pos;
    }
};

// One pass avoids rescanning quoted text for comments, separators, and flow nesting.
inline fn scanLine(s: []const u8, comptime comments: bool) LineScan {
    var result = LineScan{ .end = s.len };
    var nesting: usize = 0;
    var i: usize = if (s.len > 0 and (s[0] == '&' or s[0] == '*')) findAny(s, 1, " \t") else 0;
    while (i < s.len) : (i += 1) {
        i = findAny(s, i, if (comments) "'\"#[]{}:" else "'\"[]{}:");
        if (i == s.len) break;
        switch (s[i]) {
            '\'', '"' => if (quoteStarts(s, i)) {
                i = (quotedEnd(s, i) orelse {
                    result.unclosed_quote = true;
                    return result;
                }) - 1;
            },
            '#' => if (comments and (i == 0 or s[i - 1] == ' ' or s[i - 1] == '\t')) {
                result.end = i;
                return result;
            },
            '[', '{' => {
                nesting += 1;
                if (result.flow_depth > 0 or quoteStarts(s, i)) result.flow_depth += 1;
            },
            ']', '}' => {
                if (nesting > 0) nesting -= 1;
                if (result.flow_depth > 0) result.flow_depth -= 1;
            },
            ':' => if (nesting == 0 and (i + 1 == s.len or s[i + 1] == ' ' or s[i + 1] == '\t')) {
                if (result.colon_pos == std.math.maxInt(usize)) result.colon_pos = i else {
                    var token = i;
                    while (token > 0 and s[token - 1] != ' ' and s[token - 1] != '\t') : (token -= 1) {}
                    if (s[token] != '&' and s[token] != '*') {
                        result.extra_colon = true;
                    }
                }
            },
            else => {},
        }
    }
    return result;
}
fn flowDepth(s: []const u8, initial_depth: usize) !usize {
    if (initial_depth == 0 and findAny(s, 0, "[{") == s.len) return 0;
    var depth = initial_depth;
    var i: usize = 0;
    while (i < s.len) : (i += 1) {
        i = findAny(s, i, "'\"[]{}");
        if (i == s.len) break;
        const c = s[i];
        if ((c == '\'' or c == '"') and quoteStarts(s, i)) {
            i = (quotedEnd(s, i) orelse {
                if (depth > 0) return error.UnsupportedYaml;
                return depth;
            }) - 1;
            continue;
        }
        if ((c == '[' or c == '{') and (depth > 0 or quoteStarts(s, i))) depth += 1 else if ((c == ']' or c == '}') and depth > 0) {
            depth -= 1;
        }
    }
    return depth;
}
fn stripComment(s: []const u8) []const u8 {
    if (findAny(s, 0, "#") == s.len) return s;
    var i: usize = 0;
    while (i < s.len) : (i += 1) {
        i = findAny(s, i, "'\"#");
        if (i == s.len) break;
        const c = s[i];
        if ((c == '\'' or c == '"') and quoteStarts(s, i)) {
            i = (quotedEnd(s, i) orelse return s) - 1;
        } else if (c == '#' and (i == 0 or s[i - 1] == ' ' or s[i - 1] == '\t')) return s[0..i];
    }
    return s;
}
fn separator(s: []const u8, comptime needle: u8) ?usize {
    return scanSeparator(s, needle, false);
}

fn scanSeparator(s: []const u8, comptime needle: u8, comptime adjacent_collection: bool) ?usize {
    var nesting: usize = 0;
    var i: usize = 0;
    while (i < s.len) : (i += 1) {
        i = findAny(s, i, &.{ '\'', '"', '[', ']', '{', '}', needle });
        if (i == s.len) break;
        const c = s[i];
        if ((c == '\'' or c == '"') and quoteStarts(s, i)) {
            i = (quotedEnd(s, i) orelse return null) - 1;
            continue;
        }
        if (c == '[' or c == '{') {
            nesting += 1;
            continue;
        }
        if (c == ']' or c == '}') {
            if (nesting > 0) nesting -= 1;
            continue;
        }
        if (c == needle and nesting == 0) {
            if (needle != ':' or i + 1 == s.len or s[i + 1] == ' ' or s[i + 1] == '\t' or s[i + 1] == '\n') return i;
            if (adjacent_collection) {
                const key_text = std.mem.trimEnd(u8, s[0..i], " \t\n");
                if (key_text.len > 0 and (key_text[key_text.len - 1] == ']' or key_text[key_text.len - 1] == '}')) return i;
            }
        }
    }
    return null;
}
fn flowKeySeparator(s: []const u8) ?usize {
    if (s.len > 0 and (s[0] == '"' or s[0] == '\'')) {
        var i = quotedEnd(s, 0) orelse return null;
        while (i < s.len and (s[i] == ' ' or s[i] == '\t' or s[i] == '\n')) : (i += 1) {}
        if (i < s.len and s[i] == ':') return i;
        return null;
    }
    return if (s.len > 0 and (s[0] == '[' or s[0] == '{')) scanSeparator(s, ':', true) else separator(s, ':');
}
fn Parser(comptime preserve_entries: bool) type {
    return struct {
        const Self = @This();
        const Mapping = if (preserve_entries) SequenceBuilder else MappingBuilder;
        // OpenAPI maps must round-trip through JSON, so sequence, mapping, and null
        // keys cannot be coerced to strings. An omitted key resolves to null, while "" is a valid key.
        const Key = if (preserve_entries) NodeId else []const u8;

        tree: *syntax.Document,
        allocator: Allocator,
        scratch: Allocator,
        lines: []Line,
        anchors: *ObjectBuilder,
        source: []const u8,
        error_offset: ?*usize,
        origins: ?*Origins,
        tag_handles: []const TagHandle = &.{},
        index: usize = 0,
        flow_nesting: usize = 0,

        fn recordQuotedOrigin(self: *Self, raw: []const u8, decoded: []const u8) !void {
            const origins = self.origins orelse return;
            if (raw.len < 2 or decoded.len == 0) return;
            const source_start = @intFromPtr(self.source.ptr);
            const address = @intFromPtr(raw.ptr);
            if (address < source_start or address - source_start > self.source.len or raw.len > self.source.len - (address - source_start)) return;
            try origins.put(@intFromPtr(decoded.ptr), .{ .start = address - source_start + 1, .len = raw.len - 2 });
        }

        fn mark(self: *Self, source_offset: usize) void {
            if (self.error_offset) |offset| offset.* = source_offset;
        }

        fn tagProperty(self: *Self, s: []const u8) !TagProperty {
            self.tree.track_scalar_reads = false;
            const end = findAny(s, 1, " \t\n");
            const token = s[0..end];
            const rest = std.mem.trimStart(u8, s[end..], " \t\n");
            if (token.len == 1) return .{ .kind = .any, .rest = rest };
            if (token[1] == '<') {
                if (token.len < 4 or token[token.len - 1] != '>') return error.InvalidYaml;
                const uri = token[2 .. token.len - 1];
                if (!validTagUri(uri, false)) return error.InvalidYaml;
                return .{ .kind = coreTag("", uri), .rest = rest };
            }
            const handle_end = if (std.mem.findScalar(u8, token[1..], '!')) |next| next + 2 else 1;
            const handle = token[0..handle_end];
            const suffix = token[handle_end..];
            if (!validTagHandle(handle) or !validTagUri(suffix, true)) return error.InvalidYaml;
            for (self.tag_handles) |declaration| {
                if (byte_string.bytesEqual(declaration.handle, handle)) return .{ .kind = coreTag(declaration.prefix, suffix), .rest = rest };
            }
            return switch (handle.len) {
                1 => .{ .kind = .any, .rest = rest },
                2 => .{ .kind = coreTag(core_tag_prefix, suffix), .rest = rest },
                else => error.InvalidYaml,
            };
        }

        const Anchor = struct { name: []const u8, rest: []const u8 };
        inline fn anchor(s: []const u8) !?Anchor {
            if (s.len == 0 or s[0] != '&') return null;
            const end = findAny(s, 1, " \t,]}");
            if (end == 1) return error.InvalidYaml;
            const rest = std.mem.trim(u8, s[end..], " \t");
            if (rest.len > 0 and (rest[0] == '&' or rest[0] == '*')) return error.InvalidYaml;
            return .{ .name = s[1..end], .rest = rest };
        }

        fn saveAnchor(self: *Self, name: []const u8, value: NodeId) !void {
            self.tree.track_scalar_reads = false;
            try self.anchors.put(self.scratch, name, value);
        }

        fn mergeMapping(self: *Self, target: *MappingBuilder, value: NodeId) !void {
            if (self.tree.kind(value) != .object) return error.InvalidYaml;
            var entries = self.tree.object(value).iterator();
            while (entries.next()) |entry| {
                const slot = try target.getOrPut(self.scratch, entry.key_ptr.*);
                if (!slot.found_existing) slot.value_ptr.* = entry.value_ptr.*;
            }
        }
        fn applyMerge(self: *Self, target: *MappingBuilder, value: NodeId) !void {
            if (self.tree.kind(value) == .array) {
                for (self.tree.array(value).items) |entry| try self.mergeMapping(target, entry);
            } else try self.mergeMapping(target, value);
        }
        fn appendEntry(self: *Self, target: *Mapping, name: Key, value: NodeId) !void {
            if (preserve_entries) {
                const pair = try self.tree.addArrayItems(&.{ name, value });
                try target.append(self.scratch, pair);
            } else {
                const slot = try target.getOrPut(self.scratch, name);
                if (slot.found_existing) return error.InvalidYaml;
                slot.value_ptr.* = value;
            }
        }

        fn finishMapping(self: *Self, target: *const Mapping) !NodeId {
            if (!preserve_entries) return self.tree.addObject(target);
            // Wrap maps so a sequence of pairs remains distinguishable from a map.
            var object: MappingBuilder = .{};
            const entry = try object.getOrPut(self.scratch, "entries");
            entry.value_ptr.* = try target.finish(self.tree);
            return self.tree.addObject(&object);
        }

        fn key(self: *Self, raw: []const u8) ![]const u8 {
            // Plain identifier keys need no value node. Quoted, tagged, numeric
            // and aliased keys still pass through the scalar grammar.
            if (raw.len > 0 and (std.ascii.isAlphabetic(raw[0]) or raw[0] == '$' or raw[0] == '_' or raw[0] == '/')) {
                if (plainAtom(raw) == null) return raw;
            }
            return switch (self.tree.value(try self.scalar(raw))) {
                .string => |value| value,
                .integer, .number_string => raw,
                else => error.UnsupportedYaml,
            };
        }

        fn hexUnit(s: []const u8) !u16 {
            if (s.len < 4) return error.InvalidYaml;
            var unit: u16 = 0;
            for (s[0..4]) |byte| unit = (unit << 4) | (std.fmt.charToDigit(byte, 16) catch return error.InvalidYaml);
            return unit;
        }

        // Decode directly into the final string buffer. YAML escapes previously
        // made a JSON string which the JSON parser then allocated and decoded again.
        fn doubleQuoted(self: *Self, raw: []const u8) !NodeId {
            const end = raw.len - 1;
            var bytes: std.ArrayList(u8) = .empty;
            try bytes.ensureTotalCapacityPrecise(self.allocator, end - 1);
            var start: usize = 1;
            var stop = scanner.stringEscape(raw[0..end], start);
            while (true) {
                try bytes.appendSlice(self.allocator, raw[start..stop]);
                if (stop == end) break;
                if (raw[stop] == '\t') {
                    try bytes.append(self.allocator, '\t');
                    start = stop + 1;
                    stop = scanner.stringEscape(raw[0..end], start);
                    continue;
                }
                if (raw[stop] != '\\' or stop + 1 >= end) return error.InvalidYaml;
                const escape = raw[stop + 1];
                var next = stop + 2;
                switch (escape) {
                    '"', '\\', '/', ' ', '\t' => try bytes.append(self.allocator, escape),
                    '0' => try bytes.append(self.allocator, 0),
                    'a' => try bytes.append(self.allocator, 7),
                    'b' => try bytes.append(self.allocator, 8),
                    't' => try bytes.append(self.allocator, 9),
                    'n' => try bytes.append(self.allocator, 10),
                    'v' => try bytes.append(self.allocator, 11),
                    'f' => try bytes.append(self.allocator, 12),
                    'r' => try bytes.append(self.allocator, 13),
                    'e' => try bytes.append(self.allocator, 27),
                    'N' => try bytes.appendSlice(self.allocator, "\xc2\x85"),
                    '_' => try bytes.appendSlice(self.allocator, "\xc2\xa0"),
                    'L' => try bytes.appendSlice(self.allocator, "\xe2\x80\xa8"),
                    'P' => try bytes.appendSlice(self.allocator, "\xe2\x80\xa9"),
                    'x', 'u', 'U' => {
                        const count: usize = switch (escape) {
                            'x' => 2,
                            'u' => 4,
                            else => 8,
                        };
                        if (count > end - next) return error.InvalidYaml;
                        var codepoint: u21 = if (escape == 'u')
                            try hexUnit(raw[next..end])
                        else
                            std.fmt.parseInt(u21, raw[next..][0..count], 16) catch return error.InvalidYaml;
                        next += count;
                        if (escape == 'u' and codepoint >= 0xd800 and codepoint <= 0xdbff) {
                            if (end - next < 6 or raw[next] != '\\' or raw[next + 1] != 'u') return error.InvalidYaml;
                            const low = try hexUnit(raw[next + 2 .. end]);
                            if (!std.unicode.utf16IsLowSurrogate(low)) return error.InvalidYaml;
                            codepoint = 0x10000 + ((codepoint - 0xd800) << 10) + (low - 0xdc00);
                            next += 6;
                        }
                        var utf8: [4]u8 = undefined;
                        const length = std.unicode.utf8Encode(codepoint, &utf8) catch return error.InvalidYaml;
                        try bytes.appendSlice(self.allocator, utf8[0..length]);
                    },
                    else => return error.InvalidYaml,
                }
                start = next;
                stop = scanner.stringEscape(raw[0..end], start);
            }
            const decoded = try bytes.toOwnedSlice(self.allocator);
            if (!scanner.isAscii(decoded) and !std.unicode.utf8ValidateSlice(decoded)) return error.InvalidYaml;
            try self.recordQuotedOrigin(raw, decoded);
            return self.tree.addString(decoded);
        }

        fn flowPlain(s: []const u8) !void {
            if (s.len == 0) return error.InvalidYaml;
            if (s[0] == '#' or ((s[0] == '-' or s[0] == '?' or s[0] == ':') and (s.len == 1 or s[1] == ' ' or s[1] == '\t'))) return error.InvalidYaml;
            var i: usize = 0;
            while (i < s.len) : (i += 1) {
                i = findAny(s, i, "[]{}:,#");
                if (i == s.len) break;
                switch (s[i]) {
                    '[', ']', '{', '}', ',' => return error.InvalidYaml,
                    ':' => if (i + 1 == s.len or s[i + 1] == ' ' or s[i + 1] == '\t' or s[i + 1] == '\n') return error.InvalidYaml,
                    '#' => if (i == 0 or s[i - 1] == ' ' or s[i - 1] == '\t') return error.InvalidYaml,
                    else => {},
                }
            }
        }

        fn flowScalar(self: *Self, raw: []const u8) !NodeId {
            const s = std.mem.trim(u8, raw, " \t\r\n");
            if (s.len == 0) return .null_value;
            switch (s[0]) {
                '\'', '"' => if ((quotedEnd(s, 0) orelse return error.InvalidYaml) != s.len) return error.InvalidYaml,
                '[', '{', '!', '*' => {},
                '&' => {
                    const a = (try anchor(s)).?;
                    if (a.rest.len > 0 and a.rest[0] == '*') return error.InvalidYaml;
                    const value = try self.flowScalar(a.rest);
                    try self.saveAnchor(a.name, value);
                    return value;
                },
                else => try flowPlain(s),
            }
            if (containsAny(s, "\n") and s[0] != '[' and s[0] != '{') return self.scalar(try self.foldFlow(s));
            return self.scalar(s);
        }

        fn flowKey(self: *Self, s: []const u8) !Key {
            if (preserve_entries) return self.flowScalar(s);
            if (s.len > 0 and s[0] != '\'' and s[0] != '"' and s[0] != '*' and s[0] != '&' and s[0] != '!') try flowPlain(s);
            if (containsAny(s, "\n")) {
                const value = try self.flowScalar(s);
                if (self.tree.kind(value) != .string) return error.UnsupportedYaml;
                return self.tree.string(value);
            }
            return self.key(s);
        }

        fn foldFlow(self: *Self, s: []const u8) ![]const u8 {
            const double = s[0] == '"';
            var lines = std.mem.splitScalar(u8, s, '\n');
            var result: std.ArrayList(u8) = .empty;
            var first = true;
            var blanks: usize = 0;
            while (lines.next()) |line| {
                var part = if (first) line else std.mem.trimStart(u8, line, " \t");
                part = trimQuotedLine(part, double);
                if (!first and part.len == 0) {
                    blanks += 1;
                    continue;
                }
                if (!first) {
                    var slashes: usize = 0;
                    if (double) while (slashes < result.items.len and result.items[result.items.len - 1 - slashes] == '\\') : (slashes += 1) {};
                    const escaped = double and slashes % 2 == 1;
                    if (escaped) _ = result.pop();
                    if (blanks > 0) {
                        for (0..blanks) |_| try result.appendSlice(self.allocator, if (double) "\\n" else "\n");
                    } else if (!escaped) try result.append(self.allocator, ' ');
                }
                try result.appendSlice(self.allocator, part);
                first = false;
                blanks = 0;
            }
            return result.toOwnedSlice(self.allocator);
        }

        fn applyTag(self: *Self, tag: CoreTag, node: NodeId) !NodeId {
            const kind = self.tree.kind(node);
            switch (tag) {
                .str => if (kind == .string) return node,
                .any => return node,
                .map => if (kind == .object) return node,
                .seq => if (kind == .array) return node,
                .null => {
                    if (kind == .null) return node;
                    if (kind == .string) {
                        const s = self.tree.string(node);
                        if (s.len == 0 or byte_string.bytesEqual(s, "~") or plainAtom(s) == NodeId.null_value) return .null_value;
                    }
                },
                .bool => {
                    if (kind == .bool) return node;
                    if (kind == .string) if (plainAtom(self.tree.string(node))) |atom| {
                        if (atom == .true_value or atom == .false_value) return atom;
                    };
                },
                .int, .float => {
                    const value = if (kind == .string) try self.scalar(self.tree.string(node)) else node;
                    const actual = self.tree.kind(value);
                    if (actual == .integer or (actual == .float and tag == .float)) return value;
                    if (actual == .number_string and (tag == .float or !containsAny(self.tree.number(value), ".eE"))) return value;
                },
            }
            return error.InvalidYaml;
        }

        fn taggedScalar(self: *Self, s: []const u8) anyerror!NodeId {
            const property = try self.tagProperty(s);
            const anchored = try anchor(property.rest);
            const body = if (anchored) |a| a.rest else property.rest;
            if (body.len > 0 and (body[0] == '!' or body[0] == '&' or body[0] == '*')) return error.InvalidYaml;
            const value = if ((property.kind == .str or property.kind == .any) and (body.len == 0 or std.mem.findScalar(u8, "'\"[{", body[0]) == null))
                try self.tree.addString(body)
            else
                try self.applyTag(property.kind, try self.scalar(body));
            if (anchored) |a| try self.saveAnchor(a.name, value);
            return value;
        }

        const BlockPlacement = enum { indented, indentless_sequence, standalone };

        fn followingBlock(self: *Self, indent: usize, placement: BlockPlacement) ?Line {
            if (self.index >= self.lines.len) return null;
            const line = self.lines[self.index];
            if (placement == .standalone or line.indent > indent) return line;
            if (placement == .indentless_sequence and line.indent == indent and sequenceItem(line.text)) return line;
            return null;
        }

        fn taggedBlock(self: *Self, s: []const u8, indent: usize, depth: usize, placement: BlockPlacement) anyerror!NodeId {
            const property = try self.tagProperty(s);
            const anchored = try anchor(property.rest);
            const body = if (anchored) |a| a.rest else property.rest;
            if (body.len > 0) return self.taggedScalar(s);
            const first = self.followingBlock(indent, placement) orelse return self.taggedScalar(s);
            var anchor_name = if (anchored) |a| a.name else null;
            if (first.colon == first.text.len) {
                if (try anchor(first.text)) |next| {
                    if (anchor_name != null) return error.InvalidYaml;
                    if (next.rest.len == 0) {
                        anchor_name = next.name;
                        self.index += 1;
                    }
                }
            }
            const line = self.followingBlock(indent, placement) orelse {
                const value = try self.taggedScalar(s);
                if (anchor_name) |name| try self.saveAnchor(name, value);
                return value;
            };
            if ((property.kind == .str or property.kind == .any) and line.colon == line.text.len and line.literal == .none and !sequenceItem(line.text) and std.mem.findScalar(u8, "'\"[{", line.text[0]) == null) {
                self.index += 1;
                const value = try self.tree.addString(line.text);
                if (anchor_name) |name| try self.saveAnchor(name, value);
                return value;
            }
            const value = try self.applyTag(property.kind, try self.block(line.indent, depth + 1));
            if (anchor_name) |name| try self.saveAnchor(name, value);
            return value;
        }

        fn scalar(self: *Self, raw: []const u8) anyerror!NodeId {
            const s = std.mem.trim(u8, raw, " \t\r\n");
            if (s.len == 0 or byte_string.bytesEqual(s, "~")) return .null_value;
            // Alphabetic plain scalars can only be a core-schema atom or a string.
            // Tags, anchors, quotes, collections and numbers start elsewhere.
            if (std.ascii.isAlphabetic(s[0])) return plainAtom(s) orelse try self.tree.addString(s);
            if ((s[0] >= '0' and s[0] <= '9') or s[0] == '-' or s[0] == '+') {
                if (yaml_number.shortInteger(s)) |value| return self.tree.addInteger(value);
            }
            if (s[0] == '!') return self.taggedScalar(s);
            if (try anchor(s)) |a| {
                if (a.rest.len > 0 and (a.rest[0] == '*' or a.rest[0] == '&' or sequenceItem(a.rest))) return error.InvalidYaml;
                const value = try self.scalar(a.rest);
                try self.saveAnchor(a.name, value);
                return value;
            }
            if (s[0] == '*') {
                if (s.len == 1 or containsAny(s[1..], " \t,[]{}")) return error.InvalidYaml;
                return self.anchors.get(s[1..]) orelse error.InvalidYaml;
            }
            if (s[0] == '"') {
                if (s.len < 2 or s[s.len - 1] != '"') return error.InvalidYaml;
                const inner = s[1 .. s.len - 1];
                var simple = true;
                if (inner.len >= 8) {
                    simple = scanner.stringEscape(inner, 0) == inner.len;
                } else {
                    for (inner) |c| if (c == '"' or c == '\\' or c < 0x20) {
                        simple = false;
                        break;
                    };
                }
                if (simple) return self.tree.addString(inner);
                return self.doubleQuoted(s);
            }
            if (s[0] == '\'') {
                if (s.len < 2 or s[s.len - 1] != '\'') return error.InvalidYaml;
                if (findAny(s[1 .. s.len - 1], 0, "'") == s.len - 2) return try self.tree.addString(s[1 .. s.len - 1]);
                var result: std.ArrayList(u8) = .empty;
                var i: usize = 1;
                const end = s.len - 1;
                while (i < end) {
                    const quote = findAny(s[0..end], i, "'");
                    try result.appendSlice(self.allocator, s[i..quote]);
                    if (quote == end) break;
                    if (quote + 1 >= end or s[quote + 1] != '\'') return error.InvalidYaml;
                    try result.append(self.allocator, '\'');
                    i = quote + 2;
                }
                const decoded = try result.toOwnedSlice(self.allocator);
                try self.recordQuotedOrigin(s, decoded);
                return try self.tree.addString(decoded);
            }
            if (s[0] == '[') {
                if (self.flow_nesting >= 100) return error.InvalidYaml;
                self.flow_nesting += 1;
                defer self.flow_nesting -= 1;
                if (s[s.len - 1] != ']') return error.InvalidYaml;
                var array: SequenceBuilder = .{};
                var rest = std.mem.trim(u8, s[1 .. s.len - 1], " \t\r\n");
                while (rest.len > 0) {
                    const split = separator(rest, ',') orelse rest.len;
                    var item = std.mem.trim(u8, rest[0..split], " \t\r\n");
                    if (item.len == 0) return error.InvalidYaml;
                    const explicit = item[0] == '?' and (item.len == 1 or item[1] == ' ' or item[1] == '\t');
                    if (explicit) item = std.mem.trimStart(u8, item[1..], " \t");
                    const value = if (flowKeySeparator(item)) |colon| blk: {
                        var object: Mapping = .{};
                        const key_text = item[0..colon];
                        if (!explicit and key_text.len > 0 and key_text[0] != '\'' and key_text[0] != '"' and containsAny(key_text, "\n")) return error.InvalidYaml;
                        if (!explicit and key_text.len > 0 and (key_text[0] == '\'' or key_text[0] == '"')) {
                            const end = quotedEnd(key_text, 0) orelse return error.InvalidYaml;
                            if (containsAny(key_text[end..], "\n")) return error.InvalidYaml;
                        }
                        const name = try self.flowKey(std.mem.trimEnd(u8, key_text, " \t\r\n"));
                        try self.appendEntry(&object, name, try self.flowScalar(item[colon + 1 ..]));
                        break :blk try self.finishMapping(&object);
                    } else if (explicit) blk: {
                        var object: Mapping = .{};
                        try self.appendEntry(&object, try self.flowKey(item), .null_value);
                        break :blk try self.finishMapping(&object);
                    } else try self.flowScalar(item);
                    try array.append(self.scratch, value);
                    if (split == rest.len) break;
                    rest = std.mem.trim(u8, rest[split + 1 ..], " \t\r\n");
                    if (rest.len == 0) break;
                }
                return array.finish(self.tree);
            }
            if (s[0] == '{') {
                if (self.flow_nesting >= 100) return error.InvalidYaml;
                self.flow_nesting += 1;
                defer self.flow_nesting -= 1;
                if (s[s.len - 1] != '}') return error.InvalidYaml;
                var object: Mapping = .{};
                var merge: ?NodeId = null;
                var rest = std.mem.trim(u8, s[1 .. s.len - 1], " \t\r\n");
                while (rest.len > 0) {
                    const split = separator(rest, ',') orelse rest.len;
                    var pair = std.mem.trim(u8, rest[0..split], " \t\r\n");
                    if (pair.len == 0) return error.InvalidYaml;
                    const explicit = pair[0] == '?' and (pair.len == 1 or pair[1] == ' ' or pair[1] == '\t');
                    if (explicit) pair = std.mem.trimStart(u8, pair[1..], " \t\r\n");
                    const colon = flowKeySeparator(pair);
                    const key_text = pair[0 .. colon orelse pair.len];
                    const raw_key = std.mem.trim(u8, key_text, " \t\r\n");
                    const member_key = try self.flowKey(raw_key);
                    const item = if (colon) |pos| try self.flowScalar(pair[pos + 1 ..]) else NodeId.null_value;
                    if (!preserve_entries and byte_string.bytesEqual(raw_key, "<<")) {
                        if (merge != null) return error.InvalidYaml;
                        merge = item;
                    } else {
                        try self.appendEntry(&object, member_key, item);
                    }
                    if (split == rest.len) break;
                    rest = std.mem.trim(u8, rest[split + 1 ..], " \t\r\n");
                }
                if (!preserve_entries) if (merge) |value| try self.applyMerge(&object, value);
                return self.finishMapping(&object);
            }
            if (s[0] == '!' or s[0] == '|' or s[0] == '>') return error.UnsupportedYaml;
            if (std.mem.findScalar(u8, ",]}@`%", s[0]) != null) return error.InvalidYaml;
            if (explicitKey(s) or sequenceItem(s)) return error.InvalidYaml;
            return yaml_number.parseOrString(self.tree, s);
        }

        inline fn prepared(self: *Self, line: Line, rest: []const u8) !?NodeId {
            return switch (line.literal) {
                .none => null,
                .plain => try self.tree.addString(rest),
                else => blk: {
                    const node: NodeId = @fromBackingInt(@backingInt(line.literal) - 2);
                    if (rest.len > 0 and rest[0] == '!') break :blk try self.preparedTag(rest, node);
                    break :blk node;
                },
            };
        }

        fn preparedTag(self: *Self, rest: []const u8, node: NodeId) !NodeId {
            const property = try self.tagProperty(rest);
            const value = try self.applyTag(property.kind, node);
            if (try anchor(property.rest)) |a| try self.saveAnchor(a.name, value);
            return value;
        }

        fn explicitMember(self: *Self, object: *Mapping, merge: *?NodeId, indent: usize, depth: usize) !void {
            const line = self.lines[self.index];
            if (line.text.len > 1 and line.text[1] == '\t') return error.InvalidYaml;
            const raw_key = std.mem.trim(u8, line.text[1..], " \t");
            self.index += 1;
            const key_node = try self.explicitNode(line, raw_key, indent, depth);
            const name = if (preserve_entries) key_node else switch (self.tree.value(key_node)) {
                .string => |value| value,
                .integer, .number_string => raw_key,
                else => return error.UnsupportedYaml,
            };
            var value: NodeId = .null_value;
            if (self.index < self.lines.len and self.lines[self.index].indent == indent and self.lines[self.index].colon == 0) {
                const value_line = self.lines[self.index];
                const rest = std.mem.trim(u8, value_line.text[1..], " \t");
                self.index += 1;
                value = try self.explicitNode(value_line, rest, indent, depth);
            }
            if (!preserve_entries and byte_string.bytesEqual(raw_key, "<<")) {
                if (merge.* != null) return error.InvalidYaml;
                merge.* = value;
            } else {
                try self.appendEntry(object, name, value);
            }
        }

        fn explicitNode(self: *Self, line: Line, rest: []const u8, indent: usize, depth: usize) !NodeId {
            const colon = separator(rest, ':');
            if (colon == null and !sequenceItem(rest) and !explicitKey(rest)) return self.blockValue(line, rest, indent, depth);
            const column = indent + line.text.len - rest.len;
            if (containsAny(line.text[1 .. column - indent], "\t")) return error.InvalidYaml;
            const literal = if (line.text[0] == ':') .none else line.literal;
            return self.compactBlock(indent, depth, .{ .indent = column, .text = rest, .source_offset = line.source_offset, .colon = colon orelse rest.len, .literal = literal });
        }

        inline fn compactBlock(self: *Self, indent: usize, depth: usize, line: Line) !NodeId {
            const start = self.index - 1;
            while (self.index < self.lines.len and self.lines[self.index].indent > indent) self.index += 1;
            // Reuse the prepared child lines to avoid copying nested blocks.
            const head = &self.lines[start];
            const saved = head.*;
            defer head.* = saved;
            head.* = line;
            var child = self.*;
            child.lines = self.lines[start..self.index];
            child.index = 0;
            const value = try child.block(line.indent, depth + 1);
            if (child.index != child.lines.len) {
                child.mark(child.lines[child.index].source_offset);
                return error.InvalidYaml;
            }
            return value;
        }

        fn blockValue(self: *Self, line: Line, original_rest: []const u8, indent: usize, depth: usize) anyerror!NodeId {
            const anchored = try anchor(original_rest);
            const rest = if (anchored) |a| a.rest else original_rest;
            if (anchored != null and rest.len == 0 and self.index < self.lines.len) {
                const child = self.lines[self.index];
                if (child.colon == child.text.len and child.text[0] == '&') return error.InvalidYaml;
            }
            const value = if (try self.prepared(line, rest)) |node|
                node
            else if (rest.len != 0)
                (if (rest[0] == '!') try self.taggedBlock(rest, indent, depth, .indentless_sequence) else try self.scalar(rest))
            else if (self.index < self.lines.len and (self.lines[self.index].indent > indent or (self.lines[self.index].indent == indent and sequenceItem(self.lines[self.index].text))))
                try self.block(self.lines[self.index].indent, depth + 1)
            else
                NodeId.null_value;
            if (anchored) |a| try self.saveAnchor(a.name, value);
            return value;
        }

        fn block(self: *Self, indent: usize, depth: usize) anyerror!NodeId {
            if (depth > 100 or self.index >= self.lines.len) return error.InvalidYaml;
            if (self.lines[self.index].indent != indent) {
                self.mark(self.lines[self.index].source_offset);
                return error.InvalidYaml;
            }
            const first = self.lines[self.index].text;
            const sequence = sequenceItem(first);
            if (first[0] == '!' and self.lines[self.index].colon == first.len and self.lines[self.index].literal == .none) {
                self.index += 1;
                return self.taggedBlock(first, indent, depth, .standalone);
            }
            if (first[0] == '&' and self.lines[self.index].colon == first.len) {
                const a = (try anchor(first)).?;
                if (a.rest.len == 0) {
                    self.index += 1;
                    const value = if (self.index < self.lines.len) try self.block(self.lines[self.index].indent, depth + 1) else NodeId.null_value;
                    try self.saveAnchor(a.name, value);
                    return value;
                }
                if (a.rest[0] == '!' and self.lines[self.index].literal == .none) {
                    if (try anchor((try self.tagProperty(a.rest)).rest) != null) return error.InvalidYaml;
                    self.index += 1;
                    const value = try self.taggedBlock(a.rest, indent, depth, .standalone);
                    try self.saveAnchor(a.name, value);
                    return value;
                }
            }
            if (!sequence and !explicitKey(first) and self.lines[self.index].colon == first.len) {
                const line = self.lines[self.index];
                self.index += 1;
                self.mark(line.source_offset);
                const anchored = try anchor(first);
                const rest = if (anchored) |a| a.rest else first;
                const value = if (try self.prepared(line, rest)) |node| node else try self.scalar(rest);
                if (anchored) |a| try self.saveAnchor(a.name, value);
                return value;
            }
            if (sequence) {
                var array: SequenceBuilder = .{};
                while (self.index < self.lines.len and self.lines[self.index].indent == indent) {
                    const line = self.lines[self.index];
                    const text = line.text;
                    self.mark(line.source_offset);
                    // An indentless sequence can share its indentation with sibling mapping keys.
                    if (!sequenceItem(text)) break;
                    self.index += 1;
                    const original_rest = std.mem.trimStart(u8, text[1..], " \t");
                    const anchored = try anchor(original_rest);
                    const rest = if (anchored) |a| a.rest else original_rest;
                    if (rest.len == 0) {
                        const value = if (self.index < self.lines.len and self.lines[self.index].indent > indent)
                            try self.block(self.lines[self.index].indent, depth + 1)
                        else
                            NodeId.null_value;
                        if (anchored) |a| try self.saveAnchor(a.name, value);
                        try array.append(self.scratch, value);
                    } else {
                        // Preparation already scanned the unanchored item's separator.
                        const rest_colon = if (anchored != null)
                            separator(rest, ':')
                        else if (line.colon < text.len)
                            line.colon - (text.len - rest.len)
                        else
                            null;
                        if (rest_colon != null or sequenceItem(rest) or explicitKey(rest)) {
                            // Tabs may separate scalar sequence entries, but may
                            // not supply indentation for a compact block collection.
                            const prefix_len = text.len - original_rest.len;
                            if (containsAny(text[1..prefix_len], "\t")) return error.InvalidYaml;
                            const content_offset = 1 + leadingSpaces(text[1..]);
                            const item = try self.compactBlock(indent, depth, .{ .indent = indent + content_offset, .text = rest, .source_offset = line.source_offset, .colon = rest_colon orelse rest.len, .literal = line.literal });
                            if (anchored) |a| try self.saveAnchor(a.name, item);
                            try array.append(self.scratch, item);
                        } else {
                            const value = if (try self.prepared(line, rest)) |node| node else if (rest[0] == '!') try self.taggedBlock(rest, indent, depth, .indented) else try self.scalar(rest);
                            if (anchored) |a| try self.saveAnchor(a.name, value);
                            try array.append(self.scratch, value);
                            if (self.index < self.lines.len and self.lines[self.index].indent > indent) return error.InvalidYaml;
                        }
                    }
                }
                return array.finish(self.tree);
            }
            var object: Mapping = .{};
            var merge: ?NodeId = null;
            while (self.index < self.lines.len and self.lines[self.index].indent == indent) {
                const line = self.lines[self.index];
                const text = line.text;
                self.mark(line.source_offset);
                if (explicitKey(text)) {
                    try self.explicitMember(&object, &merge, indent, depth);
                    continue;
                }
                if (line.colon == text.len) return error.InvalidYaml;
                const split = line.colon;
                const raw_key = std.mem.trimEnd(u8, text[0..split], " \t");
                const member_key = if (preserve_entries) try self.scalar(raw_key) else try self.key(raw_key);
                const is_merge = !preserve_entries and byte_string.bytesEqual(raw_key, "<<");
                const slot = if (preserve_entries) {} else blk: {
                    if (is_merge and merge != null) return error.InvalidYaml;
                    const slot = if (!is_merge) try object.getOrPut(self.scratch, member_key) else null;
                    if (slot) |entry| if (entry.found_existing) return error.InvalidYaml;
                    break :blk slot;
                };
                const original_rest = std.mem.trimStart(u8, text[split + 1 ..], " \t");
                self.index += 1;
                const properties = original_rest.len > 0 and (original_rest[0] == '&' or original_rest[0] == '!');
                const value = if (properties) try self.blockValue(line, original_rest, indent, depth) else switch (line.literal) {
                    .none => blk: {
                        const node = try self.blockValue(line, original_rest, indent, depth);
                        if (original_rest.len != 0 and self.tree.track_scalar_reads) self.tree.markPlainValue(node, original_rest);
                        break :blk node;
                    },
                    .plain => try self.tree.addPlainString(original_rest),
                    else => @as(NodeId, @fromBackingInt(@backingInt(line.literal) - 2)),
                };
                if (preserve_entries) {
                    try self.appendEntry(&object, member_key, value);
                } else if (is_merge) {
                    merge = value;
                } else slot.?.value_ptr.* = value;
            }
            if (!preserve_entries) if (merge) |value| try self.applyMerge(&object, value);
            return self.finishMapping(&object);
        }
    };
}

test "YAML stream parsing keeps directives and anchors scoped to each document" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = syntax.Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();

    const source = "%TAG !oas! tag:yaml.org,2002:\n---\nx-version: !oas!str &release 007\ncopy: *release\n...\n---\n--- !metadata\nopenapi: 3.1.0\n";
    const root = try parseStream(&tree, source, null, false);
    try std.testing.expectEqualStrings(
        "[{\"x-version\":\"007\",\"copy\":\"007\"},null,{\"openapi\":\"3.1.0\"}]",
        try std.json.Stringify.valueAlloc(arena.allocator(), try tree.materialize(root, arena.allocator()), .{}),
    );
    try std.testing.expectEqual(NodeId.empty_array, try parseStream(&tree, "# no document\n...\n", null, false));
    try std.testing.expectError(error.InvalidYaml, parseStream(&tree, "--- &release latest\n--- *release\n", null, false));
    try std.testing.expectError(error.InvalidYaml, parseStream(&tree, "%TAG !oas! tag:yaml.org,2002:\n--- 1\n--- !oas!str 2\n", null, false));
}

test "YAML stream mappings retain structured keys and repeated entries" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = syntax.Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();

    const source = "? [release,\n   preview]\n: &settings {enabled: true}\n? [release, preview]\n: *settings\n";
    const root = try parseStream(&tree, source, null, true);
    try std.testing.expectEqualStrings(
        "[{\"entries\":[[[\"release\",\"preview\"],{\"entries\":[[\"enabled\",true]]}],[[\"release\",\"preview\"],{\"entries\":[[\"enabled\",true]]}]]}]",
        try std.json.Stringify.valueAlloc(arena.allocator(), try tree.materialize(root, arena.allocator()), .{}),
    );
    try std.testing.expectError(error.InvalidYaml, parseStream(&tree, "[release,\n preview]: stable\n", null, true));
}

test "a standalone scalar header uses its parent collection indentation" {
    try expectParsed("summary:\n    !description\n  >2-\n  A release note.\nopenapi: 3.1.0\n", "{\"summary\":\"A release note.\",\"openapi\":\"3.1.0\"}");
    try expectParsed("examples:\n- !!str\n- value\n", "{\"examples\":[\"\",\"value\"]}");
}

test "keyword identities retain arbitrary names, duplicates and spill boundaries" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    const names = @typeInfo(syntax.Keyword).@"enum".field_names;
    for (names[1..]) |name| {
        for ([_]usize{ 1, MappingBuilder.inline_capacity, MappingBuilder.inline_capacity + 1, 17 }) |count| {
            var source: std.ArrayList(u8) = .empty;
            try source.appendSlice(allocator, name);
            try source.appendSlice(allocator, ": first\n");
            for (1..count) |i| {
                try source.appendSlice(allocator, try allocator.print("unknown{d}: value\n", .{i}));
            }
            var tree = syntax.Document.init(allocator, std.testing.allocator);
            defer tree.releaseScratch();
            const root = try parseDocument(&tree, source.items, null);
            try std.testing.expectEqual(count, tree.object(root).count());
            var entries = tree.object(root).iterator();
            while (entries.next()) |entry| {
                try std.testing.expectEqual(syntax.keyword(entry.key_ptr.*), entry.keyword);
            }
            try source.appendSlice(allocator, try allocator.print("'{s}': second\n", .{name}));
            try std.testing.expectError(error.InvalidYaml, parse(allocator, source.items));
        }
    }
    try expectParsed("type: one\nType: two\nTYPE: three\n", "{\"type\":\"one\",\"Type\":\"two\",\"TYPE\":\"three\"}");
    try std.testing.expectError(error.InvalidYaml, parse(allocator, "type: first\n\"\\u0074ype\": second\n"));
}

test "scalar documents and nested scalar blocks retain JSON values" {
    const documents = [_][]const u8{ "null", "true", "false", "-73", "2.125", "\"robotics\"", "\"a:b#c\"", "[3,\"robotics\",false]", "{\"paths\":{}}" };
    for (documents) |json| {
        try expectParsed(json, json);
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        try expectParsed(try allocator.print("   {s}\n", .{json}), json);
        try expectParsed(try allocator.print("schema:\n    {s}\n", .{json}), try allocator.print("{{\"schema\":{s}}}", .{json}));
    }
    try expectParsed("service catalog\ncontains endpoints\n", "\"service catalog contains endpoints\"");
    try expectParsed("summary:\n  Lists active\n  deployments.\n", "{\"summary\":\"Lists active deployments.\"}");
    try expectParsed("'department\ncode'\n", "\"department code\"");
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "schema: \"broken\nunindented\"\n"));
}

test "flow entries preserve pairs and reject empty entries and trailing tokens" {
    try expectParsed("formats: [json: {type: string}, binary, ? disabled]\n", "{\"formats\":[{\"json\":{\"type\":\"string\"}},\"binary\",{\"disabled\":null}]}");
    try expectParsed("settings: {enabled, ? disabled, endpoint: https://example.invalid/v2#part}\n", "{\"settings\":{\"enabled\":null,\"disabled\":null,\"endpoint\":\"https://example.invalid/v2#part\"}}");
    const tokens = [_][]const u8{ "7", "false", "schema#part", "[2, 9]", "{type: string}", "'literal, : ]'" };
    const json = [_][]const u8{ "7", "false", "\"schema#part\"", "[2,9]", "{\"type\":\"string\"}", "\"literal, : ]\"" };
    for (1..tokens.len + 1) |count| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        const contents = try std.mem.join(allocator, ", ", tokens[0..count]);
        const source = try allocator.print("choices: [{s},]\n", .{contents});
        const expected = try allocator.print("{{\"choices\":[{s}]}}", .{try std.mem.join(allocator, ",", json[0..count])});
        try expectParsed(source, expected);
        for ([_][]const u8{
            try allocator.print("choices: [, {s}]\n", .{contents}),
            try allocator.print("choices: [{s},,]\n", .{contents}),
            try allocator.print("choices: [{s}]]\n", .{contents}),
        }) |invalid| try std.testing.expectError(error.InvalidYaml, parse(allocator, invalid));
    }
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "schema: {name: example other: false}", "schema: ['closed' extra]", "schema: [#misplaced]", "schema: [*unknown]" }) |invalid| {
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), invalid));
    }
}

test "scalar folding preserves content whitespace independently of indentation and EOF" {
    for ([_]u8{ '|', '>' }) |style| for ([_][]const u8{ "", "-", "+" }) |chomp| {
        for (1..7) |indent| {
            var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
            defer arena.deinit();
            const allocator = arena.allocator();
            const prefix = try allocator.alloc(u8, indent);
            @memset(prefix, ' ');
            const source = try allocator.print("note: {c}{s}{d}\n{s}Status\n{s}  \n{s}Ready", .{ style, chomp, indent, prefix, prefix, prefix });
            const ending = if (byte_string.bytesEqual(chomp, "-")) "" else "\\n";
            const expected = try allocator.print("{{\"note\":\"Status\\n  \\nReady{s}\"}}", .{ending});
            try expectParsed(source, expected);
        }
    };
    try expectParsed("summary: \"Fetch\tdeployments\"\n", "{\"summary\":\"Fetch\\tdeployments\"}");
    try expectParsed("summary: \"Fetch\\\tdeployments\"\n", "{\"summary\":\"Fetch\\tdeployments\"}");
    try expectParsed("summary: \"Fetch\n  \t  \n  deployments\"\n", "{\"summary\":\"Fetch\\ndeployments\"}");
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "--- document", "... document" }) |marker| {
        const source = try arena.allocator().print("\"description\n{s}\ncontinued\"\n", .{marker});
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), source));
    }
}

test "explicit string keys and separate anchor properties compose with ordinary mappings" {
    try expectParsed("? title\n: Inventory\npaths: {}\n? version\n: '4.2'\n", "{\"title\":\"Inventory\",\"paths\":{},\"version\":\"4.2\"}");
    try expectParsed("metadata:\n  ? |\n    release\n  : current\n  ? retired\n  active: true\n", "{\"metadata\":{\"release\\n\":\"current\",\"retired\":null,\"active\":true}}");
    try expectParsed("? categories\n: - current\n  - archived\n", "{\"categories\":[\"current\",\"archived\"]}");
    try expectParsed("&document\npaths: {}\ninfo: {title: Inventory}\n", "{\"paths\":{},\"info\":{\"title\":\"Inventory\"}}");
    try expectParsed("defaults:\n  &settings\n  active: true\ncopy: *settings\n", "{\"defaults\":{\"active\":true},\"copy\":{\"active\":true}}");
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "? title\n: first\ntitle: second\n", "?\tlabel\n: wrong\n", "defaults: &outer\n  &inner value\n", "value: &outer &inner content\n", "value: &outer *missing\n" }) |invalid| {
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), invalid));
    }
}

test "core tags retain JSON types across inline and block property placement" {
    const tags = [_][]const u8{ "str", "int", "float", "bool", "null", "seq", "map" };
    const bodies = [_][]const u8{ "0019", "42", "3.75", "False", "~", "[5, false]", "{type: object}" };
    const expected = [_][]const u8{ "\"0019\"", "42", "3.75", "false", "null", "[5,false]", "{\"type\":\"object\"}" };
    for (tags, bodies, expected) |tag, body, json| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        for ([_][]const u8{ try allocator.print("!!{s}", .{tag}), try allocator.print("!<tag:yaml.org,2002:{s}>", .{tag}) }) |property| {
            try expectParsed(try allocator.print("value: {s} {s}\n", .{ property, body }), try allocator.print("{{\"value\":{s}}}", .{json}));
            try expectParsed(try allocator.print("{s}\n  {s}\n", .{ property, body }), json);
            try expectParsed(try allocator.print("value: {s}\n  {s}\n", .{ property, body }), try allocator.print("{{\"value\":{s}}}", .{json}));
        }
    }
    try expectParsed("specification: !!map\n  paths: {}\n  formats: !!seq\n  - !!str false\n  - !!int '7'\n", "{\"specification\":{\"paths\":{},\"formats\":[\"false\",7]}}");
    try expectParsed("summary: !!str |\n  Deployment records.\n", "{\"summary\":\"Deployment records.\\n\"}");
    try expectParsed("label: !!str &release 003\nalias: *release\n", "{\"label\":\"003\",\"alias\":\"003\"}");
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "value: !!int 3.75", "value: !!bool pending", "value: !!map [3]", "value: !!seq {readOnly: false}", "value: !!null active" }) |invalid| {
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), invalid));
    }
}

test "tag and anchor ordering preserves prepared block scalars and aliases" {
    for ([_][]const u8{ "!!str &record", "&record !!str" }) |properties| {
        for ([_]u8{ '|', '>' }) |style| {
            var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
            defer arena.deinit();
            const allocator = arena.allocator();
            const source = try allocator.print("summary: {s} {c}-\n  Deployment\n  records\nalias: *record\n", .{ properties, style });
            const value = if (style == '|') "Deployment\\nrecords" else "Deployment records";
            const expected = try allocator.print("{{\"summary\":\"{s}\",\"alias\":\"{s}\"}}", .{ value, value });
            try expectParsed(source, expected);
            try expectParsed(try allocator.print("summary:\n  {s} {c}-\n    Deployment\n    records\nalias: *record\n", .{ properties, style }), expected);
            try expectParsed(try allocator.print("- {s} {c}-\n  Deployment\n  records\n- *record\n", .{ properties, style }), try allocator.print("[\"{s}\",\"{s}\"]", .{ value, value }));
            try expectParsed(try allocator.print("{s} {c}-\n  Deployment\n  records\n", .{ properties, style }), try allocator.print("\"{s}\"", .{value}));
        }
    }
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "!!str &one &two pending", "!!str *missing", "!!str !!str pending" }) |properties| {
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), try arena.allocator().print("value: {s}\n", .{properties})));
    }
}

test "multiline flow formatting preserves scalar values, quote contexts and comments" {
    for (2..7) |indent| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        const prefix = try allocator.alloc(u8, indent);
        @memset(prefix, ' ');
        for ([_][]const u8{ "\n", "\r\n" }) |eol| {
            const source = try allocator.print("formats: [\n{s}{{name: \"resource\n{s} bytes\", details: 'literal ]\n{s} # text'}}, # metadata\n{s}{{\"header\n{s} values\": !!seq [3, false]}},\n{s}enabled: true,\n]\n", .{ prefix, prefix, prefix, prefix, prefix, prefix });
            const formatted = if (eol.len == 1) source else try std.mem.replaceOwned(u8, allocator, source, "\n", eol);
            try expectParsed(formatted, "{\"formats\":[{\"name\":\"resource bytes\",\"details\":\"literal ] # text\"},{\"header values\":[3,false]},{\"enabled\":true}]}");
        }
    }
    try expectParsed("%DOCUMENTATION https://example.invalid/spec\n%YAML 1.2\n---\npaths: {}\n", "{\"paths\":{}}");
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "options: [\nactive,\n  disabled\n]\n", "options: [\n  resource\n  # ends the scalar\n  bytes\n]\n", "%DOCUMENTATION current\npaths: {}\n" }) |invalid| {
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), invalid));
    }
}

test "separator tabs preserve scalar values without supplying block indentation" {
    for (1..6) |indent| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        const prefix = try allocator.alloc(u8, indent);
        @memset(prefix, ' ');
        try expectParsed(try allocator.print("summary:\n{s}\tRequest metadata\n", .{prefix}), "{\"summary\":\"Request metadata\"}");
        try expectParsed(try allocator.print("summary:\n{s}\tRequest metadata\n{s}for the response\n", .{ prefix, prefix }), "{\"summary\":\"Request metadata for the response\"}");
        try std.testing.expectError(error.InvalidYaml, parse(allocator, try allocator.print("summary: |{d}\n\t\n", .{indent})));
    }
    try expectParsed("\t{paths: {}, info: {title: Catalog}}\n", "{\"paths\":{},\"info\":{\"title\":\"Catalog\"}}");
}

test "flow nesting is bounded before stack exhaustion and does not leak parser state" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    for ([_]usize{ 12, 75, 101, 900 }) |depth| {
        const source = try allocator.alloc(u8, depth * 2 + 1);
        @memset(source[0..depth], '[');
        source[depth] = '3';
        @memset(source[depth + 1 ..], ']');
        if (depth <= 100) _ = try parse(allocator, source) else try std.testing.expectError(error.InvalidYaml, parse(allocator, source));
    }
    try expectParsed("responses: {default: {description: OK}}\n", "{\"responses\":{\"default\":{\"description\":\"OK\"}}}");
}

test "line lookahead retains blank lines, comments and unterminated final lines" {
    const input = "first: one\n  two\n\n  three\n\n# comment\nnext: done";
    const expected = "{\"first\":\"one two\\nthree\",\"next\":\"done\"}";
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{ "\n", "\r\n" }) |newline| {
        const converted = try std.mem.replaceOwned(u8, arena.allocator(), input, "\n", newline);
        for ([_][]const u8{ "", "\xef\xbb\xbf" }) |bom| {
            for ([_][]const u8{ "", newline }) |ending| {
                try expectParsed(try arena.allocator().print("{s}{s}{s}", .{ bom, converted, ending }), expected);
            }
        }
    }
    for ([_][]const u8{ "", "\n", "\r\n", "\xef\xbb\xbf", "   \n\n" }) |empty| {
        try std.testing.expect((try parse(arena.allocator(), empty)) == .null);
    }
}

test "line lookahead retains adjacent block scalars and EOF chomping" {
    try expectParsed("literal: |+\n  one\n\nfolded: >-\n  two\n  three\nlast: |\n  four", "{\"literal\":\"one\\n\\n\",\"folded\":\"two three\",\"last\":\"four\\n\"}");
    try expectParsed("literal: |+\n  one\n\nfolded: >-\n  two\n  three\nlast: |\n  four\n", "{\"literal\":\"one\\n\\n\",\"folded\":\"two three\",\"last\":\"four\\n\"}");
    try expectParsed("empty: |\nnext: >+\n\n", "{\"empty\":\"\",\"next\":\"\\n\"}");
}

test "prepared literal identities survive reservation, borrowing and aliases" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    var source: std.ArrayList(u8) = .empty;
    try source.appendSlice(allocator, "base: &base |-\n  root\nitems:\n");
    for (0..512) |i| {
        try source.appendSlice(allocator, try allocator.print("  - note: |-\n      value-{d}\n    alias: *base\n", .{i}));
    }
    for ([_]bool{ false, true }) |large| {
        if (large) for (0..10000) |_| try source.appendSlice(allocator, "# padding\n");
        const value = try parse(allocator, source.items);
        try std.testing.expectEqualStrings("root", value.object.get("base").?.string);
        const items = value.object.get("items").?.array.items;
        try std.testing.expectEqual(@as(usize, 512), items.len);
        for (items, 0..) |item, i| {
            try std.testing.expectEqualStrings(try allocator.print("value-{d}", .{i}), item.object.get("note").?.string);
            try std.testing.expectEqualStrings("root", item.object.get("alias").?.string);
        }
    }
}

test "compact child parsers restore borrowed lines through nested siblings and aliases" {
    const input = "items:\n  - name: first\n    child:\n      - - value: deep\n          ready: true\n        - value: sibling\n  - &second name: second\n    note: 'two\n      lines'\ncopy: *second\nafter: done\n";
    try expectParsed(input, "{\"items\":[{\"name\":\"first\",\"child\":[[{\"value\":\"deep\",\"ready\":true},{\"value\":\"sibling\"}]]},{\"name\":\"second\",\"note\":\"two lines\"}],\"copy\":{\"name\":\"second\",\"note\":\"two lines\"},\"after\":\"done\"}");
}

test "compact child parsers restore borrowed lines after failure" {
    const child_lines = [_]Line{
        .{ .indent = 0, .text = "- name: first", .source_offset = 0, .colon = 6 },
        .{ .indent = 2, .text = "name: duplicate", .source_offset = 16, .colon = 4 },
    };
    var lines = child_lines;
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = syntax.Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    var anchors: ObjectBuilder = .empty;
    var parser = Parser(false){ .tree = &tree, .allocator = arena.allocator(), .scratch = tree.scratch_arena.allocator(), .lines = &lines, .anchors = &anchors, .source = "", .error_offset = null, .origins = null };
    try std.testing.expectError(error.InvalidYaml, parser.block(0, 0));
    try std.testing.expectEqualDeep(child_lines, lines);
}

test "inline mapping storage preserves duplicates and merges across spill boundaries" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    for ([_]usize{ 7, 8, 9, 15, 16, 17, 33 }) |count| {
        var block_source: std.ArrayList(u8) = .empty;
        var flow_source: std.ArrayList(u8) = .empty;
        try flow_source.appendSlice(allocator, "{ ");
        for (0..count) |i| {
            const pair = try allocator.print("key{d}: {d}", .{ i, i });
            try block_source.appendSlice(allocator, pair);
            try block_source.append(allocator, '\n');
            if (i > 0) try flow_source.appendSlice(allocator, ", ");
            try flow_source.appendSlice(allocator, pair);
        }
        try flow_source.appendSlice(allocator, " }");
        for ([_][]const u8{ block_source.items, flow_source.items }) |source| {
            const value = try parse(allocator, source);
            try std.testing.expectEqual(count, value.object.count());
            for (value.object.values(), 0..) |item, i| try std.testing.expectEqual(@as(i64, @intCast(i)), item.integer);
        }
        const duplicate = try allocator.print("{s}key0: 99\n", .{block_source.items});
        try std.testing.expectError(error.InvalidYaml, parse(allocator, duplicate));
        const flow_duplicate = try allocator.print("{s}, key0: 99 }}", .{flow_source.items[0 .. flow_source.items.len - 2]});
        try std.testing.expectError(error.InvalidYaml, parse(allocator, flow_duplicate));
        const merged = try allocator.print("base: &base\n{s}child:\n  key0: 99\n  <<: *base\n", .{blk: {
            var indented: std.ArrayList(u8) = .empty;
            var lines = std.mem.splitScalar(u8, block_source.items, '\n');
            while (lines.next()) |line| if (line.len > 0) {
                try indented.appendSlice(allocator, "  ");
                try indented.appendSlice(allocator, line);
                try indented.append(allocator, '\n');
            };
            break :blk indented.items;
        }});
        const value = try parse(allocator, merged);
        const child = value.object.get("child").?.object;
        try std.testing.expectEqual(count, child.count());
        try std.testing.expectEqual(@as(i64, 99), child.get("key0").?.integer);
    }
}

test "inline sequences preserve order across stack and spill boundaries" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    for ([_]usize{ 0, 1, 7, 8, 9, 16, 17, 33 }) |count| {
        var flow: std.ArrayList(u8) = .empty;
        var block: std.ArrayList(u8) = .empty;
        try flow.appendSlice(allocator, "values: [");
        try block.appendSlice(allocator, "values:\n");
        for (0..count) |i| {
            if (i != 0) try flow.append(allocator, ',');
            try flow.appendSlice(allocator, try allocator.print("{d}", .{i}));
            try block.appendSlice(allocator, try allocator.print("  - {d}\n", .{i}));
        }
        try flow.appendSlice(allocator, "]\n");
        if (count == 0) {
            block.clearRetainingCapacity();
            try block.appendSlice(allocator, "values: []\n");
        }
        for ([_][]const u8{ flow.items, block.items }) |source| {
            const parsed = try parse(allocator, source);
            const values = parsed.object.get("values").?.array.items;
            try std.testing.expectEqual(count, values.len);
            for (values, 0..) |value, i| try std.testing.expectEqual(@as(i64, @intCast(i)), value.integer);
        }
    }
}

test "inline sequence spills recover from allocation failures and retain aliases" {
    const Check = struct {
        fn run(allocator: Allocator) !void {
            var arena = std.heap.ArenaAllocator.init(allocator);
            defer arena.deinit();
            const value = try parse(arena.allocator(), "base: &base [0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]\nvalues: [*base,*base,*base,*base,*base,*base,*base,*base,*base]\n");
            const values = value.object.get("values").?.array.items;
            try std.testing.expectEqual(@as(usize, 9), values.len);
            for (values) |entry| {
                try std.testing.expectEqual(@as(usize, 17), entry.array.items.len);
                try std.testing.expectEqual(@as(i64, 16), entry.array.items[16].integer);
            }
        }
    };
    try std.testing.checkAllAllocationFailures(std.testing.allocator, Check.run, .{});
}

test "compact anchored mappings retain separators after quoted keys" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "items:\n  - &entry 'a,b:#': \"x # [y]: z\"\n    plain: don't 'hide' # comment\ncopy: *entry\n");
    const item = value.object.get("items").?.array.items[0].object;
    try std.testing.expectEqualStrings("x # [y]: z", item.get("a,b:#").?.string);
    try std.testing.expectEqualStrings("don't 'hide'", item.get("plain").?.string);
    try std.testing.expectEqualStrings("x # [y]: z", value.object.get("copy").?.object.get("a,b:#").?.string);
}

test "cached scalar slices retain anchored collections, folds and whitespace-only lines" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "key: &a cached\r\nalias: *a\r\ncompact:\r\n  - &b name: value\r\n    next: done\r\ncopy: *b\r\nliteral: |\r\n  text\r\nfolded: plain\r\n  continuation\r\nblank:    \r\n     \r\nnext: ok\r\n");
    try std.testing.expectEqualStrings("cached", value.object.get("key").?.string);
    try std.testing.expectEqualStrings("cached", value.object.get("alias").?.string);
    const compact = value.object.get("compact").?.array.items[0].object;
    try std.testing.expectEqualStrings("value", compact.get("name").?.string);
    try std.testing.expectEqualStrings("done", compact.get("next").?.string);
    try std.testing.expectEqualStrings("value", value.object.get("copy").?.object.get("name").?.string);
    try std.testing.expectEqualStrings("text\n", value.object.get("literal").?.string);
    try std.testing.expectEqualStrings("plain continuation", value.object.get("folded").?.string);
    try std.testing.expect(value.object.get("blank").? == .null);
    try std.testing.expectEqualStrings("ok", value.object.get("next").?.string);
}

test "document markers do not strip comments a second time after token contexts change" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var offset: usize = 99;
    try std.testing.expectError(error.InvalidYaml, parseLocated(arena.allocator(), "--- \t&a\",\t\"[-&&&:\t#,&,-:{ ]&&\\:-& ,:-,{& ']-:\\&&:&\n", &offset));
    try std.testing.expectEqual(@as(usize, 0), offset);
}

test "tabs separate mapping values and flow entries without becoming indentation" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "root:\n  values:\t[one,\n    two\t# comment\n  ]\n  nested:\t{key:\tvalue}\n  scalar:\tcat\t# comment\n  quoted: \"cat\\t# value\"\n");
    const root = value.object.get("root").?.object;
    const values = root.get("values").?.array.items;
    try std.testing.expectEqualStrings("two", values[1].string);
    try std.testing.expectEqualStrings("value", root.get("nested").?.object.get("key").?.string);
    try std.testing.expectEqualStrings("cat", root.get("scalar").?.string);
    try std.testing.expectEqualStrings("cat\t# value", root.get("quoted").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "root:\n\tkey: value\n"));
}

test "tabs separate sequence scalars and document markers" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "---\t\nvalues:\n-\tcat\n-\t'dog'\n-\ttrue\nother:\n  -\t42\n");
    const values = value.object.get("values").?.array.items;
    try std.testing.expectEqualStrings("cat", values[0].string);
    try std.testing.expectEqualStrings("dog", values[1].string);
    try std.testing.expect(values[2].bool);
    try std.testing.expectEqual(@as(i64, 42), value.object.get("other").?.array.items[0].integer);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "values:\n  -\tname: id\n    in: path\n"));
}

test "block sequences, flow sequences, and quoted strings" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(),
        \\parameters:
        \\  - name: id
        \\    in: path
        \\    required: true
        \\required: [id, 'display name']
    );
    const params = value.object.get("parameters").?.array;
    try std.testing.expectEqualStrings("id", params.items[0].object.get("name").?.string);
    try std.testing.expect(params.items[0].object.get("required").?.bool);
    try std.testing.expectEqualStrings("display name", value.object.get("required").?.array.items[1].string);
}

test "root flow collections accept multiline YAML and reject trailing content" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const object = try parse(arena.allocator(), "{\n  openapi: 3.1.0,\n  paths: {'/ping': {get: {}}}\n}\n");
    try std.testing.expectEqualStrings("3.1.0", object.object.get("openapi").?.string);
    try std.testing.expect(object.object.get("paths").?.object.contains("/ping"));
    const array = try parse(arena.allocator(), "[one, two]\n");
    try std.testing.expectEqualStrings("two", array.array.items[1].string);
    const inline_start = try parse(arena.allocator(), "%YAML 1.2\n--- {openapi: 3.1.0, paths: {}}\n");
    try std.testing.expectEqualStrings("3.1.0", inline_start.object.get("openapi").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "--- openapi: 3.1.0\npaths: {}\n"));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "{}\nextra: true\n"));
}

test "indentless sequences in mappings end at the next key" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "parameters:\n- name: id\n  in: path\n- name: limit\n  in: query\nrequired:\n- id\nnext: value\n");
    try std.testing.expectEqual(@as(usize, 2), value.object.get("parameters").?.array.items.len);
    try std.testing.expectEqualStrings("limit", value.object.get("parameters").?.array.items[1].object.get("name").?.string);
    try std.testing.expectEqualStrings("id", value.object.get("required").?.array.items[0].string);
    try std.testing.expectEqualStrings("value", value.object.get("next").?.string);
}

test "compact mapping items preserve indentation after the sequence marker" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "parameters:\n-   name: id\n    in: path\n    required: true\n- name: q\n  in: query\n");
    const params = value.object.get("parameters").?.array.items;
    try std.testing.expectEqualStrings("id", params[0].object.get("name").?.string);
    try std.testing.expectEqualStrings("path", params[0].object.get("in").?.string);
    try std.testing.expect(params[0].object.get("required").?.bool);
    try std.testing.expectEqualStrings("query", params[1].object.get("in").?.string);
}

test "multiline quoted scalars fold lines and preserve paragraphs" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "first: 'hello\n  world'\nsecond: \"hello\n\n  world\" # comment\nthird: \"joined\\\n  words\"\n");
    try std.testing.expectEqualStrings("hello world", value.object.get("first").?.string);
    try std.testing.expectEqualStrings("hello\nworld", value.object.get("second").?.string);
    try std.testing.expectEqualStrings("joinedwords", value.object.get("third").?.string);
}

test "continued quoted scalars preserve escapes across folded line breaks" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const source =
        \\double: "a\
        \\  \\\
        \\  \"b
        \\
        \\  c" # trailing comment
        \\single: 'a''
        \\  ''b''
        \\  c'
    ;
    const value = try parse(arena.allocator(), source);
    try std.testing.expectEqualStrings("a\\\"b\nc", value.object.get("double").?.string);
    try std.testing.expectEqualStrings("a' 'b' c", value.object.get("single").?.string);
}

test "explicit string tags preserve plain and quoted scalars" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "values: [!!str true, !!str 1.0, !!str null, !!str 'a,b', !!str]\n");
    const items = value.object.get("values").?.array.items;
    for ([_][]const u8{ "true", "1.0", "null", "a,b", "" }, 0..) |expected, i| {
        try std.testing.expectEqualStrings(expected, items[i].string);
    }
}

test "empty sequence entries are null and may have anchors" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "values:\n- cat\n- &empty\n- *empty\n-\nnext: value\n");
    const items = value.object.get("values").?.array.items;
    try std.testing.expectEqual(@as(usize, 4), items.len);
    try std.testing.expectEqualStrings("cat", items[0].string);
    try std.testing.expect(items[1] == .null and items[2] == .null and items[3] == .null);
    try std.testing.expectEqualStrings("value", value.object.get("next").?.string);
}

test "compact nested sequences contain values and mappings" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "items:\n- - one\n  - two\n- - name: cat\n    count: 2\n  - name: dog\n    count: 3\nnext: ok\n");
    const outer = value.object.get("items").?.array.items;
    try std.testing.expectEqualStrings("two", outer[0].array.items[1].string);
    try std.testing.expectEqualStrings("dog", outer[1].array.items[1].object.get("name").?.string);
    try std.testing.expectEqualStrings("ok", value.object.get("next").?.string);
}

test "multiline plain scalars fold lines and retain paragraph breaks" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const source = "description: first\n  second\n\n  third\nitems:\n- a longer\n  value\n- name: first\n    second\n  other: value\nnext: done\n";
    const value = try parse(arena.allocator(), source);
    try std.testing.expectEqualStrings("first second\nthird", value.object.get("description").?.string);
    const items = value.object.get("items").?.array.items;
    try std.testing.expectEqualStrings("a longer value", items[0].string);
    try std.testing.expectEqualStrings("first second", items[1].object.get("name").?.string);
    try std.testing.expectEqualStrings("value", items[1].object.get("other").?.string);
    try std.testing.expectEqualStrings("done", value.object.get("next").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "x: first # comment\n  second\n"));
}

test "YAML core numeric, boolean and null scalars" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "numbers: [+5, -3, 0x10, 0o10, .5, 2., 1e2, 01, '0x10', 0xhello]\nbooleans: [True, FALSE, NULL]\n");
    const numbers = value.object.get("numbers").?.array.items;
    try std.testing.expectEqual(@as(i64, 5), numbers[0].integer);
    try std.testing.expectEqual(@as(i64, -3), numbers[1].integer);
    try std.testing.expectEqual(@as(i64, 16), numbers[2].integer);
    try std.testing.expectEqual(@as(i64, 8), numbers[3].integer);
    try std.testing.expectEqualStrings("0.5", numbers[4].number_string);
    try std.testing.expectEqualStrings("2.0", numbers[5].number_string);
    try std.testing.expectEqualStrings("1e2", numbers[6].number_string);
    try std.testing.expectEqual(@as(i64, 1), numbers[7].integer);
    try std.testing.expectEqualStrings("0x10", numbers[8].string);
    try std.testing.expectEqualStrings("0xhello", numbers[9].string);
    const booleans = value.object.get("booleans").?.array.items;
    try std.testing.expect(booleans[0].bool and !booleans[1].bool and booleans[2] == .null);
}

test "plain scalar classification preserves exact atoms and identifier keys" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    const cases = [_]struct { []const u8, NodeId }{
        .{ "null", .null_value },   .{ "Null", .null_value },   .{ "NULL", .null_value },
        .{ "true", .true_value },   .{ "True", .true_value },   .{ "TRUE", .true_value },
        .{ "false", .false_value }, .{ "False", .false_value }, .{ "FALSE", .false_value },
    };
    for (cases) |case| {
        const word = case[0];
        const expected = case[1];
        const value = try parse(allocator, try allocator.print("values: [{s}, &a {s}, *a, '{s}', !!str {s}]\n", .{ word, word, word, word }));
        const items = value.object.get("values").?.array.items;
        for (items[0..3]) |item| switch (expected) {
            .null_value => try std.testing.expect(item == .null),
            .true_value, .false_value => try std.testing.expectEqual(expected == .true_value, item.bool),
            else => unreachable,
        };
        try std.testing.expectEqualStrings(word, items[3].string);
        try std.testing.expectEqualStrings(word, items[4].string);
        try std.testing.expectError(error.UnsupportedYaml, parse(allocator, try allocator.print("{s}: value\n", .{word})));
        const quoted = try parse(allocator, try allocator.print("'{s}': value\n", .{word}));
        try std.testing.expectEqualStrings("value", quoted.object.get(word).?.string);
    }
    for ([_][]const u8{ "nULL", "tRUE", "fALSE", "nulls", "truex", "falsehood", "n", "t", "f", "none", "time", "field", "NaN", "Infinity", "yes", "off", "true false", "$ref", "_name", "/users" }) |word| {
        const value = try parse(allocator, try allocator.print("{s}: {s}\n", .{ word, word }));
        try std.testing.expectEqualStrings(word, value.object.get(word).?.string);
    }
}

test "quotes inside plain scalars do not hide separators or comments" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "values: [don't, can\"t, 'a,b', \"c,d\", &anchor 'e,f', *anchor]\nplain: dog's name # comment\nquoted: 'a # b' # comment\n");
    const items = value.object.get("values").?.array.items;
    try std.testing.expectEqual(@as(usize, 6), items.len);
    try std.testing.expectEqualStrings("don't", items[0].string);
    try std.testing.expectEqualStrings("can\"t", items[1].string);
    try std.testing.expectEqualStrings("a,b", items[2].string);
    try std.testing.expectEqualStrings("c,d", items[3].string);
    try std.testing.expectEqualStrings("e,f", items[4].string);
    try std.testing.expectEqualStrings("e,f", items[5].string);
    try std.testing.expectEqualStrings("dog's name", value.object.get("plain").?.string);
    try std.testing.expectEqualStrings("a # b", value.object.get("quoted").?.string);
}

test "double quoted decoding retains Unicode boundaries and surrogate pairs" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    for ([_]u21{ 0, 1, 0x7f, 0x80, 0x7ff, 0x800, 0xd7ff, 0xe000, 0xffff, 0x10000, 0x10ffff }) |codepoint| {
        const source = try allocator.print("value: \"before\\U{x:0>8}after\"\n", .{codepoint});
        var utf8: [4]u8 = undefined;
        const length = try std.unicode.utf8Encode(codepoint, &utf8);
        const expected = try allocator.print("before{s}after", .{utf8[0..length]});
        const value = try parse(allocator, source);
        try std.testing.expectEqualStrings(expected, value.object.get("value").?.string);
    }
    try expectParsed("value: \"\\uD800\\uDC00\\uDBFF\\uDFFF\\u732b\"\n", "{\"value\":\"𐀀􏿿猫\"}");
    try expectParsed("value: \"\\L\\P\\N\\_\\L\\P\"\n", "{\"value\":\"\xe2\x80\xa8\xe2\x80\xa9\xc2\x85\xc2\xa0\xe2\x80\xa8\xe2\x80\xa9\"}");
    try expectParsed("value: \"\\x22\\x5c\\x00\"\n", "{\"value\":\"\\\"\\\\\\u0000\"}");
}

test "double quoted decoding rejects malformed escapes and raw controls" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    for ([_][]const u8{
        "\\uD800", "\\uDC00", "\\uD800x", "\\uD800\\u0041", "\\uD800\\U0000DC00", "\\uDBFF\\uDBFF",
        "\\u000",  "\\u00GG", "\\u+001",  "\\U00110000",    "\\U0000D800",        "\\UFFFFFFFF",
        "\\xGG",   "\\x1",    "\\q",      "a\x01b",         "a\x00b",             "a\\n\xff",
    }) |invalid| {
        const source = try arena.allocator().print("value: \"{s}\"\n", .{invalid});
        try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), source));
    }
}

test "double quoted decoding preserves origins and handles allocation failures" {
    const Check = struct {
        fn run(allocator: Allocator) !void {
            var arena = std.heap.ArenaAllocator.init(allocator);
            defer arena.deinit();
            var tree = syntax.Document.init(arena.allocator(), allocator);
            defer tree.releaseScratch();
            const source = "value: \"before\\n\\uD83D\\uDE00\\Lafter\"\n";
            const root = try parseDocument(&tree, source, null);
            const value = tree.string(tree.field(root, "value").?);
            try std.testing.expectEqualStrings("before\n😀\xe2\x80\xa8after", value);
            try std.testing.expectEqual(Origin{ .start = 8, .len = source.len - 10 }, tree.origin(value).?);
        }
    };
    try std.testing.checkAllAllocationFailures(std.testing.allocator, Check.run, .{});
}

test "double quoted scalars support YAML escapes" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(),
        \\text: "\x41\x22\x5c\U0001F408\_\N\L\P\e\0\ \/"
    );
    try std.testing.expectEqualStrings("A\"\\🐈\u{00a0}\u{0085}\u{2028}\u{2029}\x1b\x00 /", value.object.get("text").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: \"\\xG0\""));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: \"\\U00110000\""));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: \"\\q\""));
}

test "unknown aliases, invalid merges and duplicate keys fail" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: *missing"));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "base: &id value\na: {<<: *id}"));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: first\na: second"));
}

test "merge keys preserve explicit keys and prioritize earlier mappings" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "first: &one {a: 1, b: 2}\nsecond: &two {a: 9, c: 3}\nblock:\n  <<: [*one, *two]\n  b: 7\nflow: {a: 5, <<: [*one, *two]}\nliteral: {'<<': value}\n");
    const block = value.object.get("block").?.object;
    try std.testing.expectEqual(@as(i64, 1), block.get("a").?.integer);
    try std.testing.expectEqual(@as(i64, 7), block.get("b").?.integer);
    try std.testing.expectEqual(@as(i64, 3), block.get("c").?.integer);
    try std.testing.expectEqual(@as(i64, 5), value.object.get("flow").?.object.get("a").?.integer);
    try std.testing.expectEqualStrings("value", value.object.get("literal").?.object.get("<<").?.string);
}

test "anchors share scalar, flow and block values" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "a: &name cat\nb: *name\nbase: &pet\n  type: object\n  properties: {name: {type: string}}\ncopy: *pet\nitems:\n  - &item {type: integer}\n  - *item\ndescription: &text |\n  hello\ncopyText: *text\n");
    try std.testing.expectEqualStrings("cat", value.object.get("b").?.string);
    try std.testing.expectEqualStrings("object", value.object.get("copy").?.object.get("type").?.string);
    const items = value.object.get("items").?.array.items;
    try std.testing.expectEqualStrings("integer", items[1].object.get("type").?.string);
    try std.testing.expectEqualStrings("hello\n", value.object.get("copyText").?.string);
}

test "flow mappings support nested sequences and mappings" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "schema: {type: object, properties: {name: {type: string}}, required: [name]}");
    const schema_value = value.object.get("schema").?;
    try std.testing.expectEqualStrings("string", schema_value.object.get("properties").?.object.get("name").?.object.get("type").?.string);
    try std.testing.expectEqualStrings("name", schema_value.object.get("required").?.array.items[0].string);
}

test "multiline flow collections combine nested values and comments" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "schema: {\n  type: object, # comment\n  properties: {\n    name: {type: string},\n    count: {type: integer}\n  },\n  required: [\n    name,\n    count\n  ]\n}\nnext: value\n");
    const schema_value = value.object.get("schema").?.object;
    try std.testing.expectEqualStrings("integer", schema_value.get("properties").?.object.get("count").?.object.get("type").?.string);
    try std.testing.expectEqualStrings("count", schema_value.get("required").?.array.items[1].string);
    try std.testing.expectEqualStrings("value", value.object.get("next").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "values: [one,\n  two\n"));
}

test "large multiline flow collections retain all entries" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var source: std.ArrayList(u8) = .empty;
    try source.appendSlice(arena.allocator(), "values: [\n");
    for (0..2000) |i| {
        try source.appendSlice(arena.allocator(), try arena.allocator().print("  {d},\n", .{i}));
    }
    try source.appendSlice(arena.allocator(), "]\n");
    const value = try parse(arena.allocator(), source.items);
    const items = value.object.get("values").?.array.items;
    try std.testing.expectEqual(@as(usize, 2000), items.len);
    try std.testing.expectEqual(@as(i64, 1999), items[1999].integer);
}

test "errors in multiline flow collections retain the original starting line" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const source = "title: 🐈\nvalues: [\n  *missing\n]\nnext: value\n";
    var offset: usize = 0;
    try std.testing.expectError(error.InvalidYaml, parseLocated(arena.allocator(), source, &offset));
    try std.testing.expectEqual(std.mem.find(u8, source, "values:").?, offset);
}

test "flow mappings accept numeric keys and JSON-style quoted keys" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "responses: {200: {\"content\":{\"application/json\":{\"schema\":{\"type\":\"string\"}}}}, '404': {description: Missing}}\n");
    const responses = value.object.get("responses").?.object;
    const schema_value = responses.get("200").?.object.get("content").?.object.get("application/json").?.object.get("schema").?.object;
    try std.testing.expectEqualStrings("string", schema_value.get("type").?.string);
    try std.testing.expectEqualStrings("Missing", responses.get("404").?.object.get("description").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: {200: one, '200': two}"));
}

test "literal block scalars preserve comments and blank lines with chomping" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "description: |\n  first\n\n  # literal\n  last\nnext: |-\n  second\n\nkept: |+\n  third\n\n");
    try std.testing.expectEqualStrings("first\n\n# literal\nlast\n", value.object.get("description").?.string);
    try std.testing.expectEqualStrings("second", value.object.get("next").?.string);
    try std.testing.expectEqualStrings("third\n\n", value.object.get("kept").?.string);
}

test "block scalars preserve spaces beyond their content indentation" {
    try expectParsed("a: |-\n  first\n    \n  last\n", "{\"a\":\"first\\n  \\nlast\"}");
    try expectParsed("a: >-\n  first\n    \n  last\n", "{\"a\":\"first\\n  \\nlast\"}");
    try expectParsed("a: |\n  first\n    \n  last\n", "{\"a\":\"first\\n  \\nlast\\n\"}");
    try expectParsed("a: >+\n  first\n    \n  last\n\n", "{\"a\":\"first\\n  \\nlast\\n\\n\"}");
    try expectParsed("a: |-\n  first\n  \n  last\n", "{\"a\":\"first\\n\\nlast\"}");
    try expectParsed("a: >-\n  first\n  \n  last\n", "{\"a\":\"first\\nlast\"}");
    try expectParsed("a: |2-\n    \n  last\n", "{\"a\":\"  \\nlast\"}");
    try expectParsed("a: |2-\n    \n", "{\"a\":\"  \"}");
    try expectParsed("a: >2\n    \n", "{\"a\":\"  \\n\"}");
    try expectParsed("a: |-\n  first\n    \n\n", "{\"a\":\"first\\n  \"}");
    try expectParsed("a: >-\n  first\n    \n\n  last\n", "{\"a\":\"first\\n  \\n\\nlast\"}");
    try expectParsed("a: |-\r\n  first\r\n    \r\n  last\r\n", "{\"a\":\"first\\n  \\nlast\"}");
}

test "folded scalars combine lines and preserve paragraph breaks" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "a: >\n  first\n  second\n\n  third\nb: >-\n  one\n  two\nc: >+\n  last\n\n");
    try std.testing.expectEqualStrings("first second\nthird\n", value.object.get("a").?.string);
    try std.testing.expectEqualStrings("one two", value.object.get("b").?.string);
    try std.testing.expectEqualStrings("last\n\n", value.object.get("c").?.string);
    const indented = try parse(arena.allocator(), "a: >\n  first\n    indented\n    lines\n\n  last\n  next\nb: >-\n  first\n\n    indented\n  last\n");
    try std.testing.expectEqualStrings("first\n  indented\n  lines\n\nlast next\n", indented.object.get("a").?.string);
    try std.testing.expectEqualStrings("first\n\n  indented\nlast", indented.object.get("b").?.string);
}

test "explicit block indentation and chomping work in mappings and sequences" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "a: |2-\n    leading\n  next\nb: >-2\n  first\n  second\nitems:\n- |2\n    value\n- description: |2+\n    text\n  name: cat\n");
    try std.testing.expectEqualStrings("  leading\nnext", value.object.get("a").?.string);
    try std.testing.expectEqualStrings("first second", value.object.get("b").?.string);
    const items = value.object.get("items").?.array.items;
    try std.testing.expectEqualStrings("  value\n", items[0].string);
    try std.testing.expectEqualStrings("text\n", items[1].object.get("description").?.string);
    try std.testing.expectEqualStrings("cat", items[1].object.get("name").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: |0\n  text\n"));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "a: |2\n text\n"));
}

test "document markers cannot merge multiple YAML documents" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "---\na: 1\n...\n# end\n");
    try std.testing.expectEqual(@as(i64, 1), value.object.get("a").?.integer);
    try std.testing.expectError(error.UnsupportedYaml, parse(arena.allocator(), "a: 1\n---\nb: 2\n"));
    try std.testing.expectError(error.UnsupportedYaml, parse(arena.allocator(), "a: 1\n...\nb: 2\n"));
}

test "YAML 1.2 directive requires a document marker" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const value = try parse(arena.allocator(), "%YAML  1.2 # version\n---\nopenapi: 3.1.0\n");
    try std.testing.expectEqualStrings("3.1.0", value.object.get("openapi").?.string);
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "%YAML 1.2\nopenapi: 3.1.0\n"));
    try std.testing.expectError(error.InvalidYaml, parse(arena.allocator(), "%YAML 1.2\n%YAML 1.2\n---\na: 1\n"));
    try expectParsed("%YAML 1.1\n---\nactive: true\n", "{\"active\":true}");
    try std.testing.expectError(error.UnsupportedYaml, parse(arena.allocator(), "%YAML 2.0\n---\na: 1\n"));
}

fn expectJsonValue(expected: std.json.Value, actual: std.json.Value) anyerror!void {
    switch (expected) {
        .object => |object_| {
            try std.testing.expect(actual == .object);
            try std.testing.expectEqual(object_.count(), actual.object.count());
            var entries = object_.iterator();
            while (entries.next()) |entry| {
                const child = actual.object.get(entry.key_ptr.*) orelse return error.MissingKey;
                try expectJsonValue(entry.value_ptr.*, child);
            }
        },
        .array => |array| {
            try std.testing.expect(actual == .array);
            try std.testing.expectEqual(array.items.len, actual.array.items.len);
            for (array.items, actual.array.items) |left, right| try expectJsonValue(left, right);
        },
        .integer, .float, .number_string => {
            const left: f64 = switch (expected) {
                .integer => |v| @floatFromInt(v),
                .float => |v| v,
                .number_string => |v| try std.fmt.parseFloat(f64, v),
                else => unreachable,
            };
            const right: f64 = switch (actual) {
                .integer => |v| @floatFromInt(v),
                .float => |v| v,
                .number_string => |v| try std.fmt.parseFloat(f64, v),
                else => return error.ExpectedNumber,
            };
            try std.testing.expectEqual(left, right);
        },
        else => try std.testing.expectEqualDeep(expected, actual),
    }
}

fn expectParsed(source: []const u8, expected_json: []const u8) !void {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    const allocator = arena.allocator();
    const expected = try std.json.parseFromSlice(std.json.Value, allocator, expected_json, .{ .allocate = .alloc_always });
    const actual = try parse(allocator, source);
    expectJsonValue(expected.value, actual) catch |err| {
        std.debug.print("\nYAML input: {s}\nExpected JSON: {s}\n", .{ source, expected_json });
        return err;
    };
}

test "quoted keys and values retain punctuation and Unicode in block and flow contexts" {
    const strings = [_][]const u8{
        "",
        "plain",
        "it's",
        "''",
        "it's # literal",
        "it's: literal",
        "it's, literal",
        "it's [literal]",
        "it's {literal}",
        "it's \"quoted\"",
        "# comment",
        ": colon",
        ", comma",
        "[brackets]",
        "{braces}",
        "true",
        "null",
        "001",
        "猫と🐱",
        " leading and trailing ",
        "https://example.test/a#fragment",
    };
    for (strings) |value| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        const allocator = arena.allocator();
        const json_string = try std.json.Stringify.valueAlloc(allocator, value, .{});
        var single: std.ArrayList(u8) = .empty;
        try single.append(allocator, '\'');
        for (value) |byte| {
            try single.append(allocator, byte);
            if (byte == '\'') try single.append(allocator, '\'');
        }
        try single.append(allocator, '\'');
        for ([_][]const u8{ single.items, json_string }) |quoted_value| {
            try expectParsed(
                try allocator.print("{s}: {s} # actual comment\n", .{ quoted_value, quoted_value }),
                try allocator.print("{{{s}:{s}}}", .{ json_string, json_string }),
            );
            try expectParsed(
                try allocator.print("value: {{{s}: {s}, next: true}} # actual comment\n", .{ quoted_value, quoted_value }),
                try allocator.print("{{\"value\":{{{s}:{s},\"next\":true}}}}", .{ json_string, json_string }),
            );
            try expectParsed(
                try allocator.print("value: [{s}, next] # actual comment\n", .{quoted_value}),
                try allocator.print("{{\"value\":[{s},\"next\"]}}", .{json_string}),
            );
        }
    }
}

test "parser values: comment boundaries" {
    try expectParsed("a: https://example.test/#tag\nb: a#b\nc: a # ignored\n", "{\"a\":\"https://example.test/#tag\",\"b\":\"a#b\",\"c\":\"a\"}");
}

test "parser values: apostrophes in plain text" {
    try expectParsed("a: user's schema\nb: he's # ignored\n", "{\"a\":\"user's schema\",\"b\":\"he's\"}");
}

test "parser values: YAML 1.2 scalar resolution" {
    try expectParsed("a: [yes, no, on, off, True, FALSE, NULL, ~, 01]\n", "{\"a\":[\"yes\",\"no\",\"on\",\"off\",true,false,null,null,1]}");
}

test "parser values: number formats" {
    try expectParsed("a: [+12, -0, 0x10, 0o10, .5, 5., 1e3, -2.5E-2]\n", "{\"a\":[12,0,16,8,0.5,5,1000,-0.025]}");
}

test "parser values: JSON-looking mapping" {
    try expectParsed("{\"type\":\"object\",\"required\":[\"id\"],\"properties\":{\"id\":{\"type\":\"integer\"}}}\n", "{\"type\":\"object\",\"required\":[\"id\"],\"properties\":{\"id\":{\"type\":\"integer\"}}}");
}

test "parser values: empty nodes" {
    try expectParsed("a:\nb: []\nc: {}\nd: [null, ~, ]\n", "{\"a\":null,\"b\":[],\"c\":{},\"d\":[null,null]}");
}

test "parser values: literal strip" {
    try expectParsed("a: |-\n  first\n  # literal\n\n  last\n\nnext: 1\n", "{\"a\":\"first\\n# literal\\n\\nlast\",\"next\":1}");
}

test "parser values: literal keep" {
    try expectParsed("a: |+\n  first\n\n\nnext: 1\n", "{\"a\":\"first\\n\\n\\n\",\"next\":1}");
}

test "parser values: folded paragraphs" {
    try expectParsed("a: >-\n  first\n  second\n\n  third\n\nnext: 1\n", "{\"a\":\"first second\\nthird\",\"next\":1}");
}

test "parser values: block scalar empty clip" {
    try expectParsed("a: |\n\nb: >\n\n", "{\"a\":\"\",\"b\":\"\"}");
}

test "parser values: single quoted continuation" {
    try expectParsed("a: 'first\n  second''s # literal' # comment\n", "{\"a\":\"first second's # literal\"}");
}

test "parser values: double quoted continuation" {
    try expectParsed("a: \"first\n  second # literal\" # comment\n", "{\"a\":\"first second # literal\"}");
}

test "parser values: escaped line break" {
    try expectParsed("a: \"first\\\n  second\"\n", "{\"a\":\"firstsecond\"}");
}

test "parser values: multiline plain scalar" {
    try expectParsed("a: first\n  second\n\n  third\nb: 1\n", "{\"a\":\"first second\\nthird\",\"b\":1}");
}

test "parser values: multiline flow with quotes" {
    try expectParsed("a: [\n  'it''s, # literal', # ignored\n  {b: 'value: still scalar'},\n]\n", "{\"a\":[\"it's, # literal\",{\"b\":\"value: still scalar\"}]}");
}

test "parser values: indentless sequences" {
    try expectParsed("a:\n- name: cat\n  tags:\n  - pet\n  - cute\n- name: dog\nb: true\n", "{\"a\":[{\"name\":\"cat\",\"tags\":[\"pet\",\"cute\"]},{\"name\":\"dog\"}],\"b\":true}");
}

test "parser values: compact nested sequences" {
    try expectParsed("a:\n  - - one\n    - two\n  - - three\n", "{\"a\":[[\"one\",\"two\"],[\"three\"]]}");
}

test "parser values: anchor overriding" {
    try expectParsed("a: &value one\nb: *value\nc: &value two\nd: *value\n", "{\"a\":\"one\",\"b\":\"one\",\"c\":\"two\",\"d\":\"two\"}");
}

test "parser values: merge precedence" {
    try expectParsed("a: &first {x: 1, y: 2}\nb: &second {x: 3, z: 4}\nc: {<<: [*first, *second], y: 5}\n", "{\"a\":{\"x\":1,\"y\":2},\"b\":{\"x\":3,\"z\":4},\"c\":{\"x\":1,\"y\":5,\"z\":4}}");
}

test "parser values: quoted merge key" {
    try expectParsed("a: {'<<': literal}\n", "{\"a\":{\"<<\":\"literal\"}}");
}

test "parser values: numeric response keys" {
    try expectParsed("responses: {200: OK, '4XX': Error, default: Fallback}\n", "{\"responses\":{\"200\":\"OK\",\"4XX\":\"Error\",\"default\":\"Fallback\"}}");
}

test "parser values: string tags" {
    try expectParsed("a: !!str true\nb: !!str 001\nc: !!str null\nd: !!str \"quoted\"\n", "{\"a\":\"true\",\"b\":\"001\",\"c\":\"null\",\"d\":\"quoted\"}");
}

test "parser values: YAML escapes" {
    try expectParsed("a: \"\\0\\a\\b\\t\\n\\v\\f\\r\\e\\ \\N\\_\\L\\P\\x41\\u732b\\U0001F431\"\n", "{\"a\":\"\\u0000\\u0007\\b\\t\\n\\u000b\\f\\r\\u001b  \u{2028}\u{2029}A猫🐱\"}");
}

test "parser values: BOM CRLF and document markers" {
    try expectParsed("\u{feff}%YAML 1.2\r\n---\r\na: true\r\n...\r\n", "{\"a\":true}");
}

test "malformed YAML and cyclic aliases fail with an in-range source offset" {
    for ([_][]const u8{
        "a: 1\na: 2\n",
        "a: {x: 1, x: 2}\n",
        "a: *missing\n",
        "a: [one, two\n",
        "a: \"bad\\q\"\n",
        "a: 'unterminated\n",
        "a: |0\n  x\n",
        "a:\n\tx: 1\n",
        "a: &cycle {next: *cycle}\n",
        "a: 1\n---\nb: 2\n",
    }) |input| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        var offset: usize = 0;
        if (parseLocated(arena.allocator(), input, &offset)) |_| return error.ExpectedParseError else |_| {}
        try std.testing.expect(offset <= input.len);
    }
}
