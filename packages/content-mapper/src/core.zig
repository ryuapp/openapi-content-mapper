const std = @import("std");
const byte_string = @import("equal.zig");
const hashes = @import("hash.zig");
const A = std.heap.wasm_allocator;
const retained_arena_limit = 16 * 1024 * 1024;
const syntax = @import("document.zig");
const projection = @import("projection.zig");
const unevaluated = @import("unevaluated.zig");
const one_of = @import("one_of.zig");
const json = @import("json.zig");
const jsonc = @import("jsonc.zig");
const scanner = @import("scanner");
const type_sharing = @import("type_sharing.zig");
const type_layout = @import("type_layout.zig");
const rpc_wire = @import("rpc_wire.zig");
const Utf16Index = @import("utf16_positions.zig").Index;
const open_type = "{" ++ type_layout.start;
const close_type = type_layout.end ++ "}";
const end_member = ";" ++ type_layout.line;
const open_group = "(" ++ type_layout.start;
const close_group = type_layout.end ++ ")";
const next_variant = type_layout.line ++ "| ";
const multiline_variant_count = 8;
const multiline_composition_count = 4;
const max_one_of_intersection_members = 32;
const findAny = @import("search.zig").findAny;
const containsAny = @import("search.zig").containsAny;
const lastIndexOf = @import("search.zig").lastIndexOf;
const NodeId = syntax.NodeId;
const json_pointer = @import("json_pointer.zig");
const LiteralBounds = @import("LiteralBounds.zig");
const NumericBounds = @import("NumericBounds.zig");
var tree: syntax.Document = undefined;
const yaml = @import("yaml.zig");
var input: []u8 = &.{};
var utf16_input: []u8 = &.{};
var output: std.ArrayList(u8) = .empty;
var shared_output: std.ArrayList(u8) = .empty;
var shared_types: type_sharing.Sharing = undefined;
var snapshot = @import("incremental.zig").Snapshot.init(A);
var arena = std.heap.ArenaAllocator.init(A);
var document: NodeId = .null_value;
var external_schemas: std.ArrayList([]const u8) = .empty;
var external_schema_indices: hashes.StringMap(usize) = undefined;
const DiscriminatorTarget = struct { schema: NodeId, properties: hashes.StringMap(void) };
var discriminator_targets: hashes.IntMap(NodeId, DiscriminatorTarget) = undefined;
var patched_schemas: ActiveSchemas = .{};
const DiscriminatorMappings = hashes.IntMap(NodeId, std.ArrayList([]const u8));
var discriminator_mapping_values: hashes.IntMap(NodeId, DiscriminatorMappings) = undefined;
var inherited_discriminators: hashes.IntMap(NodeId, ?NodeId) = undefined;
var intersection_required: hashes.IntMap(NodeId, ?NodeId) = undefined;
var literal_exclusions: hashes.IntMap(NodeId, []const NodeId) = undefined;
var has_literal_exclusions = false;
var uses_nonempty_object = false;
const TypeHelper = enum { __RequiredOnObjects, __OmitDiscriminator, __Discriminated };
var used_type_helpers: std.EnumSet(TypeHelper) = .empty;
var uses_at_least_one_key = false;
var uses_only_object_keys = false;
const DeferredContainer = struct {
    name: []const u8,
    schema: NodeId,
    kind: enum { array, tuple, bounded_array, dictionary, array_item },
    defaults: bool,
};
var deferred_containers: std.ArrayList(DeferredContainer) = .empty;
const ActiveSchemas = struct {
    flags: std.ArrayList(bool) = .empty,

    fn contains(self: *const ActiveSchemas, id: NodeId) bool {
        const index = @backingInt(id);
        return index < self.flags.items.len and self.flags.items[index];
    }
    fn put(self: *ActiveSchemas, id: NodeId) !void {
        const index = @backingInt(id);
        if (index >= self.flags.items.len) {
            const previous_len = self.flags.items.len;
            try self.flags.resize(A, index + 1);
            @memset(self.flags.items[previous_len..], false);
        }
        self.flags.items[index] = true;
        if (reference_graph.next_index != 0) try reference_graph.activate(A, id);
    }
    fn remove(self: *ActiveSchemas, id: NodeId) void {
        self.flags.items[@backingInt(id)] = false;
        if (reference_graph.next_index != 0) reference_graph.deactivate(id);
    }
};
var active_schemas: ActiveSchemas = .{};
var lowest_active_schema: u32 = std.math.maxInt(u32);
var reference_visits: std.ArrayList(u32) = .empty;
var reference_generation: u32 = 0;
var reference_pending: std.ArrayList(NodeId) = .empty;
const ReferenceEdges = struct { start: u32 = 0, len: u32 = std.math.maxInt(u32) };
var reference_edges: std.ArrayList(ReferenceEdges) = .empty;
var reference_children: std.ArrayList(NodeId) = .empty;
var reference_targets: hashes.ArrayStringMap(NodeId) = .empty;
var reference_graph: @import("reachability.zig").Graph = .{};
// Build the component index only after repeated walks justify its setup cost.
const reference_graph_threshold = 128 * 1024;
var reference_steps: usize = 0;
var defaults_required = true;
var openapi_30 = false;
var legacy_discriminator = false;
var schema_direction: ?projection.Mode = null;
const PathItemOwner = struct { category: enum { paths, webhooks, pathItems }, name: []const u8 };
var path_item_owner: ?PathItemOwner = null;
var projections: projection.Projection = undefined;
var unevaluated_properties: unevaluated.Unevaluated = undefined;
var last_error_offset: usize = 0;
var last_error_name: []const u8 = "";
const Span = type_sharing.Span;
const Origin = syntax.Origin;
var spans: std.ArrayList(Span) = .empty;
var span_roles: std.ArrayList(u8) = .empty;
var navigation_enabled = false;
var inline_common_types = false;
var checking = false;
const ModuleKind = enum { schemas, optionalSchemas, responses, parameters, headers, requestBodies, pathItems, mediaTypes, optionalMediaTypes };
const ModuleNode = struct { node: NodeId, pointer: []const u8, owner: ?[]const u8, origin: ?Origin };
var module_nodes: std.ArrayList(ModuleNode) = .empty;
var module_locations: hashes.IntMap(NodeId, usize) = undefined;
var modules_enabled = false;
var module_exports = false;
var module_fragment = false;
var emitting_module_schema: ?NodeId = null;
var emitting_module_kind: ?ModuleKind = null;
var module_defaults: hashes.IntMap(NodeId, bool) = undefined;
var module_imports: NodeId = .empty_object;
var module_import_usage: hashes.StringMap(void) = undefined;
var input_length: usize = 0;
var generated_positions: Utf16Index = .{};
var original_positions: Utf16Index = .{};
var spans_are_utf16 = false;

// The host can fall back to UTF-8 spans if either index fails.
export fn spans_utf16() u32 {
    if (spans_are_utf16 or spans.items.len == 0) return 0;
    if (!(generated_positions.build(A, output.items) catch return 1)) return 1;
    if (!(original_positions.build(A, input[0..input_length]) catch return 1)) return 1;
    if (generated_positions.dense() or original_positions.dense()) {
        convertSpansUtf16(true);
    } else {
        convertSpansUtf16(false);
    }
    spans_are_utf16 = true;
    return 0;
}

fn convertSpansUtf16(comptime check_blocks: bool) void {
    const generated_non_ascii = !generated_positions.empty();
    const original_non_ascii = !original_positions.empty();
    var generated_hint: usize = 0;
    var original_hint: usize = 0;
    if (generated_non_ascii or original_non_ascii) for (spans.items) |*span| {
        if (generated_non_ascii) {
            const start = generated_positions.position(span.generated, &generated_hint, check_blocks);
            span.generated_len = generated_positions.position(span.generated + span.generated_len, &generated_hint, check_blocks) - start;
            span.generated = start;
        }
        if (original_non_ascii) {
            const start = original_positions.position(span.original, &original_hint, check_blocks);
            span.original_len = original_positions.position(span.original + span.original_len, &original_hint, check_blocks) - start;
            span.original = start;
        }
    };
}

export fn input_ptr(len: usize) usize {
    return input_reserve(len, 0);
}
export fn decode_rpc_input(len: usize) usize {
    if (len > input.len) return 0;
    return scanner.unescapeRpcInput(input[0..len]) orelse 0;
}
export fn input_reserve(len: usize, used: usize) usize {
    if (used > input.len or used > len) return 0;
    if (len > input.len) {
        if (used != 0) {
            if (A.remap(input, len)) |resized| {
                input = resized;
                return @intFromPtr(input.ptr);
            }
        }
        const new_input = A.alloc(u8, len) catch return 0;
        @memcpy(new_input[0..used], input[0..used]);
        if (input.len > 0) A.free(input);
        input = new_input;
    }
    return if (input.len == 0) 0 else @intFromPtr(input.ptr);
}
export fn input_utf16_ptr(units: usize) usize {
    const capacity = std.math.mul(usize, units, 3) catch return 0;
    if (capacity > utf16_input.len) {
        const replacement = A.alloc(u8, capacity) catch return 0;
        if (utf16_input.len > 0) A.free(utf16_input);
        utf16_input = replacement;
    }
    return if (utf16_input.len == 0) 0 else @intFromPtr(utf16_input.ptr) + units;
}
export fn encode_utf16(units: usize, offset: usize) usize {
    if (units > utf16_input.len / 3 or offset > input.len) return 0;
    const scratch = utf16_input[0 .. units * 3];
    const source = scratch[units..];
    const destination = input[offset..];
    if (destination.len >= scratch.len) return scanner.utf16ToUtf8(source, destination);
    const length = scanner.utf16ToUtf8(source, scratch);
    if (length > destination.len) return 0;
    @memcpy(destination[0..length], scratch[0..length]);
    return length;
}
export fn output_ptr() [*]const u8 {
    return output.items.ptr;
}
export fn output_len() usize {
    return output.items.len;
}
export fn rpc_result(utf16: bool) usize {
    if (utf16 and spans_utf16() != 0) return 0;
    rpc_wire.encode(&shared_output, A, output.items, spans.items, span_roles.items) catch return 0;
    return shared_output.items.len;
}
export fn rpc_result_ptr() [*]const u8 {
    return shared_output.items.ptr;
}
export fn error_offset() usize {
    return last_error_offset;
}
export fn error_name_ptr() [*]const u8 {
    return last_error_name.ptr;
}
export fn error_name_len() usize {
    return last_error_name.len;
}
export fn spans_ptr() [*]const Span {
    return spans.items.ptr;
}
export fn spans_len() usize {
    return spans.items.len;
}
export fn span_roles_ptr() [*]const u8 {
    return span_roles.items.ptr;
}
fn parseInput(len: usize, format: u32) ?NodeId {
    defer tree.releaseScratch();
    last_error_offset = 0;
    last_error_name = "";
    if (len > input.len) {
        last_error_name = "InputAllocationFailed";
        return null;
    }
    if (format == 1) {
        const value = yaml.parseDocument(&tree, input[0..len], &last_error_offset) catch |err| {
            last_error_name = @errorName(err);
            return null;
        };
        last_error_offset = 0;
        return value;
    }
    const parsed = if (format == 2)
        jsonc.parse(&tree, input[0..len], &last_error_offset)
    else
        json.parse(&tree, input[0..len], &last_error_offset);
    return parsed catch |err| {
        last_error_name = @errorName(err);
        return null;
    };
}

inline fn write(s: []const u8) !void {
    if (checking) return;
    if (s.len > output.capacity - output.items.len) try growOutput(s.len);
    output.appendSliceAssumeCapacity(s);
}

