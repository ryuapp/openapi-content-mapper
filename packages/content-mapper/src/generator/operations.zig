const std = @import("std");
const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const containsAny = @import("../search.zig").containsAny;
const Generation = @import("../Generation.zig");
const io = &@import("../wasm_io.zig").buffers;
const arrays = @import("arrays.zig");
const ctx = @import("context.zig");
const modules = @import("modules.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;
const PathItemOwner = Generation.PathItemOwner;

const close_type = writer.close_type;
const end_member = writer.end_member;
const field = ctx.field;
const gen = &ctx.gen;
const open_type = writer.open_type;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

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
        if (gen.path_item_owner) |owner| {
            try write("parameters: ");
            if (owner.category == .pathItems) {
                try write("components[\"pathItems\"][");
            } else {
                try write(@tagName(owner.category));
                try write("[");
            }
            try writer.quoted(owner.name);
            try write("][\"parameters\"]" ++ end_member);
            return;
        }
    }
    if (!gen.inline_common_types and tree.array(inherited).items.len == 0 and tree.array(local).items.len == 0) {
        try write("parameters: __EmptyParameters" ++ end_member);
        return;
    }
    var merged: std.ArrayList(ParameterInfo) = .empty;
    try merged.ensureTotalCapacityPrecise(ctx.arena.allocator(), tree.array(inherited).items.len + tree.array(local).items.len);
    for (tree.array(inherited).items) |raw| {
        const param = try refs.resolve(raw);
        const name = string(field(param, "name")) orelse return error.Invalid;
        const location = string(field(param, "in")) orelse return error.Invalid;
        var overridden = false;
        for (tree.array(local).items) |local_raw| {
            const candidate = try refs.resolve(local_raw);
            const candidate_name = string(field(candidate, "name")) orelse return error.Invalid;
            const candidate_location = string(field(candidate, "in")) orelse return error.Invalid;
            if (byte_string.bytesEqual(name, candidate_name) and byte_string.bytesEqual(location, candidate_location)) {
                overridden = true;
                break;
            }
        }
        if (!overridden) merged.appendAssumeCapacity(.init(param, raw));
    }
    for (tree.array(local).items) |raw| merged.appendAssumeCapacity(.init(try refs.resolve(raw), raw));
    try write("parameters: ");
    const parameters_mark = writer.sharingMark();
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
        const group_mark = writer.sharingMark();
        try write(open_type);
        for (merged.items) |param| {
            if (param.location != location) continue;
            const name = string(field(param.node, "name")) orelse return error.Invalid;
            try writer.docComment(param.node);
            try writer.memberName(name, false);
            const r = param.required orelse .false_value;
            if (tree.kind(r) != .bool) return error.Invalid;
            try write(if (tree.boolean(r) or location == .path) ": " else "?: ");
            try parameterType(if (ctx.render_mode == .modules) param.source else param.node, false);
            try write(end_member);
        }
        try writer.endType("");
        try writer.finishSharing(group_mark);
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
        try parameterType(if (ctx.render_mode == .modules) param.source else param.node, false);
        try write(end_member);
    }
    try writer.endType("");
    try writer.finishSharing(parameters_mark);
    try write(end_member);
}

pub fn mediaTypeType(raw: NodeId) anyerror!void {
    const value = try refs.resolve(raw);
    if (tree.kind(value) != .object) return error.Invalid;
    const complete = field(value, "schema");
    const item = field(value, "itemSchema");
    const projected_complete = if (complete) |s| if (gen.schema_direction) |mode| try gen.projections.project(s, mode, gen.defaults_required) else s else null;
    const projected_item = if (item) |s| if (gen.schema_direction) |mode| try gen.projections.project(s, mode, gen.defaults_required) else s else null;
    try gen.projections.prepare();
    if (projected_complete == complete and projected_item == item and try modules.moduleObject(raw, if (gen.defaults_required) .mediaTypes else .optionalMediaTypes)) return;
    if (projected_complete) |s| {
        if (item != null) try write("(");
        try schema.emit(s, 0);
        if (item != null) try write(") & ");
    }
    if (projected_item) |s| {
        try arrays.writeArrayOf(s, 0);
    } else if (complete == null) try write("unknown");
}

fn contentMap(v: NodeId) !void {
    if (tree.kind(v) != .object) return error.Invalid;
    var ci = tree.object(v).iterator();
    while (ci.next()) |c| {
        try writer.quoted(c.key_ptr.*);
        try write(": ");
        const previous = gen.schema_direction;
        if (gen.schema_direction == .input and std.ascii.startsWithIgnoreCase(c.key_ptr.*, "multipart/")) gen.schema_direction = .multipart;
        defer gen.schema_direction = previous;
        try mediaTypeType(c.value_ptr.*);
        try write(end_member);
    }
}

pub fn parameterType(v: NodeId, is_header: bool) !void {
    if (try modules.moduleObject(v, if (is_header) .headers else .parameters)) return;
    const previous = gen.defaults_required;
    gen.defaults_required = false;
    defer gen.defaults_required = previous;
    const previous_direction = gen.schema_direction;
    gen.schema_direction = if (is_header) .output else .input;
    defer gen.schema_direction = previous_direction;
    const value = try refs.resolve(v);
    const whole_query = byte_string.bytesEqual(string(field(value, "in")) orelse "", "querystring");
    if (!whole_query) if (field(value, "schema")) |value_schema| {
        const projected = try gen.projections.project(value_schema, gen.schema_direction.?, gen.defaults_required);
        try gen.projections.prepare();
        return schema.emit(projected, 0);
    };
    if (field(value, "content")) |content| {
        if (is_header) {
            try write(open_type);
            try contentMap(content);
            return writer.endType("");
        }
        if (tree.kind(content) != .object or tree.object(content).count() != 1) return error.Invalid;
        return mediaTypeType(tree.object(content).values()[0]);
    }
    if (whole_query) return error.Invalid;
    try write(if (is_header) "unknown" else "string");
}

pub fn bodyType(body: NodeId) !void {
    const mark = writer.sharingMark();
    try bodyTypeInner(body);
    try writer.finishSharing(mark);
}

fn bodyTypeInner(body: NodeId) !void {
    if (try modules.moduleObject(body, .requestBodies)) return;
    const previous = gen.defaults_required;
    const previous_direction = gen.schema_direction;
    gen.schema_direction = .input;
    defer gen.schema_direction = previous_direction;
    gen.defaults_required = false;
    defer gen.defaults_required = previous;
    const resolved = try refs.resolve(body);
    try write(open_type ++ "content: ");
    const content_mark = writer.sharingMark();
    try write(open_type);
    const content = field(resolved, "content") orelse .empty_object;
    if (tree.kind(content) != .object) return error.Invalid;
    if (tree.object(content).count() == 0) try write("\"*/*\"?: never" ++ end_member) else try contentMap(content);
    try writer.endType("");
    try writer.finishSharing(content_mark);
    try write(";" ++ close_type);
}

fn componentObjectReference(raw: NodeId, comptime category: []const u8) !bool {
    if (ctx.render_mode == .modules) return false;
    const ref = string(field(raw, "$ref")) orelse return false;
    const prefix = "#/components/" ++ category ++ "/";
    if (!byte_string.startsWith(ref, prefix) or containsAny(ref[prefix.len..], "%~/")) return false;
    _ = try refs.resolve(raw);
    const name = ref[prefix.len..];
    try write("components[");
    try writer.quoted(category);
    try write("][");
    try writer.recordReferenceToken(ref, name);
    try writer.referenceName(name);
    try write("]");
    return true;
}

pub fn responseType(raw: NodeId) !void {
    const mark = writer.sharingMark();
    try responseTypeInner(raw);
    try writer.finishSharing(mark);
}

fn responseTypeInner(raw: NodeId) !void {
    if (try modules.moduleObject(raw, .responses)) return;
    if (try componentObjectReference(raw, "responses")) return;
    const previous = gen.defaults_required;
    gen.defaults_required = false;
    defer gen.defaults_required = previous;
    const previous_direction = gen.schema_direction;
    gen.schema_direction = .output;
    defer gen.schema_direction = previous_direction;
    const response = try refs.resolve(raw);
    const headers = field(response, "headers") orelse .empty_object;
    if (tree.kind(headers) != .object) return error.Invalid;
    try write(open_type ++ "headers: ");
    if (!gen.inline_common_types and tree.object(headers).count() == 0) {
        try write("__ResponseHeaders" ++ end_member);
    } else {
        try write(open_type ++ "[name: string]: unknown" ++ end_member);
        var hi = tree.object(headers).iterator();
        while (hi.next()) |entry| {
            const header = try refs.resolve(entry.value_ptr.*);
            const required = field(header, "required") orelse .false_value;
            if (tree.kind(required) != .bool) return error.Invalid;
            try writer.docComment(header);
            try writer.memberName(entry.key_ptr.*, false);
            try write(if (tree.boolean(required)) ": " else "?: ");
            try parameterType(if (ctx.render_mode == .modules) entry.value_ptr.* else header, true);
            try write(end_member);
        }
        try writer.endType(end_member);
    }
    const content = field(response, "content") orelse .empty_object;
    if (tree.kind(content) != .object) return error.Invalid;
    if (tree.object(content).count() != 0) {
        try write("content: ");
        const content_mark = writer.sharingMark();
        try write(open_type);
        try contentMap(content);
        try writer.endType("");
        try writer.finishSharing(content_mark);
        try write(";" ++ close_type);
    } else try write("content?: never;" ++ close_type);
}