noinline fn growOutput(unused: usize) !void {
    try output.ensureUnusedCapacity(A, unused);
}
inline fn endType(comptime suffix: []const u8) !void {
    if (checking) return;
    const last = &output.items[output.items.len - 1];
    if (last.* == type_layout.line[0]) {
        last.* = type_layout.end[0];
        return write("}" ++ suffix);
    }
    try write(close_type ++ suffix);
}
inline fn originOf(s: []const u8) ?Origin {
    return tree.origin(s);
}
fn recordReferenceToken(ref: []const u8, name: []const u8) !void {
    // Undecoded pointer tokens already borrow their exact source range. Only
    // allocated, decoded names need an explicit origin and another token scan.
    if (tree.sourceOrigin(name) != null) return;
    const origin = originOf(ref) orelse return;
    if (origin.len != ref.len or !byte_string.bytesEqual(input[origin.start..][0..origin.len], ref)) return;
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
fn quoted(s: []const u8) !void {
    if (checking) return;
    const generated_start = output.items.len;
    const first = findQuoteEscape(s, 0);
    if (first == s.len) {
        const width = s.len + 2;
        if (width > output.capacity - generated_start) try growOutput(width);
        const dest = output.addManyAsSliceAssumeCapacity(width);
        dest[0] = '"';
        @memcpy(dest[1..][0..s.len], s);
        dest[s.len + 1] = '"';
    } else {
        try writeEscapedQuote(s, first);
    }
    const origin = if (s.len == 0) null else originOf(s);
    if (origin) |span| {
        if (span.len > 0) {
            try spans.append(A, .{ .generated = @intCast(generated_start), .generated_len = @intCast(output.items.len - generated_start), .original = @intCast(span.start), .original_len = @intCast(span.len) });
            if (navigation_enabled) try span_roles.append(A, 0);
        }
    }
}
fn identifierName(s: []const u8) bool {
    if (s.len == 0) return false;
    if (!std.ascii.isAlphabetic(s[0]) and s[0] != '_' and s[0] != '$') return false;
    for (s[1..]) |c| {
        if (!std.ascii.isAlphanumeric(c) and c != '_' and c != '$') return false;
    }
    return true;
}
fn propertyName(s: []const u8) !void {
    try memberName(s, true);
}
fn memberName(s: []const u8, comptime navigable: bool) !void {
    if (checking) return;
    if ((inline_common_types or (navigation_enabled and navigable)) and identifierName(s)) {
        const origin = originOf(s);
        const exact = if (origin) |loc| loc.len == s.len and byte_string.bytesEqual(input[loc.start..][0..loc.len], s) else false;
        if (inline_common_types or exact) {
            const start = output.items.len;
            try write(s);
            if (origin) |loc| if (loc.len != 0) {
                try spans.append(A, .{ .generated = @intCast(start), .generated_len = @intCast(s.len), .original = @intCast(loc.start), .original_len = @intCast(loc.len) });
                if (navigation_enabled) try span_roles.append(A, @intFromBool(navigable and exact));
            };
            return;
        }
    }
    try quoted(s);
}
fn referenceName(s: []const u8) !void {
    const count = spans.items.len;
    try quoted(s);
    if (navigation_enabled and identifierName(s) and spans.items.len > count) {
        const span = spans.items[spans.items.len - 1];
        if (span.generated_len == span.original_len + 2 and byte_string.bytesEqual(output.items[span.generated + 1 ..][0..span.original_len], input[span.original..][0..span.original_len])) {
            span_roles.items[span_roles.items.len - 1] = 2;
        }
    }
}
inline fn field(v: NodeId, comptime key: []const u8) ?NodeId {
    return tree.fieldKnown(v, key);
}
inline fn fieldDynamic(v: NodeId, key: []const u8) ?NodeId {
    return tree.field(v, key);
}
fn string(v: ?NodeId) ?[]const u8 {
    const x = v orelse return null;
    return if (tree.kind(x) == .string) tree.string(x) else null;
}
fn emittedString(v: ?NodeId) ?[]const u8 {
    const id = v orelse return null;
    if (tree.kind(id) != .string) return null;
    const value = tree.outputString(id);
    if (snapshot.recording and tree.sourceOrigin(value) == null) return tree.string(id);
    return value;
}
fn docComment(v: NodeId) !void {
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
    if (checking or (summary == null and description == null and deprecated == .false_value)) return;
    try write("/**" ++ type_layout.line);
    for ([_]?[]const u8{ summary, description }) |part| {
        const text = part orelse continue;
        try write(" * ");
        const position = output.items.len;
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
        if (snapshot.recording) if (tree.sourceOrigin(text)) |loc| snapshot.note(loc, position, output.items.len - position, false);
        try write(type_layout.line);
    }
    if (deprecated == .true_value) try write(" * @deprecated" ++ type_layout.line);
    try write(" */" ++ type_layout.line);
}
fn decodeFragmentAtReference(ref: []const u8) ![]const u8 {
    return json_pointer.decodeFragment(arena.allocator(), ref) catch |err| {
        if (originOf(ref)) |origin| last_error_offset = origin.start;
        return err;
    };
}
fn anchorMapKey(key: syntax.Keyword) bool {
    return switch (key) {
        .paths, .webhooks, .@"$defs", .schemas, .properties, .patternProperties, .responses, .parameters, .requestBodies, .headers, .content, .callbacks, .links, .securitySchemes, .additionalOperations, .mediaTypes, .mapping => true,
        else => false,
    };
}
fn dataKeyword(key: syntax.Keyword) bool {
    return switch (key) {
        .example, .examples, .default, .@"const", .@"enum" => true,
        else => false,
    };
}
fn findAnchor(value: NodeId, name: []const u8, is_map: bool, depth: usize, found: *?NodeId) anyerror!void {
    if (depth > 100) return error.Unsupported;
    if (tree.kind(value) == .array) {
        for (tree.array(value).items) |item| try findAnchor(item, name, false, depth + 1, found);
    } else if (tree.kind(value) == .object) {
        if (!is_map) {
            if (field(value, "$id") != null) return error.Unsupported;
            if (string(field(value, "$anchor"))) |anchor_name| {
                if (byte_string.bytesEqual(anchor_name, name)) {
                    if (found.* != null) return error.Invalid;
                    found.* = value;
                }
            }
        }
        var entries = tree.object(value).iterator();
        while (entries.next()) |entry| {
            const key = entry.key_ptr.*;
            if (!is_map and (byte_string.startsWith(key, "x-") or dataKeyword(entry.keyword))) continue;
            try findAnchor(entry.value_ptr.*, name, !is_map and anchorMapKey(entry.keyword), depth + 1, found);
        }
    }
}
fn lookupRef(ref: []const u8) !NodeId {
    if (reference_targets.get(ref)) |target| return target;
    if (try projections.resolve(ref)) |target| {
        try reference_targets.put(arena.allocator(), ref, target);
        return target;
    }
    const target = lookupRefInner(ref) catch |err| {
        if (originOf(ref)) |origin| last_error_offset = origin.start;
        return err;
    };
    try reference_targets.put(arena.allocator(), ref, target);
    return target;
}
fn lookupRefInner(ref: []const u8) !NodeId {
    const pointer = try json_pointer.decodeFragment(arena.allocator(), ref);
    if (byte_string.bytesEqual(pointer, "#")) return document;
    if (!byte_string.startsWith(pointer, "#/")) {
        const name = pointer[1..];
        if (name.len == 0 or (!std.ascii.isAlphabetic(name[0]) and name[0] != '_')) return error.Invalid;
        for (name[1..]) |c| if (!std.ascii.isAlphanumeric(c) and c != '-' and c != '_' and c != '.') return error.Invalid;
        var found: ?NodeId = null;
        try findAnchor(document, name, false, 0, &found);
        return found orelse error.Invalid;
    }
    var current = document;
    var token_start: usize = 2;
    while (true) {
        const end = findAny(pointer, token_start, "/");
        const key = try json_pointer.decodeToken(arena.allocator(), pointer[token_start..end]);
        if (tree.kind(current) == .object) current = tree.object(current).get(key) orelse return error.Invalid else if (tree.kind(current) == .array) {
            if (key.len == 0 or (key.len > 1 and key[0] == '0')) return error.Invalid;
            for (key) |c| if (!std.ascii.isDigit(c)) return error.Invalid;
            const index = std.fmt.parseInt(usize, key, 10) catch return error.Invalid;
            if (index >= tree.array(current).items.len) return error.Invalid;
            current = tree.array(current).items[index];
        } else return error.Invalid;
        if (end == pointer.len) break;
        token_start = end + 1;
    }
    return current;
}
fn resolve(value: NodeId) anyerror!NodeId {
    const first = string(field(value, "$ref")) orelse return value;
    return resolveReference(first);
}
fn resolveReference(first: []const u8) anyerror!NodeId {
    var current = try lookupRef(first);
    // Direct references do not need to allocate a set for cycle detection.
    if (string(field(current, "$ref")) == null) return current;
    var seen: hashes.StringMap(void) = .init(arena.allocator());
    try seen.put(first, {});
    while (string(field(current, "$ref"))) |ref| {
        if (seen.contains(ref)) {
            if (originOf(ref)) |origin| last_error_offset = origin.start;
            return error.CyclicReference;
        }
        try seen.put(ref, {});
        current = try lookupRef(ref);
    }
    return current;
}
fn resolvePathItem(value: NodeId, _: usize) anyerror!NodeId {
    var seen: hashes.StringMap(void) = .init(arena.allocator());
    var chain: std.ArrayList(NodeId) = .empty;
    var current = value;
    while (true) {
        if (tree.kind(current) != .object) return error.Invalid;
        const ref = string(field(current, "$ref")) orelse break;
        if (seen.contains(ref)) {
            if (originOf(ref)) |origin| last_error_offset = origin.start;
            return error.CyclicReference;
        }
        try seen.put(ref, {});
        try chain.append(arena.allocator(), current);
        current = try lookupRef(ref);
    }
    if (chain.items.len == 0) return current;
    var merged: syntax.ObjectBuilder = .empty;
    var base_entries = tree.object(current).iterator();
    while (base_entries.next()) |entry| try merged.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
    std.mem.reverse(NodeId, chain.items);
    for (chain.items) |item| {
        var own_entries = tree.object(item).iterator();
        while (own_entries.next()) |entry| {
            if (!byte_string.bytesEqual(entry.key_ptr.*, "$ref")) try merged.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
        }
    }
    return try tree.addObject(merged);
}
fn isRequired(v: NodeId, key: []const u8) bool {
    return hasRequired(requiredEntries(v), key);
}
fn requiredEntries(v: NodeId) []const NodeId {
    const r = field(v, "required") orelse return &.{};
    return if (tree.kind(r) == .array) tree.array(r).items else &.{};
}
fn hasRequired(entries: []const NodeId, key: []const u8) bool {
    for (entries) |item| if (tree.kind(item) == .string and byte_string.bytesEqual(tree.string(item), key)) {
        return true;
    };
    return false;
}
fn patchedSchema(raw: NodeId) NodeId {
    return if (patched_schemas.contains(raw)) discriminator_targets.get(raw).?.schema else raw;
}
fn sharingMark() ?type_sharing.Mark {
    // Small documents do not repay the setup cost. Module generation can roll
    // back speculative declarations, so keep those independent module types inline.
    return if (!checking and !inline_common_types and !modules_enabled and output.items.len >= type_sharing.minimum_offset) shared_types.begin(output.items.len) else null;
}
fn finishSharing(mark: ?type_sharing.Mark) !void {
    if (mark) |value| {
        if (snapshot.recording) snapshot.noteBlock(value.output, output.items);
        try shared_types.finish(value, output.items);
    }
}
fn writeDirectSchemaReference(ref: []const u8) !bool {
    const prefix = "#/components/schemas/";
    if (!byte_string.startsWith(ref, prefix) or containsAny(ref[prefix.len..], "%~/")) return false;
    _ = try resolveReference(ref);
    const name = ref[prefix.len..];
    try write("components[\"schemas\"][");
    try recordReferenceToken(ref, name);
    try referenceName(name);
    try write("]");
    return true;
}
fn scalarType(name: []const u8) ?[]const u8 {
    if (byte_string.bytesEqual(name, "integer")) return "number";
    inline for (.{ "string", "number", "boolean", "null" }) |scalar| {
        if (byte_string.bytesEqual(name, scalar)) return scalar;
    }
    return null;
}
const narrowing_limit = 8;
const array_item_width = @import("incremental.zig").array_item_width;
const max_tuple_length = 10;
const max_unique_items = 4;

fn writeBoundedNumber(v: NodeId, typ: []const u8) !bool {
    const integer = byte_string.bytesEqual(typ, "integer");
    if (!integer and !byte_string.bytesEqual(typ, "number")) return false;
    switch (NumericBounds.classify(&tree, v, openapi_30, integer, narrowing_limit)) {
        .broad => return false,
        .empty => try write("never"),
        .literal => |item| try literalType(item, 0),
        .integers => |range| {
            var value = range.first;
            while (true) : (value += 1) {
                var buffer: [24]u8 = undefined;
                try write(try std.mem.print(&buffer, "{d}", .{value}));
                if (value == range.last) break;
                try write(" | ");
            }
        },
    }
    return true;
}

fn stringType(limit: syntax.Document.StringLimit) []const u8 {
    return switch (limit) {
        .unbounded => "string",
        .empty => "\"\"",
        .impossible => "never",
    };
}
fn writeStringConstraint(limit: syntax.Document.StringLimit) !void {
    if (limit == .empty) try write("\"\" | ");
    try write("number | boolean | null | object");
}
fn schema(raw: NodeId, depth: usize) anyerror!void {
    const reference = field(raw, "$ref");
    if (!modules_enabled and reference != null and depth <= 100 and tree.object(raw).count() == 1) {
        if (string(reference)) |ref| if (try writeDirectSchemaReference(ref)) return;
    }
    const mark = if (reference == null) sharingMark() else null;
    try schemaInner(raw, depth);
    try finishSharing(mark);
}
fn schemaInner(raw: NodeId, depth: usize) anyerror!void {
    if (projections.blobs.contains(raw)) {
        if (field(raw, "type")) |types| if (tree.kind(types) == .array) {
            var copy = try copyObject(raw);
            try write("(");
            for (tree.array(types).items, 0..) |typ, index| {
                const name = string(typ) orelse return error.Invalid;
                if (index > 0) try write(" | ");
                if (byte_string.bytesEqual(name, "string")) {
                    try write("Blob");
                } else {
                    try copy.put(arena.allocator(), "type", typ);
                    try schemaBase(try tree.addObject(copy), depth + 1);
                }
            }
            if (isNullable(raw)) try write(" | null");
            try write(")");
            return;
        };
        try write(if (isNullable(raw)) "(Blob | null)" else "Blob");
        return;
    }
    if (modules_enabled and emitting_module_schema != raw) {
        if (module_locations.get(raw)) |index| {
            const location = module_nodes.items[index];
            if (location.owner != null or module_exports) {
                try moduleType(location, if (defaults_required) .schemas else .optionalSchemas, null);
                return;
            }
        }
    }
    const v = patchedSchema(raw);
    if (depth > 100) return error.Unsupported;
    if (tree.kind(v) == .bool) {
        try write(if (tree.boolean(v)) "unknown" else "never");
        return;
    }
    if (tree.kind(v) != .object) return error.Unsupported;
    const conditional = conditionalRequirement(v);
    const plain = conditional == null and !tree.object(v).containsAnyKeyword(syntax.schema_modifiers);
    if (plain) if (field(v, "type")) |id| if (emittedString(id)) |name| {
        if (scalarType(name)) |scalar| {
            if (try writeBoundedNumber(v, name)) {
                if (snapshot.recording) _ = tree.string(id);
                return;
            }
            const is_string = byte_string.bytesEqual(name, "string");
            const limit = if (is_string or snapshot.recording) tree.stringLimit(v) else .unbounded;
            const text = if (is_string) stringType(limit) else scalar;
            if (snapshot.recording) {
                if (limit != .unbounded or NumericBounds.read(&tree, v, openapi_30).lower != null) {
                    _ = tree.string(id);
                } else if (tree.sourceOrigin(name)) |loc| snapshot.note(loc, output.items.len, text.len, true);
            }
            return write(text);
        }
        if (snapshot.recording) _ = tree.string(id);
    };
    const identity = if (tree.object(raw).count() > 0) raw else NodeId.null_value;
    const already_active = active_schemas.contains(identity);
    const previous_lowest = lowest_active_schema;
    if (identity != .null_value) lowest_active_schema = @min(previous_lowest, @backingInt(identity));
    defer lowest_active_schema = previous_lowest;
    if (identity != .null_value and !already_active) try active_schemas.put(identity);
    defer if (identity != .null_value and !already_active) {
        active_schemas.remove(identity);
    };
    if (plain) return schemaBase(v, depth);
    const excluded = if (has_literal_exclusions) try excludedLiterals(v) else &.{};
    if (excluded.len != 0) try write("Exclude<");
    const nullable = isNullable(v) and (!openapi_30 or !hasComposition(v));
    if (nullable) try write("(");
    if (conditional != null) try write("((");
    try schemaNonNull(v, depth);
    if (conditional) |constraint| {
        try write(") & (");
        if (requiredOnly(constraint.condition)) |keys| {
            try writeRequiredChoice(keys, true);
        } else {
            try schema(constraint.condition, depth + 1);
        }
        try write(" | ");
        try writeRequiredChoice(constraint.keys, true);
        try write("))");
    }
    if (nullable) try write(") | null");
    if (excluded.len != 0) {
        try write(", ");
        try writeOneOfRemainder(.{ .literals = excluded }, depth);
        try write(">");
    }
}
fn isNullable(value: NodeId) bool {
    if (field(value, "nullable") != .true_value) return false;
    if (openapi_30 and (string(field(value, "type")) == null or field(value, "$ref") != null)) return false;
    if (field(value, "const")) |literal| if (literal != .null_value) return false;
    const literals = field(value, "enum") orelse return true;
    return tree.kind(literals) == .array and std.mem.findScalar(NodeId, tree.array(literals).items, .null_value) != null;
}
fn beginReferenceWalk() !void {
    const needed = tree.nodes.items.len + 5;
    if (needed > reference_visits.items.len) {
        const previous_len = reference_visits.items.len;
        try reference_visits.resize(A, needed);
        @memset(reference_visits.items[previous_len..], 0);
    }
    try prepareReferenceEdges();
    // Each walk gets a fresh stamp without allocating or clearing a set for
    // every container. A wrapped stamp must not match an earlier visit.
    reference_generation +%= 1;
    if (reference_generation == 0) {
        @memset(reference_visits.items, 0);
        reference_generation = 1;
    }
}
fn prepareReferenceEdges() !void {
    const needed = tree.nodes.items.len + 5;
    if (needed > reference_edges.items.len) {
        const previous_len = reference_edges.items.len;
        try reference_edges.resize(A, needed);
        @memset(reference_edges.items[previous_len..], .{});
    }
}
fn referenceEdges(current: NodeId) ![]const NodeId {
    const index = @backingInt(current);
    if (reference_edges.items[index].len == std.math.maxInt(u32)) {
        const start = reference_children.items.len;
        if (tree.kind(current) == .array) {
            try reference_children.appendSlice(A, tree.array(current).items);
        } else if (tree.kind(current) == .object) {
            if (string(field(current, "$ref"))) |ref| try reference_children.append(A, try lookupRef(ref));
            inline for ([_][]const u8{ "properties", "patternProperties", "$defs" }) |key| {
                if (field(current, key)) |entries| {
                    if (tree.kind(entries) == .object) try reference_children.appendSlice(A, tree.object(entries).values());
                }
            }
            inline for ([_][]const u8{ "items", "prefixItems", "unevaluatedItems", "additionalProperties", "allOf", "oneOf", "anyOf" }) |key| {
                if (field(current, key)) |child| try reference_children.append(A, child);
            }
        }
        reference_edges.items[index] = .{ .start = @intCast(start), .len = @intCast(reference_children.items.len - start) };
    }
    const edges = reference_edges.items[index];
    return reference_children.items[edges.start..][0..edges.len];
}
const ReferenceContext = struct {
    pub fn traversable(_: @This(), node: NodeId) bool {
        return switch (tree.kind(node)) {
            .object => tree.object(node).count() > 0,
            .array => tree.array(node).items.len > 0,
            else => false,
        };
    }
    pub fn children(_: @This(), node: NodeId) ![]const NodeId {
        return referenceEdges(node);
    }
    pub fn active(_: @This(), node: NodeId) bool {
        return active_schemas.contains(node);
    }
};
fn recursiveReference(value: NodeId) anyerror!bool {
    reference_pending.clearRetainingCapacity();
    try reference_pending.append(A, value);
    while (reference_pending.pop()) |current| {
        reference_steps +|= 1;
        if (tree.kind(current) == .array) {
            try reference_pending.appendSlice(A, tree.array(current).items);
            continue;
        }
        if (tree.kind(current) != .object or tree.object(current).count() == 0) continue;
        const identity = current;
        if (active_schemas.contains(identity)) return true;
        const index = @backingInt(identity);
        if (reference_visits.items[index] == reference_generation) continue;
        reference_visits.items[index] = reference_generation;
        try reference_pending.appendSlice(A, try referenceEdges(current));
    }
    return false;
}
fn recursiveContainer(value: NodeId) !bool {
    if (@backingInt(value) < lowest_active_schema and !tree.subtreeContains(value, .{ .reference = true })) return false;
    if (reference_steps >= reference_graph_threshold) {
        try prepareReferenceEdges();
        const previous_offset = last_error_offset;
        if (reference_graph.reachable(A, tree.nodes.items.len + 5, value, ReferenceContext{})) |result| return result;
        last_error_offset = previous_offset;
    }
    try beginReferenceWalk();
    return recursiveReference(value);
}
fn recursiveIndex(additional: ?NodeId, patterns: NodeId) !bool {
    const extra = additional orelse .null_value;
    if (@backingInt(extra) < lowest_active_schema and @backingInt(patterns) < lowest_active_schema and
        !tree.subtreeContains(extra, .{ .reference = true }) and !tree.subtreeContains(patterns, .{ .reference = true })) return false;
    if (reference_steps >= reference_graph_threshold) {
        try prepareReferenceEdges();
        const previous_offset = last_error_offset;
        if (graphIndex(additional, patterns)) |result| return result;
        last_error_offset = previous_offset;
    }
    try beginReferenceWalk();
    if (additional) |value| if (try recursiveReference(value)) return true;
    for (tree.object(patterns).values()) |value| if (try recursiveReference(value)) return true;
    return false;
}
fn graphIndex(additional: ?NodeId, patterns: NodeId) ?bool {
    if (additional) |value| {
        const result = reference_graph.reachable(A, tree.nodes.items.len + 5, value, ReferenceContext{}) orelse return null;
        if (result) return true;
    }
    for (tree.object(patterns).values()) |value| {
        const result = reference_graph.reachable(A, tree.nodes.items.len + 5, value, ReferenceContext{}) orelse return null;
        if (result) return true;
    }
    return false;
}
fn containerName(value: NodeId, kind: @FieldType(DeferredContainer, "kind")) ![]const u8 {
    // Indexed-access recursion inside Array/Record/tuple properties is eager
    // in TypeScript. A separate declaration keeps these containers lazy.
    const defaults = (kind != .bounded_array and kind != .array_item) or defaults_required;
    for (deferred_containers.items) |existing| {
        if (existing.kind == kind and existing.schema == value and existing.defaults == defaults) return existing.name;
    }
    const prefix = if (kind == .array_item) "__ArrayItem" else "__Container";
    const name = try arena.allocator().print("{s}{d}", .{ prefix, deferred_containers.items.len });
    try deferred_containers.append(arena.allocator(), .{ .name = name, .schema = value, .kind = kind, .defaults = defaults });
    return name;
}
fn deferredContainer(value: NodeId, kind: @FieldType(DeferredContainer, "kind")) !void {
    try write(try containerName(value, kind));
}
fn hasComposition(v: NodeId) bool {
    return tree.object(v).containsAnyKeyword(&.{ .allOf, .oneOf, .anyOf });
}
fn hasCompositionCore(v: NodeId) !bool {
    if (field(v, "const") != null or field(v, "enum") != null) return true;
    if (field(v, "type")) |typ| {
        if (tree.kind(typ) != .string or !byte_string.bytesEqual(tree.string(typ), "object")) return true;
    }
    var has_fields = false;
    for ([_][]const u8{ "properties", "patternProperties" }) |key| {
        if (fieldDynamic(v, key)) |entries| {
            if (tree.kind(entries) != .object) return error.Invalid;
            if (tree.object(entries).count() > 0) has_fields = true;
        }
    }
    if (field(v, "additionalProperties") != null or field(v, "unevaluatedProperties") != null or try propertyNameEnum(v) != null or
        try forbidsEmptyPropertyName(v) or
        tree.lengthBound(field(v, "maxProperties")) == 0) has_fields = true;
    return has_fields;
}
fn openObjectIntersection(v: NodeId) !bool {
    const typ = string(field(v, "type"));
    return typ != null and byte_string.bytesEqual(typ.?, "object") and
        field(v, "additionalProperties") == null and
        field(v, "unevaluatedProperties") == null and
        field(v, "allOf") == null and field(v, "oneOf") == null and field(v, "anyOf") == null and
        field(v, "not") == null and saturatedObjectKeys(v) == null and
        !try hasCompositionCore(v);
}
fn referenceSibling(v: NodeId, depth: usize) anyerror!void {
    if (try openObjectIntersection(v)) {
        try write("Record<string, unknown>");
    } else if (field(v, "additionalProperties") == .false_value and
        (field(v, "properties") orelse .empty_object) == .empty_object and
        (field(v, "patternProperties") orelse .empty_object) == .empty_object and
        !tree.object(v).containsAnyKeyword(&.{ .type, .@"const", .@"enum", .allOf, .oneOf, .anyOf, .unevaluatedProperties }) and
        try propertyNameEnum(v) == null and !try forbidsEmptyPropertyName(v))
    {
        try write("Record<string, never> | unknown[] | string | number | boolean | null");
    } else try schemaNonNull(v, depth);
}
fn arrayReferenceConstraint(v: NodeId, ref: []const u8, depth: usize) anyerror!void {
    var array_schema: syntax.ObjectBuilder = .empty;
    try array_schema.put(arena.allocator(), "type", try tree.addString("array"));
    inline for (.{ "items", "prefixItems", "minItems", "maxItems", "contains", "minContains", "maxContains" }) |key| {
        if (field(v, key)) |value| try array_schema.put(arena.allocator(), key, value);
    }
    var reference: syntax.ObjectBuilder = .empty;
    try reference.put(arena.allocator(), "$ref", try tree.addString(ref));
    try write(" & ((");
    try schemaBase(try tree.addObject(array_schema), depth + 1);
    try write(") | Exclude<");
    try requiredSchema(try tree.addObject(reference), field(v, "required"), depth + 1);
    try write(", unknown[]>)");
}
// Required names can refer to properties declared in another intersection branch.
fn intersectionRequired(v: NodeId) !?NodeId {
    if (field(v, "allOf") == null) return null;
    if (intersection_required.get(v)) |cached| return cached;
    var pending: std.ArrayList(NodeId) = .empty;
    var visited = hashes.IntMap(NodeId, void).init(arena.allocator());
    var names = hashes.StringMap(void).init(arena.allocator());
    var required: std.ArrayList(NodeId) = .empty;
    try pending.append(arena.allocator(), v);
    while (pending.pop()) |raw| {
        if (visited.contains(raw)) continue;
        try visited.put(raw, {});
        if (intersection_required.get(raw)) |cached| {
            if (cached) |list| for (tree.array(list).items) |key| {
                const name = tree.string(key);
                if (!names.contains(name)) {
                    try names.put(name, {});
                    try required.append(arena.allocator(), key);
                }
            };
            continue;
        }
        const item = patchedSchema(raw);
        if (field(item, "required")) |list| {
            if (tree.kind(list) != .array) return error.Invalid;
            for (tree.array(list).items) |key| {
                const name = string(key) orelse return error.Invalid;
                // Locally declared properties already carry their requiredness.
                // Only cross-branch constraints need a wrapper; this also keeps
                // discriminator overrides and shared ordinary types unchanged.
                if (field(item, "properties")) |properties| if (fieldDynamic(properties, name) != null) continue;
                if (!names.contains(name)) {
                    try names.put(name, {});
                    try required.append(arena.allocator(), key);
                }
            }
        }
        if (string(field(item, "$ref"))) |ref| try pending.append(arena.allocator(), try lookupRef(ref));
        if (field(item, "allOf")) |list| {
            if (tree.kind(list) != .array) return error.Invalid;
            try pending.appendSlice(arena.allocator(), tree.array(list).items);
        }
    }
    const result: ?NodeId = if (names.count() == 0) null else try tree.addArrayItems(required.items);
    if (result == null) {
        var it = visited.keyIterator();
        while (it.next()) |node| try intersection_required.put(node.*, null);
    }
    try intersection_required.put(v, result);
    return result;
}

fn excludedLiterals(v: NodeId) ![]const NodeId {
    const object = tree.object(v);
    const finite: []const syntax.Keyword = &.{ .@"enum", .@"const", .oneOf, .anyOf };
    if (!object.containsAnyKeyword(&.{ .not, .allOf }) and
        !(field(v, "$ref") != null and object.containsAnyKeyword(finite))) return &.{};
    if (literal_exclusions.get(v)) |cached| return cached;
    const allocator = arena.allocator();
    const analysis = oneOfAnalysis();
    var pending: std.ArrayList(NodeId) = .empty;
    defer pending.deinit(allocator);
    var visited = hashes.IntMap(NodeId, void).init(allocator);
    var values: std.ArrayList(NodeId) = .empty;
    var has_finite_source = false;
    try pending.append(allocator, v);
    while (pending.pop()) |raw| {
        if (tree.kind(raw) != .object or visited.contains(raw)) continue;
        try visited.put(raw, {});
        const item = patchedSchema(raw);
        if (string(field(item, "$ref"))) |ref| {
            try pending.append(allocator, try lookupRef(ref));
            if (openapi_30) continue;
        }
        has_finite_source = has_finite_source or tree.object(item).containsAnyKeyword(finite);
        if (field(item, "not")) |negated| {
            try analysis.appendLiteralValues(try oneOfTarget(negated), &values);
        }
        if (field(item, "allOf")) |list| {
            if (tree.kind(list) != .array) continue;
            const choices = tree.array(list).items;
            for (0..choices.len) |index| try pending.append(allocator, choices[choices.len - 1 - index]);
        }
    }
    const result = if (has_finite_source) values.items else &.{};
    try literal_exclusions.put(v, result);
    return result;
}
fn schemaNonNull(v: NodeId, depth: usize) anyerror!void {
    if (depth > 100 or tree.kind(v) != .object) return error.Unsupported;
    const normalized = try unevaluated_properties.normalize(v);
    if (normalized != v) return schemaNonNull(normalized, depth);
    const required = try intersectionRequired(v);
    const negated = field(v, "not");
    const prohibited = if (negated) |value| requiredOnly(value) else null;
    const prohibited_groups = if (negated) |value| prohibitedRequirements(value) else null;
    const excluded_alternatives = if (negated) |value| try negatedAlternatives(v, value) else &.{};
    const remaining_types = if (negated != null and !openapi_30) oneOfAnalysis().negatedTypes(negated.?) else null;
    const implicit_object = remaining_types != null and field(v, "type") == null and field(v, "$ref") == null and
        field(v, "enum") == null and field(v, "const") == null and !hasComposition(v) and
        (field(v, "properties") != null or field(v, "additionalProperties") != null or field(v, "patternProperties") != null);
    if (remaining_types == 0) return write("never");
    if (implicit_object and remaining_types.? & one_of.object_mask == 0) return writeOneOfRemainder(.{ .types = remaining_types.? }, depth);
    const difference = if (negated != null and prohibited == null and prohibited_groups == null and remaining_types == null and !isNullable(v)) difference: {
        const analysis = oneOfAnalysis();
        break :difference try analysis.differenceWithObjects(
            analysis.branch(v, false, true),
            analysis.branch(try oneOfTarget(negated.?), false, false),
            negatedPropertyObject,
        );
    } else one_of.Difference.unchanged;
    if (difference == .empty) return write("never");
    for (excluded_alternatives) |item| if (item == .empty) return write("never");
    const composed = hasComposition(v);
    const reference = field(v, "$ref") != null;
    const object_keys = if ((reference and !openapi_30) or composed)
        saturatedObjectKeys(v)
    else
        null;
    const array_bounds: ArrayBounds = if (composed and !reference)
        untypedArrayBounds(v)
    else
        .fallback;
    const string_limit = tree.stringLimit(v);
    const string_constraint = string_limit != .unbounded and if (reference)
        !openapi_30
    else
        composed and field(v, "type") == null;
    if (string_constraint) try write("((");
    if (array_bounds != .fallback) try write("((");
    if (remaining_types != null) try write("((");
    if (object_keys != null) {
        uses_only_object_keys = true;
        try write("__OnlyObjectKeys<");
    }
    if (required != null) try useTypeHelper(.__RequiredOnObjects);
    if (excluded_alternatives.len != 0) {
        try write("((");
        try schemaNonNullInner(v, depth);
        try write(")");
        for (excluded_alternatives) |item| {
            try write(" & ");
            try writeOneOfDifference(item, depth);
        }
        try write(")");
    } else if (difference != .unchanged) {
        try write("((");
        try schemaNonNullInner(v, depth);
        try write(") & ");
        try writeOneOfDifference(difference, depth);
        try write(")");
    } else {
        if (prohibited != null or prohibited_groups != null) try write("(");
        try schemaNonNullInner(v, depth);
        if (prohibited) |keys| {
            try write(") & ");
            try writeRequiredChoice(keys, false);
        } else if (prohibited_groups) |groups| {
            try write(") & (");
            try writeRequiredChoice(groups.common, false);
            try write(" | (");
            for (groups.alternatives, 0..) |group, index| {
                if (index != 0) try write(" & ");
                try writeRequiredChoice(requiredOnly(group).?, false);
            }
            try write("))");
        }
    }
    if (required) |list| {
        try write(", ");
        for (tree.array(list).items, 0..) |key, i| {
            if (i > 0) try write(" | ");
            try quoted(tree.string(key));
        }
        try write(">");
    }
    if (object_keys) |keys| {
        try write(", ");
        for (keys, 0..) |key, i| {
            if (i > 0) try write(" | ");
            try quoted(string(key) orelse return error.Invalid);
        }
        try write(">");
    }
    if (remaining_types) |mask| {
        if (implicit_object) {
            try write(")");
            if (mask & ~one_of.object_mask != 0) {
                try write(" | ");
                try writeOneOfRemainder(.{ .types = mask & ~one_of.object_mask }, depth);
            }
            try write(")");
        } else {
            try write(") & (");
            try writeOneOfRemainder(.{ .types = mask }, depth);
            try write("))");
        }
    }
    if (string_constraint) {
        if (array_bounds != .fallback) try endArrayConstraint(v, array_bounds, depth);
        try write(") & (");
        try writeStringConstraint(string_limit);
        try write("))");
    } else if (array_bounds != .fallback) {
        try endArrayConstraint(v, array_bounds, depth);
    }
}

fn endArrayConstraint(v: NodeId, bounds: ArrayBounds, depth: usize) !void {
    try write(") & ");
    try writeUntypedArrayBounds(v, bounds, depth);
    try write(")");
}

const ProhibitedRequirements = struct { common: NodeId, alternatives: []const NodeId };

fn prohibitedRequirements(v: NodeId) ?ProhibitedRequirements {
    if (tree.kind(v) != .object or tree.object(v).count() != 2) return null;
    const common = field(v, "required") orelse return null;
    const alternatives = field(v, "anyOf") orelse return null;
    if (tree.kind(common) != .array or tree.kind(alternatives) != .array or alternatives == .empty_array) return null;
    const branches = tree.array(alternatives).items;
    for (branches) |branch| if (requiredOnly(branch) == null) return null;
    return .{ .common = common, .alternatives = branches };
}

fn negatedAlternatives(source: NodeId, negated: NodeId) ![]const one_of.Difference {
    const alternatives = field(negated, "anyOf") orelse return &.{};
    if (tree.kind(alternatives) != .array or !byte_string.bytesEqual(string(field(source, "type")) orelse "", "object") or
        isNullable(source)) return &.{};
    const typ = field(negated, "type");
    if (tree.object(negated).count() != @as(usize, if (typ == null) 1 else 2) or
        (typ != null and !byte_string.bytesEqual(string(typ) orelse "", "object"))) return &.{};
    const analysis = oneOfAnalysis();
    const branch = analysis.branch(source, false, true);
    if (branch != .object) return &.{};
    var differences: std.ArrayList(one_of.Difference) = .empty;
    var members: usize = 1;
    for (tree.array(alternatives).items) |alternative| {
        const target = analysis.branch(try oneOfTarget(alternative), true, false);
        const difference = try analysis.difference(branch, target);
        switch (difference) {
            .unchanged => continue,
            .empty => return try arena.allocator().dupe(one_of.Difference, &.{difference}),
            .values => unreachable,
            .fields => |failures| {
                if (failures.len > max_one_of_intersection_members / members) continue;
                members *= failures.len;
                try differences.append(arena.allocator(), difference);
            },
        }
    }
    return differences.items;
}

const ConditionalRequirement = struct { condition: NodeId, keys: NodeId };

fn conditionalRequirement(v: NodeId) ?ConditionalRequirement {
    if (openapi_30) return null;
    const alternative = field(v, "else") orelse return null;
    const condition = field(v, "if") orelse return null;
    if ((field(v, "then") orelse .true_value) != .true_value or field(v, "$ref") != null) return null;
    const typ = string(field(v, "type")) orelse return null;
    if (!byte_string.bytesEqual(typ, "object") or !supportsCondition(condition, true, 0)) return null;
    const keys = requiredOnly(alternative) orelse return null;
    if (tree.kind(keys) != .array) return null;
    return .{ .condition = condition, .keys = keys };
}

fn supportsCondition(v: NodeId, implicit_object: bool, depth: usize) bool {
    if (depth >= 100 or tree.kind(v) != .object) return false;
    if (requiredOnly(v)) |keys| return implicit_object and tree.kind(keys) == .array;
    const object = tree.object(v);
    const typ = field(v, "type");
    if (typ) |value| {
        const name = string(value) orelse return false;
        if (!byte_string.bytesEqual(name, "object")) return false;
    } else if (!implicit_object) return false;
    const props = field(v, "properties") orelse return false;
    const required = field(v, "required") orelse return false;
    if (object.count() != @as(usize, if (typ == null) 2 else 3) or tree.kind(props) != .object or tree.kind(required) != .array) return false;
    const names = tree.array(required).items;
    var entries = tree.object(props).iterator();
    while (entries.next()) |entry| {
        if (!hasRequired(names, entry.key_ptr.*)) return false;
        const value = entry.value_ptr.*;
        if (!oneOfAnalysis().isLiteralSchema(value) and !supportsCondition(value, false, depth + 1)) return false;
    }
    return true;
}

fn requiredOnly(node: NodeId) ?NodeId {
    if (tree.kind(node) != .object or tree.object(node).count() != 1) return null;
    return field(node, "required");
}

fn writeRequiredChoice(keys: NodeId, positive: bool) !void {
    if (tree.kind(keys) != .array) return error.Invalid;
    const names = tree.array(keys).items;
    if (names.len == 0) return write(if (positive) "unknown" else "never");
    try write(if (positive) "(Record<" else "(");
    for (names, 0..) |key, index| {
        const name = string(key) orelse return error.Invalid;
        if (index > 0) try write(" | ");
        if (!positive) try write("{ ");
        try quoted(name);
        if (!positive) try write("?: never }");
    }
    try write(if (positive) ", unknown> | unknown[] | string | number | boolean | null)" else ")");
}

fn oneOfAnalysis() one_of.Analysis {
    return .{ .tree = &tree, .allocator = arena.allocator(), .openapi_30 = openapi_30 };
}

fn oneOfTarget(raw: NodeId) !NodeId {
    if (tree.kind(raw) != .object or tree.object(raw).count() != 1) return patchedSchema(raw);
    const ref = string(field(raw, "$ref")) orelse return patchedSchema(raw);
    return patchedSchema(try lookupRef(ref));
}

fn negatedPropertyObject(raw: NodeId) anyerror!?one_of.Shape {
    const analysis = oneOfAnalysis();
    var current = raw;
    for (0..100) |_| {
        const target = try oneOfTarget(current);
        if (target != current) {
            current = target;
            continue;
        }
        const branch = analysis.branch(current, false, false);
        if (branch == .object) return branch.object;
        const all_of = analysis.plainAllOf(current) orelse return null;
        if (all_of.len != 1) return null;
        current = all_of[0];
    }
    return null;
}

fn oneOfBranch(target: NodeId, assume_object: bool) !one_of.Branch {
    const analysis = oneOfAnalysis();
    const branches = analysis.plainAllOf(target) orelse return analysis.branch(target, assume_object, false);
    const allocator = arena.allocator();
    var props: syntax.ObjectBuilder = .empty;
    var required: std.ArrayList(NodeId) = .empty;
    var object_proven = assume_object or field(target, "type") != null;
    for (branches) |branch| {
        const child = try oneOfTarget(branch);
        const shape = analysis.openShape(child, true) orelse return .other;
        object_proven = object_proven or field(child, "type") != null;
        var fields = shape.properties.iterator();
        while (fields.next()) |entry| {
            const name = entry.key_ptr.*;
            if (props.get(name)) |current| {
                if (current != entry.value_ptr.*) return .other;
            } else try props.put(allocator, name, entry.value_ptr.*);
        }
        for (shape.required) |key| {
            if (!hasRequired(required.items, tree.string(key))) try required.append(allocator, key);
        }
    }
    if (!object_proven) return .other;
    return .{ .object = .{
        .properties = tree.object(try tree.addObject(props)),
        .required = required.items,
        .closed = false,
    } };
}

fn writeOneOfRemainder(value: one_of.Remainder, depth: usize) anyerror!void {
    switch (value) {
        .whole => try write("unknown"),
        .empty => try write("never"),
        .nullable_empty_object => try write("Record<string, never> | null"),
        .types => |mask| {
            var remaining = mask;
            for (one_of.type_names) |entry| {
                if (remaining & entry.mask != entry.mask) continue;
                if (remaining != mask) try write(" | ");
                try write(entry.name);
                remaining &= ~entry.mask;
            }
        },
        .literals => |items| for (items, 0..) |item, i| {
            if (i != 0) try write(" | ");
            try literalType(item, depth + 1);
        },
        .fields => |fields| {
            try write("(");
            try writeOneOfFields(fields, depth);
            try write(")");
        },
    }
}

fn writeOneOfFields(fields: []const one_of.Failure, depth: usize) !void {
    for (fields, 0..) |failure, i| {
        if (i != 0) try write(" | ");
        try write("{ ");
        try quoted(failure.name);
        try write(if (failure.missing) "?: " else ": ");
        try writeOneOfRemainder(failure.values, depth);
        try write(" }");
    }
}

fn writeOneOfDifference(difference: one_of.Difference, depth: usize) !void {
    try write("(");
    switch (difference) {
        .unchanged, .empty => unreachable,
        .values => |value| try writeOneOfRemainder(value, depth),
        .fields => |fields| try writeOneOfFields(fields, depth),
    }
    try write(")");
}

const Primitive = enum(u8) {
    string = 1,
    number = 2,
    boolean = 4,
    null = 8,

    fn ofValue(id: NodeId) u8 {
        return switch (tree.kind(id)) {
            .string => @backingInt(Primitive.string),
            .integer, .float, .number_string => @backingInt(Primitive.number),
            .bool => @backingInt(Primitive.boolean),
            .null => @backingInt(Primitive.null),
            else => 0,
        };
    }

    fn fromType(typ: []const u8) ?Primitive {
        if (byte_string.bytesEqual(typ, "integer")) return .number;
        inline for (.{ Primitive.string, .number, .boolean, .null }) |kind| {
            if (byte_string.bytesEqual(typ, @tagName(kind))) return kind;
        }
        return null;
    }
};

const PrimitiveDomain = struct {
    kinds: ?u8 = null,
    broad: u8 = 0,

    fn forType(v: NodeId, typ: []const u8) PrimitiveDomain {
        const kind = Primitive.fromType(typ) orelse return .{};
        const bit = @backingInt(kind);
        const narrow = switch (kind) {
            .string => tree.stringLimit(v) != .unbounded,
            .number => NumericBounds.classify(&tree, v, openapi_30, byte_string.bytesEqual(typ, "integer"), narrowing_limit) != .broad,
            else => false,
        };
        return .{ .kinds = bit, .broad = if (narrow) 0 else bit };
    }

    fn read(v: NodeId) PrimitiveDomain {
        if (tree.kind(v) != .object or projections.blobs.contains(v) or hasComposition(v) or
            field(v, "$ref") != null or field(v, "not") != null or field(v, "if") != null) return .{};
        if (field(v, "const")) |value| {
            const kind = Primitive.ofValue(value);
            return .{ .kinds = if (kind != 0) kind else null };
        }
        if (field(v, "enum")) |list| {
            if (tree.kind(list) != .array) return .{};
            var kinds: u8 = 0;
            for (tree.array(list).items) |item| {
                const kind = Primitive.ofValue(item);
                if (kind == 0) return .{};
                kinds |= kind;
            }
            return .{ .kinds = kinds };
        }
        const types = field(v, "type") orelse return .{};
        var domain: PrimitiveDomain = .{ .kinds = 0 };
        const items = if (tree.kind(types) == .array) tree.array(types).items else @as([]const NodeId, &.{types});
        for (items) |item| {
            const kind = forType(v, string(item) orelse return .{});
            domain.broad |= kind.broad;
            if (domain.kinds) |*kinds| {
                if (kind.kinds) |mask| kinds.* |= mask else domain.kinds = null;
            }
        }
        if (isNullable(v) and (domain.kinds == null or domain.kinds.? != 0)) {
            const bit = @backingInt(Primitive.null);
            domain.broad |= bit;
            if (domain.kinds) |*kinds| kinds.* |= bit;
        }
        return domain;
    }
};

fn pruneUnionChoice(item: NodeId, domain: PrimitiveDomain, covered: u8) !?NodeId {
    if (covered == 0) return item;
    if (domain.broad == 0) {
        if (domain.kinds) |mask| if (mask != 0 and mask & ~covered == 0) return null;
    }
    if (domain.broad != 0 or projections.blobs.contains(item) or hasComposition(item) or
        field(item, "$ref") != null or field(item, "not") != null or field(item, "if") != null) return item;
    if (field(item, "const") != null) return item;
    const list = field(item, "enum") orelse return item;
    if (tree.kind(list) != .array) return item;
    const items = tree.array(list).items;
    var retained: usize = 0;
    for (items) |value| retained += @intFromBool(Primitive.ofValue(value) & covered == 0);
    if (retained == items.len) return item;
    if (retained == 0) return null;
    var values: std.ArrayList(NodeId) = .empty;
    try values.ensureTotalCapacity(arena.allocator(), retained);
    for (items) |value| if (Primitive.ofValue(value) & covered == 0) values.appendAssumeCapacity(value);
    var copy = try copyObject(item);
    try copy.put(arena.allocator(), "enum", try tree.addArrayItems(values.items));
    return try tree.addObject(copy);
}

fn nestedAnyOf(v: NodeId) ?[]const NodeId {
    if (tree.kind(v) != .object or tree.object(v).count() != 1 or patchedSchema(v) != v or
        (modules_enabled and module_locations.contains(v))) return null;
    const list = field(v, "anyOf") orelse return null;
    if (tree.kind(list) != .array or tree.array(list).items.len == 0) return null;
    return tree.array(list).items;
}

fn flattenAnyOf(items: []const NodeId, depth: usize, result: *std.ArrayList(NodeId)) !void {
    for (items) |item| {
        const nested = if (depth < 100) nestedAnyOf(item) else null;
        if (nested) |branches| {
            try flattenAnyOf(branches, depth + 1, result);
        } else {
            try result.append(arena.allocator(), item);
        }
    }
}

fn writeAnyOf(raw: []const NodeId, discriminator: ?NodeId, separator: []const u8, depth: usize) anyerror!void {
    var flat: std.ArrayList(NodeId) = .empty;
    if (discriminator == null) for (raw) |item| {
        if (nestedAnyOf(item) == null) continue;
        try flattenAnyOf(raw, depth, &flat);
        break;
    };
    const items = if (flat.items.len == 0) raw else flat.items;
    var covered: u8 = 0;
    if (items.len > 1 and discriminator == null) {
        for (items) |item| covered |= PrimitiveDomain.read(try oneOfTarget(item)).broad;
    }
    var emitted = false;
    for (items) |item| {
        const choice = if (covered == 0) item else (try pruneUnionChoice(item, .read(try oneOfTarget(item)), covered)) orelse continue;
        if (emitted) try write(separator);
        emitted = true;
        if (requiredOnly(choice)) |keys| try writeRequiredChoice(keys, true) else try discriminatorItem(choice, discriminator, depth);
    }
    if (!emitted) try write("never");
}

fn arrayAlternative(raw: NodeId, depth: usize) anyerror!?NodeId {
    if (depth > 100) return null;
    const target = try oneOfTarget(raw);
    if (target != raw) return arrayAlternative(target, depth + 1);
    const typ = string(field(target, "type")) orelse return null;
    return if (byte_string.bytesEqual(typ, "array") and
        !tree.object(target).containsAnyKeyword(&.{ .@"$ref", .@"$dynamicRef" })) target else null;
}

fn allowsEmptyArray(target: NodeId) bool {
    if (hasComposition(target) or field(target, "not") != null or field(target, "if") != null) return false;
    if ((tree.lengthBound(field(target, "minItems")) orelse 0) > 0) return false;
    if (field(target, "contains") != null and (tree.lengthBound(field(target, "minContains")) orelse 1) > 0) return false;
    if (field(target, "const")) |value| if (value != .empty_array) return false;
    if (field(target, "enum")) |values| {
        return tree.kind(values) == .array and std.mem.findScalar(NodeId, tree.array(values).items, .empty_array) != null;
    }
    return true;
}

fn overlappingEmptyArray(items: []const NodeId) !bool {
    var matched = false;
    for (items) |item| {
        const target = (try arrayAlternative(item, 0)) orelse continue;
        if (!allowsEmptyArray(target)) continue;
        if (matched) return true;
        matched = true;
    }
    return false;
}

fn writeOneOf(items: []const NodeId, discriminator: ?NodeId, object: bool, separator: []const u8, depth: usize) anyerror!void {
    const analysis = oneOfAnalysis();
    const allocator = arena.allocator();
    const Choice = struct { target: NodeId, branch: one_of.Branch };
    const choices: []Choice = if (items.len > 1 and !(legacy_discriminator and discriminator != null))
        try allocator.alloc(Choice, items.len)
    else
        &.{};
    defer if (choices.len != 0) allocator.free(choices);
    for (choices, items[0..choices.len]) |*choice, item| {
        const target = try oneOfTarget(item);
        choice.* = .{ .target = target, .branch = try oneOfBranch(target, object) };
    }
    var differences: std.ArrayList(one_of.Difference) = .empty;
    defer differences.deinit(allocator);
    var covered: u8 = 0;
    if (discriminator == null) candidates: for (choices, 0..) |choice, i| {
        const domain = PrimitiveDomain.read(choice.target);
        if (domain.broad == 0) continue;
        for (choices, 0..) |other, j| {
            if (i == j) continue;
            if (choice.target == other.target or try analysis.difference(choice.branch, other.branch) != .unchanged) continue :candidates;
        }
        covered |= domain.broad;
    };
    const exclude_empty_array = items.len > 1 and try overlappingEmptyArray(items);
    var emitted = false;
    branches: for (items, 0..) |item, i| {
        differences.clearRetainingCapacity();
        var members: usize = 1;
        for (choices, 0..) |other, j| {
            if (i == j) continue;
            if (choices[i].target == other.target) continue :branches;
            switch (try analysis.difference(choices[i].branch, other.branch)) {
                .empty => continue :branches,
                .unchanged => {},
                else => |difference| {
                    const count = switch (difference) {
                        .fields => |fields| fields.len,
                        .values => |values| if (values == .literals) values.literals.len else 1,
                        else => unreachable,
                    };
                    if (count > max_one_of_intersection_members / members) continue;
                    members *= count;
                    try differences.append(allocator, difference);
                },
            }
        }
        const choice = if (covered == 0 or differences.items.len != 0) item else (try pruneUnionChoice(item, .read(choices[i].target), covered)) orelse continue;
        if (emitted) try write(separator);
        emitted = true;
        if (differences.items.len != 0) try write("((");
        const array = if (exclude_empty_array) try arrayAlternative(choice, 0) else null;
        const add_minimum = if (array) |target| (tree.lengthBound(field(target, "minItems")) orelse 0) == 0 else false;
        if (add_minimum and array == choice) {
            var nonempty = try copyObject(choice);
            try nonempty.put(allocator, "minItems", try tree.addInteger(1));
            try schema(try tree.addObject(nonempty), depth);
        } else if (add_minimum) {
            try write("((");
            try discriminatorItem(choice, discriminator, depth);
            try write(") & (readonly [unknown, ...unknown[]] | null))");
        } else if (requiredOnly(choice)) |keys| {
            try writeRequiredChoice(keys, true);
        } else {
            try discriminatorItem(choice, discriminator, depth);
        }
        if (differences.items.len != 0) {
            try write(")");
            for (differences.items) |difference| {
                try write(" & ");
                try writeOneOfDifference(difference, depth);
            }
            try write(")");
        }
    }
    if (!emitted) try write("never");
}

fn overlappingLegacyNull(items: []const NodeId) !bool {
    var matched = false;
    for (items) |item| {
        const target = try resolve(item);
        if (!isNullable(target) or hasComposition(target) or field(target, "not") != null) continue;
        if (matched) return true;
        matched = true;
    }
    return false;
}

fn schemaNonNullInner(v: NodeId, depth: usize) anyerror!void {
    if (field(v, "$defs")) |defs| if (tree.kind(defs) != .object) return error.Invalid;
    if (string(field(v, "$ref"))) |ref| {
        if (modules_enabled and tree.object(v).count() == 1) {
            const target = try lookupRef(ref);
            if (module_locations.get(target)) |index| {
                const location = module_nodes.items[index];
                if (location.owner != null or (module_exports and module_fragment)) {
                    _ = try resolve(v);
                    try moduleType(location, if (defaults_required) .schemas else .optionalSchemas, ref);
                    return;
                }
            }
        }
        if (tree.object(v).count() == 1 and try writeDirectSchemaReference(ref)) return;
        // `items` and `prefixItems` constrain array branches even when the
        // sibling omits `type`. Preserve all explicitly declared types of the
        // referenced schema, including non-array branches such as null.
        const has_array_keywords = tree.object(v).containsAnyKeyword(&.{ .items, .prefixItems, .minItems, .maxItems }) or containsLengthBounds(v) != null;
        var inferred_types: ?NodeId = null;
        var generic_array = false;
        if (has_array_keywords and field(v, "type") == null) {
            const target = try resolve(v);
            if (field(target, "allOf") != null or field(target, "oneOf") != null or field(target, "anyOf") != null) {
                generic_array = true;
            } else if (field(target, "type")) |target_type| {
                if (tree.kind(target_type) == .string and byte_string.bytesEqual(tree.string(target_type), "array")) {
                    inferred_types = target_type;
                } else if (tree.kind(target_type) == .array) {
                    for (tree.array(target_type).items) |typ| {
                        if (tree.kind(typ) == .string and byte_string.bytesEqual(tree.string(typ), "array")) {
                            inferred_types = target_type;
                            break;
                        }
                    }
                }
            } else generic_array = true;
        }
        // A 3.1 Schema Object can restrict a referenced object's properties
        // using a sibling required list, even when it defines no properties.
        if (field(v, "required")) |required| {
            var reference: syntax.ObjectBuilder = .empty;
            try reference.put(arena.allocator(), "$ref", try tree.addString(ref));
            var copy: syntax.ObjectBuilder = .empty;
            var entries = tree.object(v).iterator();
            while (entries.next()) |entry| {
                if (entry.keyword == .@"$ref" or entry.keyword == .nullable or entry.keyword == .unevaluatedItems) continue;
                try copy.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
            }
            if (inferred_types) |types| try copy.put(arena.allocator(), "type", types);
            try write("(");
            try requiredSchema(try tree.addObject(reference), required, depth + 1);
            const siblings = tree.object(v).containsAnyKeyword(&.{ .type, .properties, .@"enum", .@"const", .additionalProperties, .patternProperties, .allOf, .oneOf, .anyOf }) or
                try forbidsEmptyPropertyName(v);
            if (siblings) {
                try write(" & (");
                try referenceSibling(try tree.addObject(copy), depth + 1);
                try write(")");
            }
            if (generic_array) try arrayReferenceConstraint(v, ref, depth + 1);
            try write(")");
            return;
        }
        const prefix = "#/components/schemas/";
        const pointer = try decodeFragmentAtReference(ref);
        const siblings = inferred_types != null or tree.object(v).containsAnyKeyword(&.{ .type, .properties, .@"enum", .@"const", .additionalProperties, .patternProperties, .allOf, .oneOf, .anyOf }) or
            try forbidsEmptyPropertyName(v);
        if (siblings or generic_array) try write("(");
        if (byte_string.startsWith(pointer, "#/x-openapi-content-mapper-documents/") or
            (!byte_string.startsWith(pointer, prefix) and !byte_string.startsWith(pointer, "#/$defs/")) or
            (byte_string.startsWith(pointer, prefix) and containsAny(pointer[prefix.len..], "/")) or
            (byte_string.startsWith(pointer, "#/$defs/") and containsAny(pointer["#/$defs/".len..], "/")))
        {
            _ = try resolve(v);
            const existing = external_schema_indices.get(ref);
            // Module export probing can roll back the pending list. Stale
            // indices must not suppress a reference introduced by a later probe.
            if (existing == null or existing.? >= external_schemas.items.len or
                !byte_string.bytesEqual(external_schemas.items[existing.?], ref))
            {
                try external_schema_indices.put(ref, external_schemas.items.len);
                try external_schemas.append(arena.allocator(), ref);
            }
            try write("__externalSchemas[");
            try quoted(ref);
            try write("]");
        } else if (byte_string.startsWith(pointer, "#/$defs/") and !containsAny(pointer["#/$defs/".len..], "/")) {
            _ = try resolve(v);
            try write("$defs[");
            const name = try json_pointer.decodeToken(arena.allocator(), pointer["#/$defs/".len..]);
            try recordReferenceToken(ref, name);
            try referenceName(name);
            try write("]");
        } else {
            _ = try resolve(v);
            try write("components[\"schemas\"][");
            const name = try json_pointer.decodeToken(arena.allocator(), pointer[prefix.len..]);
            try recordReferenceToken(ref, name);
            try referenceName(name);
            try write("]");
        }
        if (siblings) {
            try write(" & (");
            var copy: syntax.ObjectBuilder = .empty;
            var it = tree.object(v).iterator();
            while (it.next()) |entry| {
                if (entry.keyword == .@"$ref" or entry.keyword == .nullable or entry.keyword == .unevaluatedItems) continue;
                try copy.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
            }
            if (inferred_types) |types| try copy.put(arena.allocator(), "type", types);
            try referenceSibling(try tree.addObject(copy), depth + 1);
            try write(")");
        }
        if (generic_array) try arrayReferenceConstraint(v, ref, depth + 1);
        if (siblings or generic_array) try write(")");
        return;
    }
    if (!hasComposition(v)) return schemaBase(v, depth);
    const has_literals = field(v, "const") != null or field(v, "enum") != null;
    const legacy_nullable = openapi_30 and isNullable(v);
    if (has_literals and !legacy_nullable) {
        const choices = field(v, "oneOf") orelse return schemaBase(v, depth);
        if (tree.kind(choices) != .array or tree.array(choices).items.len == 0) return schemaBase(v, depth);
    }
    const has_type = field(v, "type") != null;
    const core = if (try redundantObjectCore(v)) false else has_type or try hasCompositionCore(v);
    const object_constraint = core and !has_type and !has_literals and field(v, "anyOf") != null;
    if (object_constraint) {
        try write("((");
        try schemaBase(v, depth);
        try write(") extends infer Shape ? (");
    }
    var emitted = false;
    inline for (.{ "oneOf", "anyOf", "allOf" }) |kind| {
        if (field(v, kind)) |list| {
            const all_of = comptime byte_string.bytesEqual(kind, "allOf");
            if (tree.kind(list) != .array or tree.array(list).items.len == 0) return error.Unsupported;
            const items = tree.array(list).items;
            const multiline = items.len >= multiline_composition_count;
            const metadata = if (all_of) field(v, "required") else field(v, "discriminator");
            if (emitted) try write(" & ");
            emitted = true;
            if (multiline) try write(open_group) else if (!all_of) try write("(");
            const separator = if (multiline)
                (if (all_of) type_layout.line ++ "& " else next_variant)
            else
                (if (all_of) " & " else " | ");
            if (comptime byte_string.bytesEqual(kind, "oneOf")) {
                const typ = string(field(v, "type"));
                try writeOneOf(items, metadata, typ != null and byte_string.bytesEqual(typ.?, "object") and !isNullable(v), separator, depth + 1);
            } else if (all_of) {
                for (items, 0..) |item, i| {
                    if (i > 0) try write(separator);
                    try write("(");
                    try allOfItem(item, metadata, depth + 1);
                    try write(")");
                }
            } else {
                try writeAnyOf(items, metadata, separator, depth + 1);
            }
            if (multiline) try write(close_group) else if (!all_of) try write(")");
            if (comptime byte_string.bytesEqual(kind, "oneOf")) {
                if (openapi_30 and items.len > 1 and try overlappingLegacyNull(items)) try write(" & {}");
            }
        }
    }
    if (object_constraint) {
        try write(") extends infer T ? unknown extends T ? Shape | unknown[] | string | number | boolean | null : T extends readonly unknown[] ? T : T extends object ? T & Shape : T : never : never)");
    } else if (core) {
        try write(" & (");
        try schemaBase(v, depth);
        if (legacy_nullable and !has_literals) try write(" | null");
        try write(")");
    }
}
fn redundantObjectCore(v: NodeId) !bool {
    const typ = string(field(v, "type")) orelse return false;
    if (!byte_string.bytesEqual(typ, "object")) return false;
    const list = field(v, "oneOf") orelse return false;
    if (tree.kind(list) != .array or field(v, "allOf") != null or field(v, "anyOf") != null or isNullable(v)) return false;
    const items = tree.array(list).items;
    var has_saturated = false;
    for (items) |item| {
        if (saturatedObjectKeys(item) != null) has_saturated = true;
    }
    if (!has_saturated or try hasCompositionCore(v)) return false;
    for (items) |item| {
        const target = resolve(item) catch return false;
        const name = string(field(target, "type")) orelse name: {
            const branches = field(target, "allOf") orelse return false;
            if (tree.kind(branches) != .array) return false;
            for (tree.array(branches).items) |branch| {
                const resolved = resolve(branch) catch return false;
                if (!isNullable(resolved) and byte_string.bytesEqual(string(field(resolved, "type")) orelse "", "object")) break :name "object";
            }
            return false;
        };
        if (isNullable(target) or !byte_string.bytesEqual(name, "object")) return false;
    }
    return true;
}
fn sameReferenceTarget(left_ref: []const u8, right_ref: []const u8) bool {
    if (right_ref.len == 0 or right_ref[0] != '#') return false;
    const left = lookupRefInner(left_ref) catch return false;
    const right = lookupRefInner(right_ref) catch return false;
    if (tree.kind(left) != .object or tree.kind(right) != .object or tree.object(left).count() == 0 or tree.object(right).count() == 0) return false;
    // Aliases retain the same node ID. Preserve the existing treatment of
    // empty maps, which do not identify named schemas.
    return left == right;
}
fn discriminatorTarget(target: []const u8) anyerror!NodeId {
    if (target.len > 0 and target[0] == '#') return resolveReference(target);
    const schemas = field(field(document, "components") orelse return error.Invalid, "schemas") orelse return error.Invalid;
    return resolve(fieldDynamic(schemas, target) orelse return error.Invalid);
}
fn sameSchema(left: NodeId, right: NodeId) bool {
    return tree.kind(left) == .object and tree.kind(right) == .object and tree.object(left).count() > 0 and tree.object(right).count() > 0 and left == right;
}
fn copyObject(value: NodeId) !syntax.ObjectBuilder {
    var copy: syntax.ObjectBuilder = .empty;
    if (tree.kind(value) != .object) return error.Invalid;
    var entries = tree.object(value).iterator();
    while (entries.next()) |entry| try copy.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
    return copy;
}
// Inherited models share their parent's mapping. Resolve it once instead of
// rescanning every destination for each derived model, preserving label order.
fn discriminatorMappingValues(mapping: NodeId, target: NodeId) ![]const []const u8 {
    if (tree.kind(mapping) != .object) return error.Invalid;
    if (!discriminator_mapping_values.contains(mapping)) {
        var grouped: DiscriminatorMappings = .init(arena.allocator());
        var entries = tree.object(mapping).iterator();
        while (entries.next()) |entry| {
            const destination = string(entry.value_ptr.*) orelse return error.Invalid;
            const resolved = try discriminatorTarget(destination);
            if (tree.kind(resolved) != .object or tree.object(resolved).count() == 0) continue;
            const group = try grouped.getOrPut(resolved);
            if (!group.found_existing) group.value_ptr.* = .empty;
            try group.value_ptr.append(arena.allocator(), entry.key_ptr.*);
        }
        try discriminator_mapping_values.put(mapping, grouped);
    }
    const values = discriminator_mapping_values.get(mapping).?.get(target) orelse return &.{};
    return values.items;
}

fn declaredDiscriminatorTag(target: NodeId, property: []const u8) ?NodeId {
    const properties = field(target, "properties") orelse return null;
    const tag = fieldDynamic(properties, property) orelse return null;
    return if (field(tag, "const") != null or field(tag, "enum") != null) tag else null;
}

fn registerDiscriminatorTarget(ref: []const u8, disc: NodeId) anyerror!void {
    const property = string(field(disc, "propertyName")) orelse return error.Invalid;
    const target = try discriminatorTarget(ref);
    if (!legacy_discriminator) return;
    if (tree.kind(target) != .object or tree.object(target).count() == 0) return;
    const declared_tag = declaredDiscriminatorTag(target, property);
    if (declared_tag != null and isRequired(target, property)) return;
    const types = field(target, "type");
    var has_object = if (string(types)) |typ| byte_string.bytesEqual(typ, "object") else false;
    if (types) |value| if (tree.kind(value) == .array) {
        for (tree.array(value).items) |item| {
            if (string(item)) |typ| if (byte_string.bytesEqual(typ, "object")) {
                has_object = true;
                break;
            };
        }
    };
    if (!has_object and field(target, "allOf") == null) return;
    if (string(field(disc, "defaultMapping"))) |fallback| {
        if (sameSchema(target, try discriminatorTarget(fallback))) return;
    }
    const identity = target;
    const previous_target = discriminator_targets.get(identity);
    var applied = if (previous_target) |previous| previous.properties else hashes.StringMap(void).init(arena.allocator());
    if (applied.contains(property)) return;
    var patched = try copyObject(if (previous_target) |previous| previous.schema else target);
    var properties = try copyObject(field(try tree.addObject(patched), "properties") orelse .empty_object);
    if (declared_tag == null) {
        try properties.put(arena.allocator(), property, try inferredDiscriminatorTag(ref, disc, target, properties.get(property)));
        try patched.put(arena.allocator(), "properties", try tree.addObject(properties));
    }
    var required: std.ArrayList(NodeId) = .empty;
    if (patched.get("required")) |existing| {
        if (tree.kind(existing) != .array) return error.Invalid;
        try required.appendSlice(arena.allocator(), tree.array(existing).items);
    }
    if (!isRequired(try tree.addObject(patched), property)) try required.append(arena.allocator(), try tree.addString(property));
    try patched.put(arena.allocator(), "required", try tree.addArrayItems(required.items));
    try applied.put(property, {});
    try discriminator_targets.put(identity, .{ .schema = try tree.addObject(patched), .properties = applied });
    try patched_schemas.put(identity);
}

fn inferredDiscriminatorTag(ref: []const u8, disc: NodeId, target: NodeId, existing: ?NodeId) !NodeId {
    var values: std.ArrayList(NodeId) = .empty;
    if (field(disc, "mapping")) |mapping| {
        for (try discriminatorMappingValues(mapping, target)) |key| try values.append(arena.allocator(), try tree.addString(key));
    }
    if (values.items.len == 0) {
        const pointer = if (ref.len > 0 and ref[0] == '#') try decodeFragmentAtReference(ref) else ref;
        const name = if (lastIndexOf(pointer, '/')) |slash| try json_pointer.decodeToken(arena.allocator(), pointer[slash + 1 ..]) else pointer;
        try values.append(arena.allocator(), try tree.addString(name));
    }
    var tag: syntax.ObjectBuilder = .empty;
    if (existing) |previous| {
        if (tree.kind(previous) == .object) {
            var entries = tree.object(previous).iterator();
            while (entries.next()) |entry| {
                if (byte_string.bytesEqual(entry.key_ptr.*, "description") or byte_string.bytesEqual(entry.key_ptr.*, "readOnly")) try tag.put(arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
            }
        }
    }
    try tag.put(arena.allocator(), "type", try tree.addString("string"));
    try tag.put(arena.allocator(), "enum", try tree.addArrayItems(values.items));
    return tree.addObject(tag);
}
const discriminator_depth_limit = 100;
fn scanDiscriminators(comptime collect: bool, value: NodeId, is_map: bool, depth: usize, inheritance: if (collect) *std.bit_set.Dynamic else void) anyerror!bool {
    if (depth > discriminator_depth_limit) return error.Unsupported;
    if (!tree.needsDiscriminatorWalk(value, discriminator_depth_limit - depth, collect)) return false;
    var has_all_of = false;
    if (tree.kind(value) == .array) {
        for (tree.array(value).items) |item| {
            if (skipScalarChild(item, depth)) continue;
            if (try scanDiscriminators(collect, item, false, depth + 1, inheritance)) has_all_of = true;
        }
    } else if (tree.kind(value) == .object) {
        const object = tree.object(value);
        if (collect and !is_map) if (object.getKnown("discriminator")) |disc| {
            if (field(disc, "mapping")) |mapping| {
                if (tree.kind(mapping) != .object) return error.Invalid;
                const is_union = object.containsAnyKeyword(&.{ .oneOf, .anyOf });
                for (tree.object(mapping).values()) |target| {
                    const ref = string(target) orelse return error.Invalid;
                    if (is_union) {
                        _ = try discriminatorTarget(ref);
                    } else {
                        try registerDiscriminatorTarget(ref, disc);
                    }
                }
            }
        };
        const keys = object.keys();
        for (object.keywords(), object.values(), 0..) |keyword, child, index| {
            if (collect and !is_map and keyword == .allOf) has_all_of = true;
            if (skipScalarChild(child, depth)) continue;
            const bundle_documents = keyword == .@"x-openapi-content-mapper-documents";
            if (!is_map and !bundle_documents and
                (dataKeyword(keyword) or (keyword == .other and byte_string.startsWith(keys[index], "x-")))) continue;
            if (try scanDiscriminators(collect, child, !is_map and (anchorMapKey(keyword) or bundle_documents), depth + 1, inheritance)) has_all_of = true;
        }
    }
    if (collect and has_all_of) inheritance.set(@backingInt(value));
    return has_all_of;
}
// URI identifiers require the host's URL resolver. Keep ordinary documents
// on the single-parse Wasm path; only scoped documents need normalization.
fn mayNeedUriResolution() bool {
    // A conservative flat-column filter avoids walking every child when
    // nothing can require URI scopes. Candidate keys in data/maps still take
    // the original context-sensitive walk, preserving its exclusions.
    const tags = tree.members.items(.keyword);
    const bytes = std.mem.sliceAsBytes(tags);
    const candidates = [_]u8{ @backingInt(syntax.Keyword.@"$id"), @backingInt(syntax.Keyword.@"$self"), @backingInt(syntax.Keyword.@"$ref"), @backingInt(syntax.Keyword.@"$dynamicRef"), @backingInt(syntax.Keyword.@"$dynamicAnchor"), @backingInt(syntax.Keyword.discriminator) };
    var index: usize = 0;
    while (index < tags.len) {
        index = scanner.findAny(bytes, index, &candidates);
        if (index == tags.len) break;
        const tag = tags[index];
        const value = tree.members.items(.value)[index];
        index += 1;
        switch (tag) {
            .@"$id", .@"$self", .@"$dynamicRef", .@"$dynamicAnchor" => return true,
            .@"$ref" => if (string(value)) |ref| {
                if (ref.len == 0 or ref[0] != '#') return true;
            },
            .discriminator => {
                if (field(value, "mapping")) |mapping| {
                    if (tree.kind(mapping) == .object) for (tree.object(mapping).values()) |target| {
                        if (string(target)) |ref| if (ref.len > 0 and ref[0] != '#') return true;
                    };
                }
                if (string(field(value, "defaultMapping"))) |ref| if (ref.len > 0 and ref[0] != '#') return true;
            },
            else => {},
        }
    }
    return false;
}
fn needsUriResolution(value: NodeId, context: syntax.Keyword, depth: usize) bool {
    if (depth > 100) return false;
    const is_map = anchorMapKey(context) or context == .componentResponses;
    if (tree.kind(value) == .array) {
        for (tree.array(value).items) |item| if (needsUriResolution(item, .other, depth + 1)) return true;
    } else if (tree.kind(value) == .object) {
        if (!is_map and (field(value, "$id") != null or field(value, "$dynamicRef") != null or field(value, "$dynamicAnchor") != null or (depth == 0 and field(value, "$self") != null))) return true;
        if (!is_map) {
            if (string(field(value, "$ref"))) |ref| {
                if (ref.len == 0 or ref[0] != '#') return true;
            }
            if (field(value, "discriminator")) |discriminator| {
                if (field(discriminator, "mapping")) |mapping| {
                    if (tree.kind(mapping) == .object) {
                        var targets = tree.object(mapping).iterator();
                        while (targets.next()) |target| {
                            if (string(target.value_ptr.*)) |ref| {
                                if (ref.len > 0 and ref[0] != '#' and !hasComponentSchema(ref)) return true;
                            }
                        }
                    }
                }
                if (string(field(discriminator, "defaultMapping"))) |ref| {
                    if (ref.len > 0 and ref[0] != '#' and !hasComponentSchema(ref)) return true;
                }
            }
        }
        var entries = tree.object(value).iterator();
        while (entries.next()) |entry| {
            const key = entry.key_ptr.*;
            if ((context == .paths or context == .responses) and byte_string.startsWith(key, "x-")) continue;
            if (!is_map and (byte_string.startsWith(key, "x-") or dataKeyword(entry.keyword))) continue;
            const child_context: syntax.Keyword = if (is_map) .other else if (context == .components and entry.keyword == .responses) .componentResponses else entry.keyword;
            if (needsUriResolution(entry.value_ptr.*, child_context, depth + 1)) return true;
        }
    }
    return false;
}
fn hasComponentSchema(name: []const u8) bool {
    const components = field(document, "components") orelse return false;
    const schemas = field(components, "schemas") orelse return false;
    return fieldDynamic(schemas, name) != null;
}
fn inheritedDiscriminator(value: NodeId) anyerror!?NodeId {
    if (tree.kind(value) != .object or tree.object(value).count() == 0) return null;
    const identity = value;
    if (inherited_discriminators.get(identity)) |cached| return cached;
    const Frame = struct { schema: NodeId, next: usize = 0, found: ?NodeId = null };
    var pending: std.ArrayList(Frame) = .empty;
    try pending.append(arena.allocator(), .{ .schema = value });
    // Explicit frames permit long reference chains without native recursion.
    // A cached placeholder stops composition cycles while searching parents.
    try inherited_discriminators.put(identity, null);
    while (pending.items.len > 0) {
        const current = &pending.items[pending.items.len - 1];
        if (field(current.schema, "discriminator")) |disc| {
            if (!tree.object(current.schema).containsAnyKeyword(&.{ .oneOf, .anyOf })) current.found = disc;
        } else {
            if (field(current.schema, "allOf")) |parents| {
                if (tree.kind(parents) != .array) return error.Invalid;
                if (current.next < tree.array(parents).items.len) {
                    const parent = tree.array(parents).items[current.next];
                    current.next += 1;
                    const target = if (field(parent, "discriminator") != null) parent else try resolve(parent);
                    if (tree.kind(target) != .object or tree.object(target).count() == 0) continue;
                    const target_identity = target;
                    if (inherited_discriminators.get(target_identity)) |cached| {
                        if (cached) |disc| current.found = disc;
                        continue;
                    }
                    try inherited_discriminators.put(target_identity, null);
                    try pending.append(arena.allocator(), .{ .schema = target });
                    continue;
                }
            }
        }
        const found = current.found;
        try inherited_discriminators.put(current.schema, found);
        _ = pending.pop();
        if (pending.items.len == 0) return found;
        if (found) |disc| pending.items[pending.items.len - 1].found = disc;
    }
    return null;
}
inline fn skipScalarChild(value: NodeId, depth: usize) bool {
    // Keep the original depth-limit diagnostic even for a scalar at depth 101.
    return depth < 100 and switch (tree.kind(value)) {
        .object, .array => false,
        else => true,
    };
}
fn scanInheritedDiscriminators(value: NodeId, context: syntax.Keyword, path: *[discriminator_depth_limit + 1]json_pointer.Segment, depth: usize, inheritance: std.bit_set.Dynamic) anyerror!void {
    if (depth > discriminator_depth_limit) return error.Unsupported;
    // The explicit walk already checks the depth of branches that cannot inherit.
    if (!inheritance.isSet(@backingInt(value))) return;
    const is_map = anchorMapKey(context) or context == .componentResponses or context == .@"x-openapi-content-mapper-documents";
    if (tree.kind(value) == .array) {
        for (tree.array(value).items, 0..) |item, i| {
            if (skipScalarChild(item, depth)) continue;
            path[depth] = .{ .index = i };
            try scanInheritedDiscriminators(item, .other, path, depth + 1, inheritance);
        }
    } else if (tree.kind(value) == .object) {
        if (!is_map and field(value, "allOf") != null and field(value, "discriminator") == null) {
            if (try inheritedDiscriminator(value)) |disc| try registerDiscriminatorTarget(try json_pointer.encodeFragment(arena.allocator(), path[0..depth]), disc);
        }
        var entries = tree.object(value).iterator();
        while (entries.next()) |entry| {
            const key = entry.key_ptr.*;
            const bundle_documents = entry.keyword == .@"x-openapi-content-mapper-documents";
            if ((context == .paths or context == .responses) and byte_string.startsWith(key, "x-")) continue;
            if (!is_map and !bundle_documents and (byte_string.startsWith(key, "x-") or dataKeyword(entry.keyword))) continue;
            const child_context: syntax.Keyword = if (is_map) .other else if (context == .components and entry.keyword == .responses) .componentResponses else entry.keyword;
            if (skipScalarChild(entry.value_ptr.*, depth)) continue;
            path[depth] = .{ .key = key };
            try scanInheritedDiscriminators(entry.value_ptr.*, child_context, path, depth + 1, inheritance);
        }
    }
}
fn discriminatorItem(item: NodeId, discriminator: ?NodeId, depth: usize) anyerror!void {
    const disc = discriminator orelse return schema(item, depth);
    if (tree.kind(disc) != .object) return error.Invalid;
    const property = string(field(disc, "propertyName")) orelse return error.Invalid;
    if (!legacy_discriminator) return schema(item, depth);
    const ref = string(field(item, "$ref")) orelse return schema(item, depth);
    const original_ref = if (projections.referenceSource(ref)) |source|
        string(field(source, "$ref")) orelse return schema(item, depth)
    else
        ref;
    const target_schema = try resolveReference(ref);
    if (declaredDiscriminatorTag(target_schema, property) != null) {
        if (isRequired(patchedSchema(target_schema), property)) return schema(item, depth);
        try useTypeHelper(.__RequiredOnObjects);
        try schema(item, depth);
        try write(", ");
        try quoted(property);
        try write(">");
        return;
    }
    const pointer = try decodeFragmentAtReference(original_ref);
    if (pointer.len <= 1) return schema(item, depth);
    const fallback = if (lastIndexOf(pointer, '/')) |last_slash|
        try json_pointer.decodeToken(arena.allocator(), pointer[last_slash + 1 ..])
    else
        pointer[1..];
    // Requiring a schema-name literal would exclude valid unmapped fallback values.
    if (string(field(disc, "defaultMapping"))) |target| {
        const equivalent_pointer = target.len > 0 and target[0] == '#' and byte_string.bytesEqual(try decodeFragmentAtReference(target), pointer);
        if (equivalent_pointer or byte_string.bytesEqual(target, fallback) or sameReferenceTarget(original_ref, target)) return schema(item, depth);
    }
    var values: std.ArrayList([]const u8) = .empty;
    if (field(disc, "mapping")) |mapping| {
        if (tree.kind(mapping) != .object) return error.Invalid;
        var entries = tree.object(mapping).iterator();
        while (entries.next()) |entry| {
            const target = string(entry.value_ptr.*) orelse return error.Invalid;
            const equivalent_pointer = target.len > 0 and target[0] == '#' and byte_string.bytesEqual(try decodeFragmentAtReference(target), pointer);
            if (equivalent_pointer or byte_string.bytesEqual(target, fallback) or sameReferenceTarget(original_ref, target)) try values.append(arena.allocator(), entry.key_ptr.*);
        }
    }
    if (values.items.len == 0) try values.append(arena.allocator(), fallback);
    const multiline = values.items.len >= multiline_composition_count;
    try write(if (multiline) open_group else "(");
    const separator = if (multiline) next_variant else " | ";
    for (values.items, 0..) |value, i| {
        if (i > 0) try write(separator);
        try useTypeHelper(.__Discriminated);
        try schema(item, depth);
        try write(", ");
        try quoted(property);
        try write(", ");
        try quoted(value);
        try write(">");
    }
    try write(if (multiline) close_group else ")");
}
fn allOfItem(item: NodeId, parent_required: ?NodeId, depth: usize) anyerror!void {
    const target = if (field(item, "discriminator") != null) item else try resolve(item);
    const constraint = patchedSchema(target);
    if (field(constraint, "type")) |types| {
        if (tree.kind(types) == .array) {
            var object = try copyObject(constraint);
            try object.put(arena.allocator(), "type", try tree.addString("object"));
            if (try openObjectIntersection(try tree.addObject(object)) and try transparentAllOfReference(item, target)) {
                if (tree.array(types).items.len == 0) return error.Invalid;
                try write("(");
                for (tree.array(types).items, 0..) |typ, index| {
                    if (tree.kind(typ) != .string) return error.Invalid;
                    if (index > 0) try write(" | ");
                    try object.put(arena.allocator(), "type", typ);
                    try intersectionObject(try tree.addObject(object), depth);
                }
                try write(")");
                return;
            }
        }
    }
    if (try openObjectIntersection(constraint) and try transparentAllOfReference(item, target)) return intersectionObject(constraint, depth);
    const disc = if (legacy_discriminator) try inheritedDiscriminator(target) else null;
    const property = if (disc) |value| string(field(value, "propertyName")) else null;
    if (property != null) try useTypeHelper(.__OmitDiscriminator);
    try requiredSchema(item, parent_required, depth);
    if (property) |key| {
        try write(", ");
        try quoted(key);
        try write(">");
    }
}
fn transparentAllOfReference(item: NodeId, target: NodeId) !bool {
    // Constraints anywhere in the alias chain can change the inherited shape.
    var current = item;
    while (current != target) {
        if (try hasCompositionCore(current) or isNullable(current) or
            (!openapi_30 and tree.stringLimit(current) != .unbounded) or
            tree.object(current).containsAnyKeyword(&.{ .required, .items, .prefixItems, .minItems, .maxItems })) return false;
        const ref = string(field(current, "$ref")) orelse return false;
        current = try lookupRef(ref);
    }
    return true;
}
fn intersectionObject(constraint: NodeId, depth: usize) anyerror!void {
    if (try openObjectIntersection(constraint)) {
        try write(if (isNullable(constraint)) "(Record<string, unknown> | null)" else "Record<string, unknown>");
    } else try schema(constraint, depth);
}
fn requiredSchema(item: NodeId, parent_required: ?NodeId, depth: usize) anyerror!void {
    const required = parent_required orelse .empty_array;
    if (tree.kind(required) != .array) return error.Invalid;
    if (tree.kind(item) != .object) return schema(item, depth);
    const inherited = tree.array(required).items;
    if (field(item, "$ref") != null) {
        if (inherited.len == 0) return schema(item, depth);
        for (inherited) |key| {
            if (tree.kind(key) != .string) return error.Invalid;
        }
        try useTypeHelper(.__RequiredOnObjects);
        try schema(item, depth);
        try write(", ");
        for (inherited, 0..) |key, i| {
            if (i > 0) try write(" | ");
            try quoted(tree.string(key));
        }
        try write(">");
        return;
    }
    const patched = patchedSchema(item);
    const own = requiredEntries(patched);
    if (own.len == 0 and inherited.len == 0) return schema(item, depth);
    const properties = field(patched, "properties") orelse .empty_object;
    var merged: std.ArrayList(NodeId) = .empty;
    for (own) |key| {
        const name = string(key) orelse return error.Invalid;
        if (fieldDynamic(properties, name) != null) try merged.append(arena.allocator(), key);
    }
    const retained = merged.items.len;
    for (inherited) |key| {
        const name = string(key) orelse return error.Invalid;
        if (fieldDynamic(properties, name) != null) try merged.append(arena.allocator(), key);
    }
    if (retained == own.len and merged.items.len == own.len) return schema(item, depth);
    var copy = try copyObject(patched);
    try copy.put(arena.allocator(), "required", try tree.addArrayItems(merged.items));
    try schema(try tree.addObject(copy), depth);
}
fn literalType(value: NodeId, depth: usize) anyerror!void {
    if (depth > 100) return error.Unsupported;
    switch (tree.value(value)) {
        .string => |s| try quoted(s),
        .bool => |b| try write(if (b) "true" else "false"),
        .null => try write("null"),
        .integer => |n| try write(try arena.allocator().print("{d}", .{n})),
        .float => |n| try write(try arena.allocator().print("{d}", .{n})),
        .number_string => |n| try write(n),
        .array => |items| {
            if (items.items.len == 0) {
                try write("Array<never>");
                return;
            }
            try write("[");
            for (items.items, 0..) |item, i| {
                if (i != 0) try write(", ");
                try literalType(item, depth + 1);
            }
            try write("]");
        },
        .object => |object| {
            if (object.count() == 0) {
                try write("Record<string, never>");
            } else {
                try write(open_type);
                var entries = object.iterator();
                while (entries.next()) |entry| {
                    try quoted(entry.key_ptr.*);
                    try write(": ");
                    try literalType(entry.value_ptr.*, depth + 1);
                    try write(end_member);
                }
                try endType("");
            }
        },
    }
}
const BoundedArray = struct {
    min: usize,
    max: ?usize,
    prefix: []const NodeId,
    tail: NodeId,
};
const ArrayBounds = union(enum) { fallback, empty, impossible, bounded: BoundedArray };

fn arrayPrefix(v: NodeId, items: ?NodeId) ?NodeId {
    return field(v, "prefixItems") orelse if (items != null and tree.kind(items.?) == .array) items else null;
}

fn arrayBounds(v: NodeId, items: ?NodeId, tuple: ?NodeId) ArrayBounds {
    var min = tree.lengthBound(field(v, "minItems")) orelse 0;
    var max = tree.lengthBound(field(v, "maxItems"));
    if (containsLengthBounds(v)) |contains| {
        min = @max(min, contains.min);
        max = if (max) |current| @min(current, contains.max.?) else contains.max;
    }
    const positional = tuple != null and tuple != items and !openapi_30;
    if (min == 0 and max == null and !positional) return .fallback;
    const prefix = if (tuple) |elements| tree.array(elements).items else &.{};
    const tail = if (tuple != null and tuple == items)
        fieldDynamic(v, "additionalItems") orelse .true_value
    else
        items orelse if (positional and !hasComposition(v) and field(v, "contains") == null and
            fieldDynamic(v, "if") == null and field(v, "$ref") == null)
            field(v, "unevaluatedItems") orelse .true_value
        else
            .true_value;
    const effective_max = if (tail == .false_value) @min(max orelse prefix.len, prefix.len) else max;
    if (effective_max) |limit| {
        if (min > limit) return .impossible;
        if (limit == 0) return .empty;
    }
    const bounded_max = if (effective_max) |limit|
        if (limit <= max_tuple_length) @as(?usize, @intCast(limit)) else null
    else
        null;
    if (bounded_max == null and !positional and (min == 0 or min > narrowing_limit or prefix.len > narrowing_limit)) return .fallback;
    if (bounded_max == null and positional and min > narrowing_limit) min = @min(min, prefix.len);
    return .{ .bounded = .{ .min = @intCast(min), .max = bounded_max, .prefix = prefix, .tail = tail } };
}

const UniqueArrayValues = struct {
    storage: [max_unique_items]NodeId = undefined,
    count: usize = 0,

    fn add(self: *UniqueArrayValues, value: NodeId, reject_duplicate: bool) bool {
        for (self.storage[0..self.count]) |other| {
            if (oneOfAnalysis().sameLiteral(value, other)) return !reject_duplicate;
        }
        if (self.count == self.storage.len) return false;
        self.storage[self.count] = value;
        self.count += 1;
        return true;
    }
};

fn uniqueArrayValues(items: NodeId, depth: usize) !?UniqueArrayValues {
    if (depth > 100) return null;
    const target = try oneOfTarget(items);
    if (target != items) return uniqueArrayValues(target, depth + 1);
    const analysis = oneOfAnalysis();
    var result: UniqueArrayValues = .{};
    var single: [1]NodeId = undefined;
    if (analysis.finiteValues(items, &single)) |values| {
        for (values) |value| if (!result.add(value, false)) return null;
    } else if (analysis.plainOneOf(items)) |choices| {
        for (choices) |choice| {
            const branch = try oneOfTarget(choice);
            const values = analysis.finiteValues(branch, &single) orelse return null;
            for (values) |value| {
                if (analysis.allowsLiteralType(items, value) and !result.add(value, true)) return null;
            }
        }
    } else return null;
    return result;
}

fn writeUniqueTuples(values: []const NodeId, tuple: []NodeId, index: usize, used: u8, depth: usize, emitted: *bool) anyerror!void {
    if (index == tuple.len) {
        if (emitted.*) try write(" | ");
        emitted.* = true;
        try write("[");
        for (tuple, 0..) |item, i| {
            if (i != 0) try write(", ");
            try literalType(item, depth + 1);
        }
        return write("]");
    }
    for (values, 0..) |item, i| {
        const bit = @as(u8, 1) << @intCast(i);
        if (used & bit != 0) continue;
        tuple[index] = item;
        try writeUniqueTuples(values, tuple, index + 1, used | bit, depth, emitted);
    }
}

fn writeUniqueArray(v: NodeId, items: NodeId, depth: usize) !bool {
    const values = (try uniqueArrayValues(items, 0)) orelse return false;
    var min = tree.lengthBound(field(v, "minItems")) orelse 0;
    var max = @min(tree.lengthBound(field(v, "maxItems")) orelse values.count, values.count);
    if (containsLengthBounds(v)) |contains| {
        min = @max(min, contains.min);
        max = @min(max, contains.max.?);
    }
    if (min > max) {
        try write("never");
        return true;
    }
    var tuple: [max_unique_items]NodeId = undefined;
    var emitted = false;
    try write("(");
    for (@as(usize, @intCast(min))..@as(usize, @intCast(max + 1))) |length| {
        try writeUniqueTuples(values.storage[0..values.count], tuple[0..length], 0, 0, depth, &emitted);
    }
    try write(")");
    return true;
}

fn containsLengthBounds(v: NodeId) ?LiteralBounds.Length {
    if (openapi_30) return null;
    const contains = field(v, "contains") orelse return null;
    const maximum = tree.lengthBound(field(v, "maxContains")) orelse return null;
    const minimum = tree.lengthBound(field(v, "minContains")) orelse 1;
    if (minimum > maximum or (contains == .false_value and minimum != 0)) return .{ .min = 1, .max = 0 };
    if (contains == .true_value or contains == .empty_object) return .{ .min = minimum, .max = maximum };
    if (field(v, "items")) |items| {
        if (arrayPrefix(v, items) == null and oneOfAnalysis().scalarTypesCover(items, contains)) {
            return .{ .min = minimum, .max = maximum };
        }
    }
    return null;
}

fn untypedArrayBounds(v: NodeId) ArrayBounds {
    if (field(v, "type") != null or field(v, "enum") != null or field(v, "const") != null) return .fallback;
    const items = field(v, "items");
    const tuple = arrayPrefix(v, items);
    if (tuple != null and tree.kind(tuple.?) != .array) return .fallback;
    const bounds = arrayBounds(v, items, tuple);
    return if (bounds == .bounded and bounds.bounded.max == null and tuple == null) .fallback else bounds;
}

fn writeUntypedArrayBounds(v: NodeId, bounds: ArrayBounds, depth: usize) !void {
    try write("(");
    switch (bounds) {
        .empty => try write("[] | "),
        .bounded => |array| {
            try boundedArray(v, array, depth);
            try write(" | ");
        },
        .impossible => {},
        .fallback => unreachable,
    }
    try write("Record<string, unknown> | string | number | boolean | null)");
}

fn boundedArray(v: NodeId, bounds: BoundedArray, depth: usize) !void {
    const prefix = bounds.prefix[0..@min(bounds.prefix.len, bounds.max orelse bounds.prefix.len)];
    for (prefix) |item| if (try recursiveContainer(item)) return deferredContainer(v, .bounded_array);
    if (bounds.max == null or bounds.max.? > prefix.len) {
        if (try recursiveContainer(bounds.tail)) return deferredContainer(v, .bounded_array);
    }
    try writeBoundedArray(bounds, depth, false);
}

fn writeArrayOf(item: NodeId, depth: usize) anyerror!void {
    var postfix = false;
    if (inline_common_types) {
        if (tree.kind(item) == .bool) {
            postfix = true;
        } else if (tree.kind(item) == .object and tree.object(item).count() == 1) {
            if (string(field(item, "type"))) |typ| {
                postfix = scalarType(typ) != null;
            } else if (string(field(item, "$ref"))) |ref| {
                const prefix = "#/components/schemas/";
                postfix = !modules_enabled and byte_string.startsWith(ref, prefix) and !containsAny(ref[prefix.len..], "%~/");
            }
        }
    }
    if (!postfix) try write("Array<");
    try schema(item, depth);
    try write(if (postfix) "[]" else ">");
}

const TupleElement = struct {
    node: NodeId,
    measure: bool,
    alias: ?[]const u8 = null,
    primitive: bool = false,

    fn atomic(self: TupleElement) bool {
        if (self.alias != null or self.primitive or tree.kind(self.node) == .bool) return true;
        if (tree.kind(self.node) != .object or tree.object(self.node).count() != 1) return false;
        const typ = string(field(self.node, "type")) orelse return false;
        return scalarType(typ) != null;
    }

    fn emit(self: *TupleElement, depth: usize) !void {
        if (self.alias) |name| return write(name);
        if (!self.measure) return schema(self.node, depth);
        self.measure = false;
        const start = output.items.len;
        const span_count = spans.items.len;
        const role_count = span_roles.items.len;
        const block_count = shared_types.blocks.items.len;
        const limit_count = snapshot.near_limits.items.len;
        const event_count = snapshot.events.items.len;
        try schema(self.node, depth);
        if (output.items.len - start < array_item_width) {
            self.primitive = scalarType(output.items[start..]) != null;
            if (snapshot.recording) snapshot.noteArrayItem(start, output.items.len);
            return;
        }
        output.shrinkRetainingCapacity(start);
        spans.shrinkRetainingCapacity(span_count);
        span_roles.shrinkRetainingCapacity(role_count);
        shared_types.blocks.shrinkRetainingCapacity(block_count);
        snapshot.near_limits.shrinkRetainingCapacity(limit_count);
        snapshot.events.shrinkRetainingCapacity(event_count);
        self.alias = try containerName(self.node, .array_item);
        try write(self.alias.?);
    }
};

fn writeBoundedArray(bounds: BoundedArray, depth: usize, recursive: bool) anyerror!void {
    if (bounds.min == 0 and bounds.max == null) {
        for (bounds.prefix) |item| {
            if (!oneOfAnalysis().equal(item, bounds.tail, 100)) break;
        } else {
            if (!recursive) return writeArrayOf(bounds.tail, depth + 1);
            try write("Array<");
            try deferredContainer(bounds.tail, .array_item);
            return write(">");
        }
    }
    const last = bounds.max orelse @max(bounds.min, bounds.prefix.len);
    const prefix_count = @min(bounds.prefix.len, last);
    const element_count = prefix_count + @as(usize, @intFromBool(last > prefix_count or bounds.max == null));
    const optional = last - bounds.min > max_tuple_length;
    const first = if (optional) last else bounds.min;
    const tail_slots = last - prefix_count + @intFromBool(bounds.max == null);
    var single: [1]TupleElement = undefined;
    const elements = if (element_count == 1) &single else try arena.allocator().alloc(TupleElement, element_count);
    for (elements, 0..) |*element, i| {
        const node = if (i < prefix_count) bounds.prefix[i] else bounds.tail;
        const alias = if (recursive and tree.subtreeContains(node, .{ .reference = true })) try containerName(node, .array_item) else null;
        if (checking) {
            if (alias != null) continue;
            try schema(node, depth + 1);
            continue;
        }
        const repeated = (last > first and i + 1 < last) or (i == prefix_count and tail_slots > 1);
        element.* = .{ .node = node, .measure = repeated, .alias = alias };
    }
    if (checking) return;
    const multiline = last - first + 1 >= multiline_composition_count;
    if (last > first) try write(if (multiline) open_group else "(");
    for (first..last + 1) |length| {
        if (length > first) try write(if (multiline) next_variant else " | ");
        try write("[");
        for (0..length) |i| {
            if (i > 0) try write(", ");
            const element = &elements[@min(i, prefix_count)];
            const is_optional = optional and i >= bounds.min;
            const wrap = is_optional and !element.atomic();
            if (wrap) try write("(");
            try element.emit(depth + 1);
            if (wrap) try write(")");
            if (is_optional) try write("?");
        }
        if (bounds.max == null and length == last) {
            if (length > 0) try write(", ");
            const tail = &elements[prefix_count];
            const atomic = tail.atomic();
            try write(if (atomic) "..." else "...Array<");
            try tail.emit(depth + 1);
            try write(if (atomic) "[]" else ">");
        }
        try write("]");
    }
    if (last > first) try write(if (multiline) close_group else ")");
}

const PropertyNameEnum = struct {
    rule: NodeId,
    values: []const NodeId,
    string_count: usize,

    fn contains(values: []const NodeId, name: []const u8) bool {
        for (values) |value| {
            const key = string(value) orelse continue;
            if (byte_string.bytesEqual(key, name)) return true;
        }
        return false;
    }
};

fn propertyNameEnum(v: NodeId) !?PropertyNameEnum {
    if (openapi_30) return null;
    const rule = field(v, "propertyNames") orelse return null;
    var current = rule;
    for (0..100) |_| {
        const ref = string(field(current, "$ref")) orelse {
            const values = oneOfAnalysis().enumValues(current) orelse return null;
            var string_count: usize = 0;
            for (values) |value| string_count += @intFromBool(tree.kind(value) == .string);
            return .{ .rule = rule, .values = values, .string_count = string_count };
        };
        if (tree.object(current).count() != 1) return null;
        current = try lookupRef(ref);
    }
    return null;
}

fn forbidsEmptyPropertyName(v: NodeId) !bool {
    if (openapi_30) return false;
    var rule = field(v, "propertyNames") orelse return false;
    for (0..100) |_| {
        if ((tree.lengthBound(field(rule, "minLength")) orelse 0) > 0) return true;
        const ref = string(field(rule, "$ref")) orelse return false;
        if (tree.object(rule).count() != 1) return false;
        rule = try lookupRef(ref);
    }
    return false;
}

fn writeDictionaryKeys(names: PropertyNameEnum, props: NodeId, depth: usize) !void {
    const has_props = tree.object(props).count() != 0;
    const mixed = names.string_count != names.values.len;
    if (has_props) try write("Exclude<");
    if (mixed) try write("Extract<");
    try schema(names.rule, depth + 1);
    if (mixed) try write(", string>");
    if (has_props) {
        try write(", ");
        for (tree.object(props).keys(), 0..) |key, i| {
            if (i != 0) try write(" | ");
            try quoted(key);
        }
        try write(">");
    }
}

fn writeDictionary(names: ?PropertyNameEnum, props: NodeId, additional: ?NodeId, patterns: NodeId, depth: usize) !void {
    if (names) |keys| {
        try write("Partial<Record<");
        try writeDictionaryKeys(keys, props, depth);
        try write(", ");
        try indexType(additional orelse .true_value, patterns, depth);
        try write(">>");
    } else {
        try write("Record<string, ");
        try indexType(additional, patterns, depth);
        try write(">");
    }
}

fn schemaBase(v: NodeId, depth: usize) anyerror!void {
    const string_limit = tree.stringLimit(v);
    if (field(v, "const")) |constant| {
        if (!LiteralBounds.read(oneOfAnalysis(), v).allows(constant)) return write("never");
        try literalType(constant, depth + 1);
        return;
    }
    if (field(v, "enum")) |list| {
        if (tree.kind(list) != .array) return error.Unsupported;
        const items = tree.array(list).items;
        const bounds = LiteralBounds.read(oneOfAnalysis(), v);
        const multiline = items.len >= multiline_variant_count;
        const separator = if (multiline) next_variant else " | ";
        if (multiline) try write(open_group);
        var emitted = false;
        for (items) |item| {
            if (!bounds.allows(item)) continue;
            if (emitted) try write(separator);
            try literalType(item, depth + 1);
            emitted = true;
        }
        if (!emitted) try write("never");
        if (multiline) try write(close_group);
        return;
    }
    const types = field(v, "type");
    if (types) |type_value| if (tree.kind(type_value) == .array) {
        const items = tree.array(type_value).items;
        if (items.len == 0) return error.Invalid;
        const has_number = hasRequired(items, "number");
        var emitted = false;
        try write("(");
        for (items, 0..) |item, i| {
            const name = string(item) orelse return error.Invalid;
            if ((has_number and byte_string.bytesEqual(name, "integer")) or hasRequired(items[0..i], name)) continue;
            if (emitted) try write(" | ");
            emitted = true;
            var copy = try copyObject(v);
            try copy.put(arena.allocator(), "type", item);
            try schemaBase(try tree.addObject(copy), depth + 1);
        }
        try write(")");
        return;
    };
    const declared = string(types);
    const can_be_object = declared == null or byte_string.bytesEqual(declared.?, "object");
    const property_names = if (can_be_object) try propertyNameEnum(v) else null;
    const nonempty_names = can_be_object and try forbidsEmptyPropertyName(v);
    const implicit_object_bound = declared == null and (tree.lengthBound(field(v, "maxProperties")) == 0 or
        (!hasComposition(v) and saturatedObjectKeys(v) != null));
    const typ = declared orelse if (property_names != null or nonempty_names or implicit_object_bound or field(v, "properties") != null or field(v, "additionalProperties") != null or field(v, "patternProperties") != null) "object" else {
        if (!hasComposition(v)) {
            const bounds = untypedArrayBounds(v);
            if (bounds != .fallback) return writeUntypedArrayBounds(v, bounds, depth);
        }
        if (string_limit != .unbounded) {
            try write("(");
            try writeStringConstraint(string_limit);
            return write(")");
        }
        try write("unknown");
        return;
    };
    if (byte_string.bytesEqual(typ, "string")) return write(stringType(string_limit));
    if (scalarType(typ)) |scalar| {
        if (try writeBoundedNumber(v, typ)) return;
        return write(scalar);
    }
    if (byte_string.bytesEqual(typ, "array")) {
        const items = field(v, "items");
        const tuple = arrayPrefix(v, items);
        if (tuple) |elements| if (tree.kind(elements) != .array) return error.Invalid;
        if (tuple == null and items != null and field(v, "uniqueItems") == .true_value and
            try writeUniqueArray(v, items.?, depth)) return;
        const positional = tuple != null and tuple != items and !openapi_30;
        if (positional or tree.object(v).containsAnyKeyword(&.{ .minItems, .maxItems }) or containsLengthBounds(v) != null) {
            switch (arrayBounds(v, items, tuple)) {
                .impossible => return write("never"),
                .empty => return write("[]"),
                .bounded => |array| return boundedArray(v, array, depth),
                .fallback => {},
            }
        }
        if (tuple) |elements| {
            if (try recursiveContainer(elements)) return deferredContainer(v, .tuple);
            try write("[");
            for (tree.array(elements).items, 0..) |item, i| {
                if (i > 0) try write(", ");
                try schema(item, depth + 1);
            }
            try write("]");
        } else {
            if (items) |item| if (try recursiveContainer(item)) return deferredContainer(v, .array);
            try writeArrayOf(items orelse .true_value, depth + 1);
        }
    } else if (byte_string.bytesEqual(typ, "object")) {
        const implicit = types == null and (property_names != null or nonempty_names or implicit_object_bound);
        if (implicit) try write("(");
        if (nonempty_names) try write("((");
        try schemaObject(v, if (nonempty_names) types orelse .true_value else types, property_names, depth);
        if (nonempty_names) try write(") & { \"\"?: never })");
        if (implicit) try write(" | unknown[] | string | number | boolean | null)");
    } else return error.Unsupported;
}

fn saturatedObjectKeys(v: NodeId) ?[]const NodeId {
    const maximum = tree.lengthBound(field(v, "maxProperties")) orelse return null;
    if (maximum == 0 or maximum > narrowing_limit) return null;
    const required = requiredEntries(v);
    return if (maximum == required.len) required else null;
}

const ObjectKeyLimit = struct {
    keys: [narrowing_limit][]const u8 = undefined,
    count: usize = 0,
    maximum: usize,

    fn add(self: *ObjectKeyLimit, key: []const u8, required: []const NodeId) bool {
        if (hasRequired(required, key)) return true;
        for (self.keys[0..self.count]) |previous| if (byte_string.bytesEqual(key, previous)) return true;
        if (self.count == self.keys.len) return false;
        self.keys[self.count] = key;
        self.count += 1;
        return true;
    }

    fn read(maximum: u64, required: []const NodeId, props: NodeId, names: ?PropertyNameEnum, use_names: bool) ?ObjectKeyLimit {
        var result: ObjectKeyLimit = .{ .maximum = @intCast(maximum - required.len) };
        if (use_names) {
            for (names.?.values) |item| {
                if (string(item)) |name| if (!result.add(name, required)) return null;
            }
        } else {
            for (tree.object(props).keys()) |name| {
                if (names != null and !PropertyNameEnum.contains(names.?.values, name)) continue;
                if (!result.add(name, required)) return null;
            }
        }
        return if (result.count > result.maximum) result else null;
    }

    fn writeChoices(self: ObjectKeyLimit) !void {
        var emitted = false;
        const end = @as(usize, 1) << @intCast(self.count);
        for (0..end) |mask| {
            if (@popCount(mask) != self.maximum) continue;
            if (emitted) try write(" | ");
            emitted = true;
            try write("Partial<Record<");
            var first = true;
            for (self.keys[0..self.count], 0..) |key, index| {
                if (mask & (@as(usize, 1) << @intCast(index)) != 0) continue;
                if (!first) try write(" | ");
                first = false;
                try quoted(key);
            }
            try write(", never>>");
        }
    }
};

fn schemaObject(v: NodeId, types: ?NodeId, names: ?PropertyNameEnum, depth: usize) !void {
    const props = field(v, "properties") orelse .empty_object;
    if (tree.kind(props) != .object) return error.Invalid;
    const additional = field(v, "additionalProperties");
    const patterns = field(v, "patternProperties") orelse .empty_object;
    if (tree.kind(patterns) != .object) return error.Invalid;
    const has_additional = if (additional) |a| tree.kind(a) != .bool or tree.boolean(a) else false;
    const required = requiredEntries(v);
    const minimum = tree.lengthBound(field(v, "minProperties")) orelse 0;
    const maximum = tree.lengthBound(field(v, "maxProperties"));
    if (maximum) |max| {
        if (minimum > max or required.len > max) return write("never");
        if (max == 0) return write("Record<string, never>");
    }
    if (names) |keys| {
        for (required) |item| {
            if (string(item)) |name| if (!PropertyNameEnum.contains(keys.values, name)) return write("never");
        }
        if (keys.string_count == 0) return write(if (minimum == 0) "Record<string, never>" else "never");
    }
    const has_index = has_additional or tree.object(patterns).count() > 0 or (names != null and additional == null);
    const saturated = maximum != null and maximum.? == required.len and !hasComposition(v);
    const limit = if (maximum != null and maximum.? <= narrowing_limit and !saturated)
        ObjectKeyLimit.read(maximum.?, required, props, names, names != null and has_index)
    else
        null;
    const at_least_one = minimum == 1 and required.len == 0 and !hasComposition(v);
    const finite_nonempty = at_least_one and (names != null or additional == .false_value and patterns == .empty_object);
    const open_nonempty = at_least_one and names == null and has_additional and props == .empty_object and types != null;
    if (finite_nonempty and !has_index and props == .empty_object) return write("never");
    if (limit != null) try write("((");
    if (finite_nonempty) try write("((");
    if (open_nonempty) {
        uses_nonempty_object = true;
        try write("NonEmptyObject<");
    }
    try writeObjectShape(v, types, names, props, additional, patterns, required, has_index, saturated, depth);
    if (open_nonempty) try write(">");
    if (finite_nonempty) {
        uses_at_least_one_key = true;
        try write(") & __AtLeastOneKey<");
        if (has_index) {
            try writeDictionaryKeys(names.?, .empty_object, depth);
        } else {
            var emitted = false;
            for (tree.object(props).keys()) |name| {
                if (names != null and !PropertyNameEnum.contains(names.?.values, name)) continue;
                if (emitted) try write(" | ");
                try quoted(name);
                emitted = true;
            }
            if (!emitted) try write("never");
        }
        try write(">)");
    }
    if (limit) |key_limit| {
        try write(") & (");
        try key_limit.writeChoices();
        try write("))");
    }
}

fn writeObjectShape(v: NodeId, types: ?NodeId, names: ?PropertyNameEnum, props: NodeId, additional: ?NodeId, patterns: NodeId, required: []const NodeId, has_index: bool, saturated: bool, depth: usize) !void {
    const write_index = has_index and !saturated;
    const deferred_index = write_index and try recursiveIndex(additional, patterns);
    if (tree.object(props).count() == 0 and (required.len == 0 or hasComposition(v))) {
        if (!has_index) {
            try write(if (types == null and names == null)
                "unknown"
            else if (additional == null)
                "Record<string, unknown>"
            else
                "Record<string, never>");
            return;
        }
        if (deferred_index) return deferredContainer(v, .dictionary);
        return writeDictionary(names, props, additional, patterns, depth);
    }
    if (write_index) try write("(");
    try write(open_type);
    var unmatched_required = required.len;
    var it = tree.object(props).iterator();
    while (it.next()) |entry| {
        try docComment(entry.value_ptr.*);
        if (field(entry.value_ptr.*, "readOnly")) |readonly| {
            if (tree.kind(readonly) != .bool) return error.Invalid;
            if (tree.boolean(readonly)) try write("readonly ");
        }
        try propertyName(entry.key_ptr.*);
        const declared_required = hasRequired(required, entry.key_ptr.*);
        unmatched_required -= @intFromBool(declared_required);
        const allowed = (!saturated or declared_required) and (names == null or PropertyNameEnum.contains(names.?.values, entry.key_ptr.*));
        try write(if (declared_required or ((!saturated or allowed) and defaults_required and field(entry.value_ptr.*, "default") != null)) ": " else "?: ");
        if (allowed) {
            try schema(entry.value_ptr.*, depth + 1);
        } else try write("never");
        try write(end_member);
    }
    if (unmatched_required != 0 and !hasComposition(v)) for (required, 0..) |item, index| {
        const name = string(item) orelse continue;
        if (fieldDynamic(props, name) != null or hasRequired(required[0..index], name)) continue;
        try propertyName(name);
        try write(": ");
        if (has_index) {
            try indexType(if (names != null) additional orelse .true_value else additional, patterns, depth);
        } else {
            try write(if (additional == .false_value) "never" else "unknown");
        }
        try write(end_member);
    };
    try endType("");
    if (write_index) {
        try write(" & ");
        if (deferred_index) {
            try deferredContainer(v, .dictionary);
        } else {
            try writeDictionary(names, props, additional, patterns, depth);
        }
        try write(")");
    }
}
fn indexType(additional: ?NodeId, patterns: NodeId, depth: usize) !void {
    var emitted = false;
    if (additional) |value| {
        if (tree.kind(value) != .bool or tree.boolean(value)) {
            if (tree.kind(value) == .bool) try write("unknown") else try schema(value, depth + 1);
            emitted = true;
        }
    }
    var entries = tree.object(patterns).iterator();
    while (entries.next()) |entry| {
        if (emitted) try write(" | ");
        try schema(entry.value_ptr.*, depth + 1);
        emitted = true;
    }
}
const ParameterLocation = enum { invalid, path, query, header, cookie, querystring };
const ParameterInfo = struct {
    node: NodeId,
    source: NodeId,
    location: ParameterLocation,
    required: ?NodeId,

    fn init(node: NodeId, source: NodeId) ParameterInfo {
        const name = string(field(node, "in")) orelse "";
        var location = ParameterLocation.invalid;
        inline for (.{ .path, .query, .header, .cookie, .querystring }) |candidate| {
            if (byte_string.bytesEqual(name, @tagName(candidate))) location = candidate;
        }
        return .{ .node = node, .source = source, .location = location, .required = field(node, "required") };
    }
};
fn parameters(path_item: NodeId, operation: NodeId) !void {
    const inherited = field(path_item, "parameters") orelse .empty_array;
    const local = field(operation, "parameters") orelse .empty_array;
    if (tree.kind(inherited) != .array or tree.kind(local) != .array) return error.Invalid;
    // Operations without local overrides can reuse the path item's input projection.
    if (operation != .empty_object and tree.array(local).items.len == 0 and tree.array(inherited).items.len != 0) {
        if (path_item_owner) |owner| {
            try write("parameters: ");
            if (owner.category == .pathItems) {
                try write("components[\"pathItems\"][");
            } else {
                try write(@tagName(owner.category));
                try write("[");
            }
            try quoted(owner.name);
            try write("][\"parameters\"]" ++ end_member);
            return;
        }
    }
    if (!inline_common_types and tree.array(inherited).items.len == 0 and tree.array(local).items.len == 0) {
        try write("parameters: __EmptyParameters" ++ end_member);
        return;
    }
    var merged: std.ArrayList(ParameterInfo) = .empty;
    try merged.ensureTotalCapacityPrecise(arena.allocator(), tree.array(inherited).items.len + tree.array(local).items.len);
    for (tree.array(inherited).items) |raw| {
        const param = try resolve(raw);
        const name = string(field(param, "name")) orelse return error.Invalid;
        const location = string(field(param, "in")) orelse return error.Invalid;
        var overridden = false;
        for (tree.array(local).items) |local_raw| {
            const candidate = try resolve(local_raw);
            const candidate_name = string(field(candidate, "name")) orelse return error.Invalid;
            const candidate_location = string(field(candidate, "in")) orelse return error.Invalid;
            if (byte_string.bytesEqual(name, candidate_name) and byte_string.bytesEqual(location, candidate_location)) {
                overridden = true;
                break;
            }
        }
        if (!overridden) merged.appendAssumeCapacity(.init(param, raw));
    }
    for (tree.array(local).items) |raw| merged.appendAssumeCapacity(.init(try resolve(raw), raw));
    try write("parameters: ");
    const parameters_mark = sharingMark();
    try write(open_type);
    for ([_]ParameterLocation{ .path, .query, .header, .cookie }) |location| {
        var has = false;
        var required = false;
        for (merged.items) |param| {
            if (param.location == .invalid) return error.Unsupported;
            if (param.location == location) {
                has = true;
                if (param.required) |r| {
                    if (tree.kind(r) != .bool) return error.Invalid;
                    if (tree.boolean(r)) required = true;
                }
                if (location == .path) required = true;
            }
        }
        if (!has) {
            try write(@tagName(location));
            try write("?: never" ++ end_member);
            continue;
        }
        try write(@tagName(location));
        try write(if (required) ": " else "?: ");
        const group_mark = sharingMark();
        try write(open_type);
        for (merged.items) |param| {
            if (param.location != location) continue;
            const name = string(field(param.node, "name")) orelse return error.Invalid;
            try docComment(param.node);
            try memberName(name, false);
            const r = param.required orelse .false_value;
            if (tree.kind(r) != .bool) return error.Invalid;
            try write(if (tree.boolean(r) or location == .path) ": " else "?: ");
            try parameterType(if (modules_enabled) param.source else param.node, false);
            try write(end_member);
        }
        try endType("");
        try finishSharing(group_mark);
        try write(end_member);
    }
    // A parameter at `in: querystring` describes the entire serialized query.
    // Wrapping it with the parameter name would change its shape.
    var whole_query: ?ParameterInfo = null;
    for (merged.items) |param| {
        if (param.location != .querystring) continue;
        if (whole_query != null) return error.Invalid;
        whole_query = param;
    }
    if (whole_query) |param| {
        const required = param.required orelse .false_value;
        if (tree.kind(required) != .bool) return error.Invalid;
        try write(if (tree.boolean(required)) "querystring: " else "querystring?: ");
        try parameterType(if (modules_enabled) param.source else param.node, false);
        try write(end_member);
    }
    try endType("");
    try finishSharing(parameters_mark);
    try write(end_member);
}
fn mediaTypeType(raw: NodeId) anyerror!void {
    const value = try resolve(raw);
    if (tree.kind(value) != .object) return error.Invalid;
    const complete = field(value, "schema");
    const item = field(value, "itemSchema");
    const projected_complete = if (complete) |s| if (schema_direction) |mode| try projections.project(s, mode, defaults_required) else s else null;
    const projected_item = if (item) |s| if (schema_direction) |mode| try projections.project(s, mode, defaults_required) else s else null;
    try projections.prepare();
    if (projected_complete == complete and projected_item == item and try moduleObject(raw, if (defaults_required) .mediaTypes else .optionalMediaTypes)) return;
    if (projected_complete) |s| {
        if (item != null) try write("(");
        try schema(s, 0);
        if (item != null) try write(") & ");
    }
    if (projected_item) |s| {
        try writeArrayOf(s, 0);
    } else if (complete == null) try write("unknown");
}
fn contentMap(v: NodeId) !void {
    if (tree.kind(v) != .object) return error.Invalid;
    var ci = tree.object(v).iterator();
    while (ci.next()) |c| {
        try quoted(c.key_ptr.*);
        try write(": ");
        const previous = schema_direction;
        if (schema_direction == .input and std.ascii.startsWithIgnoreCase(c.key_ptr.*, "multipart/")) schema_direction = .multipart;
        defer schema_direction = previous;
        try mediaTypeType(c.value_ptr.*);
        try write(end_member);
    }
}
fn parameterType(v: NodeId, is_header: bool) !void {
    if (try moduleObject(v, if (is_header) .headers else .parameters)) return;
    const previous = defaults_required;
    defaults_required = false;
    defer defaults_required = previous;
    const previous_direction = schema_direction;
    schema_direction = if (is_header) .output else .input;
    defer schema_direction = previous_direction;
    const value = try resolve(v);
    const whole_query = byte_string.bytesEqual(string(field(value, "in")) orelse "", "querystring");
    if (!whole_query) if (field(value, "schema")) |value_schema| {
        const projected = try projections.project(value_schema, schema_direction.?, defaults_required);
        try projections.prepare();
        return schema(projected, 0);
    };
    if (field(value, "content")) |content| {
        if (is_header) {
            try write(open_type);
            try contentMap(content);
            return endType("");
        }
        if (tree.kind(content) != .object or tree.object(content).count() != 1) return error.Invalid;
        return mediaTypeType(tree.object(content).values()[0]);
    }
    if (whole_query) return error.Invalid;
    try write(if (is_header) "unknown" else "string");
}
fn bodyType(body: NodeId) !void {
    const mark = sharingMark();
    try bodyTypeInner(body);
    try finishSharing(mark);
}
fn bodyTypeInner(body: NodeId) !void {
    if (try moduleObject(body, .requestBodies)) return;
    const previous = defaults_required;
    const previous_direction = schema_direction;
    schema_direction = .input;
    defer schema_direction = previous_direction;
    defaults_required = false;
    defer defaults_required = previous;
    const resolved = try resolve(body);
    try write(open_type ++ "content: ");
    const content_mark = sharingMark();
    try write(open_type);
    const content = field(resolved, "content") orelse .empty_object;
    if (tree.kind(content) != .object) return error.Invalid;
    if (tree.object(content).count() == 0) try write("\"*/*\"?: never" ++ end_member) else try contentMap(content);
    try endType("");
    try finishSharing(content_mark);
    try write(";" ++ close_type);
}
fn componentObjectReference(raw: NodeId, comptime category: []const u8) !bool {
    if (modules_enabled) return false;
    const ref = string(field(raw, "$ref")) orelse return false;
    const prefix = "#/components/" ++ category ++ "/";
    if (!byte_string.startsWith(ref, prefix) or containsAny(ref[prefix.len..], "%~/")) return false;
    _ = try resolve(raw);
    const name = ref[prefix.len..];
    try write("components[");
    try quoted(category);
    try write("][");
    try recordReferenceToken(ref, name);
    try referenceName(name);
    try write("]");
    return true;
}
fn responseType(raw: NodeId) !void {
    const mark = sharingMark();
    try responseTypeInner(raw);
    try finishSharing(mark);
}
fn responseTypeInner(raw: NodeId) !void {
    if (try moduleObject(raw, .responses)) return;
    if (try componentObjectReference(raw, "responses")) return;
    const previous = defaults_required;
    defaults_required = false;
    defer defaults_required = previous;
    const previous_direction = schema_direction;
    schema_direction = .output;
    defer schema_direction = previous_direction;
    const response = try resolve(raw);
    const headers = field(response, "headers") orelse .empty_object;
    if (tree.kind(headers) != .object) return error.Invalid;
    try write(open_type ++ "headers: ");
    if (!inline_common_types and tree.object(headers).count() == 0) {
        try write("__ResponseHeaders" ++ end_member);
    } else {
        try write(open_type ++ "[name: string]: unknown" ++ end_member);
        var hi = tree.object(headers).iterator();
        while (hi.next()) |entry| {
            const header = try resolve(entry.value_ptr.*);
            const required = field(header, "required") orelse .false_value;
            if (tree.kind(required) != .bool) return error.Invalid;
            try docComment(header);
            try memberName(entry.key_ptr.*, false);
            try write(if (tree.boolean(required)) ": " else "?: ");
            try parameterType(if (modules_enabled) entry.value_ptr.* else header, true);
            try write(end_member);
        }
        try endType(end_member);
    }
    const content = field(response, "content") orelse .empty_object;
    if (tree.kind(content) != .object) return error.Invalid;
    if (tree.object(content).count() != 0) {
        try write("content: ");
        const content_mark = sharingMark();
        try write(open_type);
        try contentMap(content);
        try endType("");
        try finishSharing(content_mark);
        try write(";" ++ close_type);
    } else try write("content?: never;" ++ close_type);
}
fn requestBody(v: NodeId) !void {
    const raw = field(v, "requestBody") orelse return;
    const body = try resolve(raw);
    const required = field(body, "required") orelse .false_value;
    if (tree.kind(required) != .bool) return error.Invalid;
    try write(if (tree.boolean(required)) "requestBody: " else "requestBody?: ");
    try bodyType(if (modules_enabled) raw else body);
    try write(end_member);
}
fn isMethod(name: []const u8) bool {
    for ([_][]const u8{ "get", "put", "post", "delete", "options", "head", "patch", "trace", "query" }) |method| if (byte_string.bytesEqual(name, method)) return true;
    return false;
}
fn operationType(path_item: NodeId, operation: NodeId) anyerror!void {
    const mark = sharingMark();
    try operationTypeInner(path_item, operation);
    try finishSharing(mark);
}
fn operationTypeInner(path_item: NodeId, operation: NodeId) anyerror!void {
    if (tree.kind(operation) != .object) return error.Invalid;
    try write(open_type);
    try parameters(path_item, operation);
    try requestBody(operation);
    try write("responses: ");
    const responses_mark = sharingMark();
    try write(open_type);
    const responses = field(operation, "responses") orelse .empty_object;
    if (tree.kind(responses) != .object) return error.Invalid;
    var ri = tree.object(responses).iterator();
    while (ri.next()) |response| {
        const status = response.key_ptr.*;
        if (byte_string.startsWith(status, "x-")) continue;
        try docComment(response.value_ptr.*);
        if (status.len == 3 and std.ascii.isDigit(status[0]) and std.ascii.isDigit(status[1]) and std.ascii.isDigit(status[2]) and status[0] != '0') try write(status) else try memberName(status, false);
        try write(": ");
        try responseType(response.value_ptr.*);
        try write(end_member);
    }
    try endType("");
    try finishSharing(responses_mark);
    try write(";" ++ close_type);
}
fn pathItemType(raw: NodeId, owner: ?PathItemOwner) !void {
    const previous_owner = path_item_owner;
    path_item_owner = owner;
    defer path_item_owner = previous_owner;
    if (try moduleObject(raw, .pathItems)) return;
    const path_item = try resolvePathItem(raw, 0);
    if (tree.kind(path_item) != .object) return error.Unsupported;
    try write(open_type);
    try parameters(path_item, .empty_object);
    var methods = tree.object(path_item).iterator();
    while (methods.next()) |method| {
        const name = method.key_ptr.*;
        if (byte_string.bytesEqual(name, "additionalOperations")) {
            const extra = method.value_ptr.*;
            if (tree.kind(extra) != .object) return error.Invalid;
            try write("additionalOperations: " ++ open_type);
            var entries = tree.object(extra).iterator();
            while (entries.next()) |entry| {
                try docComment(entry.value_ptr.*);
                try memberName(entry.key_ptr.*, false);
                try write(": ");
                try operationType(path_item, entry.value_ptr.*);
                try write(end_member);
            }
            try endType(end_member);
            continue;
        }
        if (!isMethod(name)) {
            if (byte_string.bytesEqual(name, "parameters") or byte_string.bytesEqual(name, "summary") or byte_string.bytesEqual(name, "description") or byte_string.bytesEqual(name, "servers") or byte_string.startsWith(name, "x-")) continue;
            return error.Unsupported;
        }
        if (tree.kind(method.value_ptr.*) != .object) return error.Unsupported;
        try docComment(method.value_ptr.*);
        try write(name);
        try write(": ");
        try operationType(path_item, method.value_ptr.*);
        try write(end_member);
    }
    try endType("");
}
fn collectModuleNodes(value: NodeId, path: []const u8, owner: ?[]const u8, origin: ?Origin, depth: usize) anyerror!void {
    if (depth > 256) return error.Unsupported;
    if (tree.kind(value) != .object and tree.kind(value) != .array and tree.kind(value) != .bool) return;
    const index = module_nodes.items.len;
    try module_nodes.append(arena.allocator(), .{ .node = value, .pointer = path, .owner = owner, .origin = origin });
    // Empty objects share a singleton NodeId across every source file.
    // Only allocated objects have an identity that can own a module location.
    if (tree.kind(value) == .object and value != .empty_object) try module_locations.put(value, index);
    if (tree.kind(value) == .array) {
        for (tree.array(value).items, 0..) |item, i| try collectModuleNodes(item, try arena.allocator().print("{s}/{d}", .{ path, i }), owner, null, depth + 1);
        return;
    }
    if (tree.kind(value) != .object) return;
    var it = tree.object(value).iterator();
    while (it.next()) |entry| {
        const key = entry.key_ptr.*;
        if (owner == null and path.len == 1 and (byte_string.bytesEqual(key, "x-openapi-content-mapper-documents") or byte_string.bytesEqual(key, "x-openapi-content-mapper-module"))) continue;
        const tilde = try std.mem.replaceOwned(u8, arena.allocator(), key, "~", "~0");
        const token = try std.mem.replaceOwned(u8, arena.allocator(), tilde, "/", "~1");
        try collectModuleNodes(entry.value_ptr.*, try arena.allocator().print("{s}/{s}", .{ path, token }), owner, originOf(key), depth + 1);
    }
}
const ModuleName = struct { name: []const u8, table: []const u8 };
fn typeIdentifierName(name: []const u8) bool {
    if (!identifierName(name)) return false;
    for ([_][]const u8{ "any", "as", "asserts", "async", "await", "bigint", "boolean", "break", "case", "catch", "class", "const", "continue", "debugger", "declare", "default", "delete", "do", "else", "enum", "export", "extends", "false", "finally", "for", "from", "function", "get", "global", "if", "implements", "import", "in", "infer", "instanceof", "interface", "is", "keyof", "let", "module", "namespace", "never", "new", "null", "number", "object", "of", "package", "private", "protected", "public", "readonly", "require", "return", "set", "static", "string", "super", "switch", "symbol", "this", "throw", "true", "try", "type", "typeof", "undefined", "unique", "unknown", "var", "void", "while", "with", "yield" }) |keyword| {
        if (byte_string.bytesEqual(name, keyword)) return false;
    }
    return true;
}
fn moduleName(location: ModuleNode, kind: ModuleKind) ?ModuleName {
    if (kind != .schemas and kind != .optionalSchemas) return null;
    const prefixes = [_][]const u8{ "#/components/schemas/", "#/$defs/", "#/" };
    const required = [_][]const u8{ "__componentModels", "__definitionModels", "__rootModels" };
    for (prefixes, 0..) |prefix, index| {
        if (byte_string.startsWith(location.pointer, prefix)) {
            const name = location.pointer[prefix.len..];
            if (typeIdentifierName(name)) return .{ .name = name, .table = required[index] };
        }
    }
    return null;
}
fn modulePointer(path: []const u8, origin: ?Origin) !void {
    const start = output.items.len;
    try quoted(path);
    if (origin) |source| {
        try spans.append(A, .{ .generated = @intCast(start), .generated_len = @intCast(output.items.len - start), .original = @intCast(source.start), .original_len = @intCast(source.len) });
        if (navigation_enabled) try span_roles.append(A, 0);
    }
}
fn moduleType(location: ModuleNode, kind: ModuleKind, ref: ?[]const u8) !void {
    if (location.owner) |owner| {
        try module_import_usage.put(owner, {});
        try write("__Module");
        try write(owner);
        try write(".");
    }
    if (moduleName(location, kind)) |named| {
        try write(named.table);
        try write(".");
        if (ref) |source| try recordReferenceToken(source, named.name);
        try moduleIdentifier(named.name, if (ref != null) originOf(named.name) else null);
        try write(if (kind == .schemas) "[\"required\"]" else "[\"optional\"]");
        return;
    } else {
        try write("__");
        try write(@tagName(kind));
        try write("[");
        try modulePointer(location.pointer, if (ref) |source| originOf(source) else null);
    }
    try write("]");
}
fn moduleIdentifier(name: []const u8, origin: ?Origin) !void {
    const start = output.items.len;
    try write(name);
    if (origin) |source| {
        try spans.append(A, .{ .generated = @intCast(start), .generated_len = @intCast(name.len), .original = @intCast(source.start), .original_len = @intCast(source.len) });
        if (navigation_enabled) try span_roles.append(A, if (source.len == name.len and byte_string.bytesEqual(input[source.start..][0..source.len], name)) 1 else 0);
    }
}
fn moduleObject(raw: NodeId, kind: ModuleKind) !bool {
    if (!modules_enabled) return false;
    if (kind == .pathItems and field(raw, "$ref") != null and tree.object(raw).count() != 1) return false;
    const target = try resolve(raw);
    const index = module_locations.get(target) orelse return false;
    const location = module_nodes.items[index];
    if (location.owner == null and (!module_exports or (emitting_module_schema == target and emitting_module_kind == kind))) return false;
    try moduleType(location, kind, string(field(raw, "$ref")));
    return true;
}
fn prepareModules(root: NodeId) !void {
    const options = field(root, "x-openapi-content-mapper-module") orelse return;
    module_exports = tree.boolean(field(options, "exports") orelse .false_value);
    module_fragment = tree.boolean(field(options, "fragment") orelse .false_value);
    if (module_exports) try collectModuleNodes(root, "#", null, null, 0);
    const imports = field(options, "imports") orelse .empty_object;
    module_imports = imports;
    const documents = field(root, "x-openapi-content-mapper-documents") orelse .empty_object;
    var it = tree.object(imports).iterator();
    while (it.next()) |entry| {
        const imported = fieldDynamic(documents, entry.key_ptr.*) orelse continue;
        try collectModuleNodes(imported, "#", entry.key_ptr.*, null, 0);
    }
}
fn generateModuleImports() !void {
    var it = tree.object(module_imports).iterator();
    while (it.next()) |entry| {
        if (!module_import_usage.contains(entry.key_ptr.*)) continue;
        try write("import type * as __Module");
        try write(entry.key_ptr.*);
        try write(" from ");
        try quoted(string(entry.value_ptr.*) orelse return error.Invalid);
        try write(";\n");
    }
}
fn generateModuleExports() !void {
    if (!module_exports) return;
    for (std.meta.tags(ModuleKind)) |kind| {
        try write("export interface __");
        try write(@tagName(kind));
        try write(" " ++ open_type);
        for (module_nodes.items) |location| {
            if (location.owner != null or tree.kind(location.node) == .array) continue;
            if (tree.kind(location.node) != .object and kind != .schemas and kind != .optionalSchemas) continue;
            const start = output.items.len;
            const span_count = spans.items.len;
            const external_count = external_schemas.items.len;
            const container_count = deferred_containers.items.len;
            try modulePointer(location.pointer, location.origin);
            try write(": ");
            emitting_module_schema = location.node;
            emitting_module_kind = kind;
            defaults_required = kind != .optionalSchemas and kind != .optionalMediaTypes;
            const generated = if (kind == .optionalSchemas and !try moduleUsesDefaults(location.node)) blk: {
                try write("__schemas[");
                try quoted(location.pointer);
                try write("]");
                break :blk @as(anyerror!void, {});
            } else switch (kind) {
                .schemas, .optionalSchemas => schema(location.node, 0),
                .responses => responseType(location.node),
                .parameters => parameterType(location.node, false),
                .headers => parameterType(location.node, true),
                .requestBodies => bodyType(location.node),
                .pathItems => pathItemType(location.node, null),
                .mediaTypes, .optionalMediaTypes => mediaTypeType(location.node),
            };
            emitting_module_schema = null;
            emitting_module_kind = null;
            defaults_required = true;
            generated catch |err| {
                if (err == error.OutOfMemory) return err;
                output.shrinkRetainingCapacity(start);
                spans.shrinkRetainingCapacity(span_count);
                span_roles.shrinkRetainingCapacity(span_count);
                external_schemas.shrinkRetainingCapacity(external_count);
                deferred_containers.shrinkRetainingCapacity(container_count);
                try modulePointer(location.pointer, location.origin);
                try write(": never" ++ end_member);
                continue;
            };
            try write(end_member);
        }
        try endType("\n");
    }
    {
        for ([_][]const u8{ "__componentModels", "__definitionModels", "__rootModels" }) |table| {
            try write("export declare namespace ");
            try write(table);
            try write(" " ++ open_type);
            for (module_nodes.items) |location| {
                if (location.owner != null or tree.kind(location.node) == .array) continue;
                const named = moduleName(location, .schemas) orelse continue;
                if (!byte_string.bytesEqual(named.table, table)) continue;
                try write("export type ");
                try moduleIdentifier(named.name, location.origin);
                try write(" = " ++ open_type ++ "required: __schemas[");
                try quoted(location.pointer);
                try write("]" ++ end_member ++ "optional: __optionalSchemas[");
                try quoted(location.pointer);
                try write("];" ++ close_type ++ end_member);
            }
            try endType("\n");
        }
    }
}
fn moduleUsesDefaults(start: NodeId) !bool {
    if (module_defaults.get(start)) |cached| return cached;
    var visited: hashes.IntMap(NodeId, void) = .init(arena.allocator());
    var pending: std.ArrayList(NodeId) = .empty;
    try pending.append(arena.allocator(), start);
    var found = false;
    while (pending.pop()) |value| {
        if (visited.contains(value)) continue;
        try visited.put(value, {});
        if (module_defaults.get(value)) |cached| {
            if (cached) {
                found = true;
                break;
            }
            continue;
        }
        if (tree.kind(value) == .array) {
            try pending.appendSlice(arena.allocator(), tree.array(value).items);
            continue;
        }
        if (tree.kind(value) != .object) continue;
        if (field(value, "default") != null) {
            found = true;
            break;
        }
        if (string(field(value, "$ref"))) |ref| {
            const target = lookupRef(ref) catch {
                found = true;
                break;
            };
            try pending.append(arena.allocator(), target);
        }
        for ([_][]const u8{ "properties", "patternProperties", "$defs" }) |key| {
            const children = fieldDynamic(value, key) orelse continue;
            if (tree.kind(children) != .object) continue;
            try pending.appendSlice(arena.allocator(), tree.object(children).values());
        }
        for ([_][]const u8{ "allOf", "anyOf", "oneOf", "items", "prefixItems", "unevaluatedItems", "additionalProperties" }) |key| {
            if (fieldDynamic(value, key)) |child| try pending.append(arena.allocator(), child);
        }
    }
    try module_defaults.put(start, found);
    return found;
}
fn usesLegacyDiscriminator(version: []const u8) bool {
    const base = version[0 .. std.mem.findAny(u8, version, "-+") orelse version.len];
    if (byte_string.bytesEqual(base, "3.1.0")) return true;
    if (!byte_string.startsWith(base, "3.0.")) return false;
    const patch = std.fmt.parseInt(u32, base[4..], 10) catch return false;
    return patch < 4;
}

fn useTypeHelper(comptime helper: TypeHelper) !void {
    used_type_helpers.insert(helper);
    try write(@tagName(helper) ++ "<");
}

fn writeTypeHelpers() !void {
    if (!inline_common_types) try write(
        \\type __EmptyParameters = {
        \\  path?: never;
        \\  query?: never;
        \\  header?: never;
        \\  cookie?: never;
        \\};
        \\type __ResponseHeaders = {
        \\  [name: string]: unknown;
        \\};
        \\
    );
    if (!inline_common_types or used_type_helpers.contains(.__RequiredOnObjects)) try write(
        \\type __RequiredOnObjects<T, K extends PropertyKey> =
        \\  T extends readonly unknown[]
        \\    ? T
        \\    : T extends object
        \\      ? T & { [P in keyof T as P extends K ? P : never]-?: Exclude<T[P], undefined> }
        \\      : T;
        \\
    );
    if (!inline_common_types or used_type_helpers.contains(.__Discriminated)) try write(
        \\type __DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
        \\
    );
    if (!inline_common_types or used_type_helpers.contains(.__OmitDiscriminator)) try write(
        \\type __OmitDiscriminator<T, K extends PropertyKey> =
        \\  T extends readonly unknown[]
        \\    ? T
        \\    : T extends object
        \\      ? Omit<T, K>
        \\      : T;
        \\
    );
    if (!inline_common_types or used_type_helpers.contains(.__Discriminated)) try write(
        \\type __Discriminated<T, K extends PropertyKey, V> =
        \\  T extends readonly unknown[]
        \\    ? T
        \\    : T extends object
        \\      ? __DistributiveOmit<T, K> & { [P in K]: V }
        \\      : T;
        \\
        \\
    );
}

fn writePaths(root: NodeId) !void {
    const paths = field(root, "paths") orelse .empty_object;
    if (tree.kind(paths) != .object) return error.Invalid;
    const paths_start = output.items.len;
    try write("export interface paths " ++ open_type);
    var has_paths = false;
    var it = tree.object(paths).iterator();
    while (it.next()) |p| {
        if (byte_string.startsWith(p.key_ptr.*, "x-")) continue;
        has_paths = true;
        try docComment(p.value_ptr.*);
        try quoted(p.key_ptr.*);
        try write(": ");
        try pathItemType(p.value_ptr.*, .{ .category = .paths, .name = p.key_ptr.* });
        try write(end_member);
    }
    if (has_paths) try endType("\n") else {
        output.shrinkRetainingCapacity(paths_start);
        try write("export type paths = Record<string, never>;\n");
    }
}

fn generate(input_root: NodeId) !void {
    var empty: syntax.ObjectBuilder = .empty;
    if (module_fragment) try empty.put(arena.allocator(), "openapi", try tree.addString("3.1.0"));
    const root = if (module_fragment) try tree.addObject(empty) else input_root;
    const version = string(field(root, "openapi")) orelse return error.Invalid;
    openapi_30 = byte_string.startsWith(version, "3.0.");
    legacy_discriminator = usesLegacyDiscriminator(version);
    const keywords = std.mem.sliceAsBytes(tree.members.items(.keyword));
    const members = tree.members.items(.value);
    has_literal_exclusions = false;
    var negative_index = scanner.findAny(keywords, 0, &.{@backingInt(syntax.Keyword.not)});
    while (negative_index < keywords.len) : (negative_index = scanner.findAny(keywords, negative_index + 1, &.{@backingInt(syntax.Keyword.not)})) {
        const nested = members[negative_index];
        if (tree.kind(nested) == .object and tree.object(nested).containsAnyKeyword(&.{ .@"enum", .@"const", .@"$ref" })) {
            has_literal_exclusions = true;
            break;
        }
    }
    if (scanner.findAny(keywords, 0, &.{@backingInt(syntax.Keyword.discriminator)}) < keywords.len) {
        var inheritance = try std.bit_set.Dynamic.initEmpty(arena.allocator(), tree.nodes.items.len + 5);
        defer inheritance.deinit(arena.allocator());
        if (try scanDiscriminators(true, input_root, false, 0, &inheritance) and legacy_discriminator) {
            var schema_path: [discriminator_depth_limit + 1]json_pointer.Segment = undefined;
            try scanInheritedDiscriminators(input_root, .other, &schema_path, 0, inheritance);
        }
    } else {
        _ = try scanDiscriminators(false, input_root, false, 0, {});
    }
    if (inline_common_types) try writePaths(root) else try writeTypeHelpers();
    const components = field(root, "components") orelse .empty_object;
    if (tree.kind(components) != .object) return error.Invalid;
    const schemas = field(components, "schemas") orelse .empty_object;
    if (tree.kind(schemas) != .object) return error.Invalid;
    try write("export interface components " ++ open_type ++ "schemas: ");
    if (tree.object(schemas).count() == 0) {
        try write("never" ++ end_member);
    } else {
        try write(open_type);
        var it = tree.object(schemas).iterator();
        while (it.next()) |e| {
            try docComment(e.value_ptr.*);
            try propertyName(e.key_ptr.*);
            try write(": ");
            try schema(e.value_ptr.*, 0);
            try write(end_member);
        }
        try endType(end_member);
    }
    for ([_][]const u8{ "responses", "parameters", "requestBodies", "headers", "pathItems", "mediaTypes" }) |category| {
        if (byte_string.bytesEqual(category, "mediaTypes") and fieldDynamic(components, category) == null) continue;
        const entries = fieldDynamic(components, category) orelse .empty_object;
        if (tree.kind(entries) != .object) return error.Invalid;
        try write(category);
        if (tree.object(entries).count() == 0) {
            try write(": never" ++ end_member);
            continue;
        }
        try write(": " ++ open_type);
        var entry_iterator = tree.object(entries).iterator();
        while (entry_iterator.next()) |entry| {
            try docComment(entry.value_ptr.*);
            try memberName(entry.key_ptr.*, false);
            try write(": ");
            if (byte_string.bytesEqual(category, "responses")) {
                try responseType(entry.value_ptr.*);
            } else if (byte_string.bytesEqual(category, "requestBodies")) {
                try bodyType(entry.value_ptr.*);
            } else if (byte_string.bytesEqual(category, "pathItems")) {
                try pathItemType(entry.value_ptr.*, .{ .category = .pathItems, .name = entry.key_ptr.* });
            } else if (byte_string.bytesEqual(category, "mediaTypes")) {
                try mediaTypeType(entry.value_ptr.*);
            } else {
                try parameterType(entry.value_ptr.*, byte_string.bytesEqual(category, "headers"));
            }
            try write(end_member);
        }
        try endType(end_member);
    }
    try endType("\n");
    if (!inline_common_types) try writePaths(root);
    const webhooks = field(root, "webhooks") orelse .empty_object;
    if (tree.kind(webhooks) != .object) return error.Invalid;
    if (tree.object(webhooks).count() == 0) {
        try write("export type webhooks = Record<string, never>;\n");
    } else {
        try write("export interface webhooks " ++ open_type);
        var webhook_iterator = tree.object(webhooks).iterator();
        while (webhook_iterator.next()) |entry| {
            try docComment(entry.value_ptr.*);
            try memberName(entry.key_ptr.*, false);
            try write(": ");
            try pathItemType(entry.value_ptr.*, .{ .category = .webhooks, .name = entry.key_ptr.* });
            try write(end_member);
        }
        try endType("\n");
    }
    const defs = field(root, "$defs") orelse .empty_object;
    if (tree.kind(defs) != .object) return error.Invalid;
    if (tree.object(defs).count() != 0) {
        try write("interface $defs " ++ open_type);
        var def_iterator = tree.object(defs).iterator();
        while (def_iterator.next()) |entry| {
            try docComment(entry.value_ptr.*);
            try propertyName(entry.key_ptr.*);
            try write(": ");
            try schema(entry.value_ptr.*, 0);
            try write(end_member);
        }
        try endType("\n");
    }
    if (modules_enabled) try generateModuleExports();
    var index: usize = 0;
    var container_index: usize = 0;
    // A deferred container may introduce a new external reference, whose
    // schema can introduce another container. Drain both queues to a fixpoint.
    while (true) {
        if (!inline_common_types or index < external_schemas.items.len) {
            try write("interface __externalSchemas " ++ open_type);
            while (index < external_schemas.items.len) : (index += 1) {
                const ref = external_schemas.items[index];
                try quoted(ref);
                try write(": ");
                const previous = defaults_required;
                defaults_required = projections.referenceDefaults(ref) orelse previous;
                defer defaults_required = previous;
                try schema(try lookupRef(ref), 0);
                try write(end_member);
            }
            try endType("\n");
        }
        while (container_index < deferred_containers.items.len) : (container_index += 1) {
            const container = deferred_containers.items[container_index];
            const v = container.schema;
            try write(switch (container.kind) {
                .array, .dictionary => "interface ",
                .tuple, .bounded_array, .array_item => "type ",
            });
            try write(container.name);
            if (container.kind == .array_item or container.kind == .bounded_array) {
                const previous = defaults_required;
                defaults_required = container.defaults;
                defer defaults_required = previous;
                try write(" = ");
                if (container.kind == .array_item) {
                    const start = output.items.len;
                    try schema(v, 0);
                    if (snapshot.recording) snapshot.noteArrayItem(start, output.items.len);
                } else {
                    const items = field(v, "items");
                    try writeBoundedArray(arrayBounds(v, items, arrayPrefix(v, items)).bounded, 0, true);
                }
                try write(";\n");
                continue;
            }
            switch (container.kind) {
                .array => {
                    try write(" extends Array<");
                    try schema(field(v, "items") orelse .true_value, 0);
                    try write("> {}\n");
                },
                .tuple => {
                    const elements = field(v, "prefixItems") orelse field(v, "items").?;
                    try write(" = [");
                    for (tree.array(elements).items, 0..) |item, i| {
                        if (i > 0) try write(", ");
                        try schema(item, 0);
                    }
                    try write("];\n");
                },
                .dictionary => {
                    const additional = field(v, "additionalProperties");
                    const patterns = field(v, "patternProperties") orelse .empty_object;
                    if (try propertyNameEnum(v)) |keys| {
                        const props = tree.object(field(v, "properties") orelse .empty_object);
                        try write(" " ++ open_type);
                        for (keys.values, 0..) |key, i| {
                            const name_ = string(key) orelse continue;
                            if (props.get(name_) != null or PropertyNameEnum.contains(keys.values[0..i], name_)) continue;
                            try propertyName(name_);
                            try write("?: ");
                            try indexType(additional orelse .true_value, patterns, 0);
                            try write(end_member);
                        }
                        try endType("\n");
                    } else {
                        try write(" " ++ open_type ++ "[key: string]: ");
                        try indexType(additional, patterns, 0);
                        try write(";" ++ close_type ++ "\n");
                    }
                },
                .bounded_array, .array_item => unreachable,
            }
        }
        if (index == external_schemas.items.len) break;
    }
    if (uses_at_least_one_key) try write("type __AtLeastOneKey<K extends string> = { [P in K]: Record<P, NonNullable<unknown> | null> }[K];\n");
    if (uses_only_object_keys) try write(
        "type __OnlyObjectKeys<T, K extends string> = T extends readonly unknown[] ? T : T extends object ? " ++
            "Pick<T, Extract<K, keyof T>> & Record<Exclude<K, keyof T>, unknown> & Partial<Record<string extends keyof T ? never : Exclude<keyof T, K>, never>> : T;\n",
    );
    if (uses_nonempty_object) try write(
        "declare const __nonEmptyObject: unique symbol;\n" ++
            "type NonEmptyObject<T extends object> = keyof T extends never ? never : T & { readonly [__nonEmptyObject]: never };\n",
    );
    if (inline_common_types) try writeTypeHelpers();
    if (modules_enabled) try generateModuleImports();
}
export fn transform(len: usize, format: u32, inline_types: bool) u32 {
    return transformWithNavigation(len, format, false, false, inline_types);
}
export fn transform_navigation(len: usize, format: u32, inline_types: bool) u32 {
    return transformWithNavigation(len, format, true, false, inline_types);
}
export fn transform_modules(len: usize, format: u32, inline_types: bool) u32 {
    return transformWithNavigation(len, format, true, true, inline_types);
}
fn transformWithNavigation(len: usize, format: u32, navigation: bool, modules: bool, inline_types: bool) u32 {
    if (inline_common_types != inline_types and snapshot.previous_len != 0) snapshot.discard();
    inline_common_types = inline_types;
    checking = false;
    navigation_enabled = navigation;
    modules_enabled = modules;
    module_exports = false;
    module_fragment = false;
    emitting_module_schema = null;
    emitting_module_kind = null;
    output.clearRetainingCapacity();
    spans.clearRetainingCapacity();
    span_roles.clearRetainingCapacity();
    spans_are_utf16 = false;
    input_length = len;
    resetArena();
    module_nodes = .empty;
    module_locations = .init(arena.allocator());
    module_defaults = .init(arena.allocator());
    module_imports = .empty_object;
    module_import_usage = .init(arena.allocator());
    tree = syntax.Document.init(arena.allocator(), A);
    tree.table_allocator = A;
    defer tree.releaseTables();
    resetGeneration();
    if (navigation and !modules and format == 1 and len <= input.len and len >= 1024 * 1024 and len <= 32 * 1024 * 1024) {
        const bytes = input[0..len];
        if (snapshot.replay(bytes, &output, &spans, &span_roles, &shared_types, A, scalarType) catch false) {
            last_error_offset = 0;
            last_error_name = "";
            return renderTypes(inline_types);
        }
        output.clearRetainingCapacity();
        spans.clearRetainingCapacity();
        span_roles.clearRetainingCapacity();
        shared_types.blocks.clearRetainingCapacity();
        snapshot.consider(bytes);
        tree.track_scalar_reads = snapshot.recording;
    } else if (snapshot.previous_len != 0) {
        snapshot.discard();
    }
    defer snapshot.recording = false;
    const root = parseInput(len, format) orelse return 1;
    snapshot.recording = tree.track_scalar_reads;
    document = root;
    if (mayNeedUriResolution() and needsUriResolution(root, .other, 0)) return 3;
    if (modules and string(field(root, "openapi")) != null) {
        // Validate the same parsed tree without producing and transferring a
        // discarded TypeScript document. Fragment modules are checked when
        // the entry document traverses their references.
        checking = true;
        navigation_enabled = false;
        modules_enabled = false;
        generate(root) catch |err| {
            last_error_name = @errorName(err);
            return 2;
        };
        checking = false;
        resetGeneration();
        navigation_enabled = navigation;
        modules_enabled = modules;
    }
    if (modules) prepareModules(root) catch |err| {
        last_error_name = @errorName(err);
        return 2;
    };
    generate(root) catch |err| {
        last_error_name = @errorName(err);
        return 2;
    };
    if (snapshot.recording) snapshot.save(&tree, output.items, spans.items, span_roles.items, &shared_types) catch {};
    return renderTypes(inline_types);
}

fn renderTypes(inline_types: bool) u32 {
    if (inline_types) shared_types.blocks.clearRetainingCapacity();
    shared_types.emit(&output, &spans, &span_roles, &shared_output, A) catch |err| {
        last_error_name = @errorName(err);
        return 2;
    };
    return 0;
}

fn resetArena() void {
    // Reuse ordinary documents without compacting a huge arena into a large
    // first chunk, which inflates every subsequent arena growth allocation.
    _ = arena.reset(if (arena.queryCapacity() <= retained_arena_limit) .retain_capacity else .free_all);
}

fn resetGeneration() void {
    shared_types = type_sharing.Sharing.init(arena.allocator());
    uses_nonempty_object = false;
    used_type_helpers = .empty;
    uses_at_least_one_key = false;
    uses_only_object_keys = false;
    defaults_required = true;
    schema_direction = null;
    path_item_owner = null;
    projections = projection.Projection.init(&tree, arena.allocator(), lookupRef, patchedSchema);
    unevaluated_properties = unevaluated.Unevaluated.init(&tree, arena.allocator(), lookupRef);
    external_schemas = .empty;
    external_schema_indices = .init(arena.allocator());
    discriminator_targets = .init(arena.allocator());
    patched_schemas.flags.clearRetainingCapacity();
    discriminator_mapping_values = .init(arena.allocator());
    inherited_discriminators = .init(arena.allocator());
    intersection_required = .init(arena.allocator());
    literal_exclusions = .init(arena.allocator());
    active_schemas.flags.clearRetainingCapacity();
    reference_edges.clearRetainingCapacity();
    reference_children.clearRetainingCapacity();
    reference_graph.reset();
    reference_steps = 0;
    reference_targets = .empty;
    deferred_containers = .empty;
}

fn writeJson(value: NodeId, depth: usize) anyerror!void {
    if (depth > 100) return error.Unsupported;
    switch (tree.value(value)) {
        .object => |object| {
            try write("{");
            var it = object.iterator();
            var first = true;
            while (it.next()) |entry| {
                if (!first) try write(",");
                first = false;
                try quoted(entry.key_ptr.*);
                try write(":");
                try writeJson(entry.value_ptr.*, depth + 1);
            }
            try write("}");
        },
        .array => |array| {
            try write("[");
            for (array.items, 0..) |item, i| {
                if (i != 0) try write(",");
                try writeJson(item, depth + 1);
            }
            try write("]");
        },
        .string => |s| try quoted(s),
        else => try write(try std.json.Stringify.valueAlloc(arena.allocator(), tree.materialize(value, arena.allocator()) catch return error.OutOfMemory, .{})),
    }
}

export fn parse_document(len: usize, format: u32) u32 {
    return serializeDocument(len, format, .document);
}

// Entry mode preserves key types and repeated keys during JSON serialization.
export fn parse_yaml_stream(len: usize, mapping_entries: u32) u32 {
    return if (mapping_entries == 0) serializeDocument(len, 1, .stream) else serializeDocument(len, 1, .entries);
}

const Serialization = enum { document, stream, entries };

fn parseYamlStream(len: usize, comptime preserve_entries: bool) ?NodeId {
    defer tree.releaseScratch();
    last_error_offset = 0;
    last_error_name = "";
    if (len > input.len) {
        last_error_name = "InputAllocationFailed";
        return null;
    }
    const root = yaml.parseStream(&tree, input[0..len], &last_error_offset, preserve_entries) catch |err| {
        last_error_name = @errorName(err);
        return null;
    };
    last_error_offset = 0;
    return root;
}

fn serializeDocument(len: usize, format: u32, comptime mode: Serialization) u32 {
    checking = false;
    navigation_enabled = false;
    output.clearRetainingCapacity();
    spans.clearRetainingCapacity();
    span_roles.clearRetainingCapacity();
    spans_are_utf16 = false;
    input_length = len;
    resetArena();
    tree = syntax.Document.init(arena.allocator(), A);
    tree.table_allocator = A;
    defer tree.releaseTables();
    const root = (if (mode == .document) parseInput(len, format) else parseYamlStream(len, mode == .entries)) orelse return 1;
    writeJson(root, 0) catch {
        output.clearRetainingCapacity();
        spans.clearRetainingCapacity();
        const serialized = std.json.Stringify.valueAlloc(arena.allocator(), tree.materialize(root, arena.allocator()) catch return 1, .{}) catch return 1;
        write(serialized) catch return 1;
    };
    return 0;
}