fn requestBody(v: NodeId) !void {
    const raw = field(v, "requestBody") orelse return;
    const body = try refs.resolve(raw);
    const required = field(body, "required") orelse .false_value;
    if (tree.kind(required) != .bool) return error.Invalid;
    try write(if (tree.boolean(required)) "requestBody: " else "requestBody?: ");
    try bodyType(if (ctx.render_mode == .modules) raw else body);
    try write(end_member);
}

fn isMethod(name: []const u8) bool {
    for ([_][]const u8{ "get", "put", "post", "delete", "options", "head", "patch", "trace", "query" }) |method| if (byte_string.bytesEqual(name, method)) return true;
    return false;
}

fn operationType(path_item: NodeId, operation: NodeId) anyerror!void {
    const mark = writer.sharingMark();
    try operationTypeInner(path_item, operation);
    try writer.finishSharing(mark);
}

fn operationTypeInner(path_item: NodeId, operation: NodeId) anyerror!void {
    if (tree.kind(operation) != .object) return error.Invalid;
    try write(open_type);
    try parameters(path_item, operation);
    try requestBody(operation);
    try write("responses: ");
    const responses_mark = writer.sharingMark();
    try write(open_type);
    const responses = field(operation, "responses") orelse .empty_object;
    if (tree.kind(responses) != .object) return error.Invalid;
    var ri = tree.object(responses).iterator();
    while (ri.next()) |response| {
        const status = response.key_ptr.*;
        if (byte_string.startsWith(status, "x-")) continue;
        try writer.docComment(response.value_ptr.*);
        if (status.len == 3 and std.ascii.isDigit(status[0]) and std.ascii.isDigit(status[1]) and std.ascii.isDigit(status[2]) and status[0] != '0') try write(status) else try writer.memberName(status, false);
        try write(": ");
        try responseType(response.value_ptr.*);
        try write(end_member);
    }
    try writer.endType("");
    try writer.finishSharing(responses_mark);
    try write(";" ++ close_type);
}

pub fn pathItemType(raw: NodeId, owner: ?PathItemOwner) !void {
    const previous_owner = gen.path_item_owner;
    gen.path_item_owner = owner;
    defer gen.path_item_owner = previous_owner;
    if (try modules.moduleObject(raw, .pathItems)) return;
    const path_item = try refs.resolvePathItem(raw);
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
                try writer.docComment(entry.value_ptr.*);
                try writer.memberName(entry.key_ptr.*, false);
                try write(": ");
                try operationType(path_item, entry.value_ptr.*);
                try write(end_member);
            }
            try writer.endType(end_member);
            continue;
        }
        if (!isMethod(name)) {
            if (byte_string.bytesEqual(name, "parameters") or byte_string.bytesEqual(name, "summary") or byte_string.bytesEqual(name, "description") or byte_string.bytesEqual(name, "servers") or byte_string.startsWith(name, "x-")) continue;
            return error.Unsupported;
        }
        if (tree.kind(method.value_ptr.*) != .object) return error.Unsupported;
        try writer.docComment(method.value_ptr.*);
        try write(name);
        try write(": ");
        try operationType(path_item, method.value_ptr.*);
        try write(end_member);
    }
    try writer.endType("");
}

pub fn writePaths(root: NodeId) !void {
    const paths = field(root, "paths") orelse .empty_object;
    if (tree.kind(paths) != .object) return error.Invalid;
    const paths_start = io.output.items.len;
    try write("export interface paths " ++ open_type);
    var has_paths = false;
    var it = tree.object(paths).iterator();
    while (it.next()) |p| {
        if (byte_string.startsWith(p.key_ptr.*, "x-")) continue;
        has_paths = true;
        try writer.docComment(p.value_ptr.*);
        try writer.quoted(p.key_ptr.*);
        try write(": ");
        try pathItemType(p.value_ptr.*, .{ .category = .paths, .name = p.key_ptr.* });
        try write(end_member);
    }
    if (has_paths) try writer.endType("\n") else {
        io.output.shrinkRetainingCapacity(paths_start);
        try write("export type paths = Record<string, never>;\n");
    }
}
