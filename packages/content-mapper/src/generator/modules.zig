const std = @import("std");
const byte_string = @import("../equal.zig");
const hashes = @import("../hash.zig");
const syntax = @import("../document.zig");
const Generation = @import("../Generation.zig");
const io = &@import("../wasm_io.zig").buffers;
const ctx = @import("context.zig");
const operations = @import("operations.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;
const Origin = syntax.Origin;
const ModuleKind = Generation.ModuleKind;
const ModuleNode = Generation.ModuleNode;

const close_type = writer.close_type;
const end_member = writer.end_member;
const field = ctx.field;
const gen = &ctx.gen;
const open_type = writer.open_type;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

fn collectModuleNodes(value: NodeId, path: []const u8, owner: ?[]const u8, origin: ?Origin, depth: usize) anyerror!void {
    if (depth > 256) return error.Unsupported;
    if (tree.kind(value) != .object and tree.kind(value) != .array and tree.kind(value) != .bool) return;
    const index = gen.module_nodes.items.len;
    try gen.module_nodes.append(ctx.arena.allocator(), .{ .node = value, .pointer = path, .owner = owner, .origin = origin });
    // Empty objects share a singleton NodeId across every source file.
    // Only allocated objects have an identity that can own a module location.
    if (tree.kind(value) == .object and value != .empty_object) try gen.module_locations.put(value, index);
    if (tree.kind(value) == .array) {
        for (tree.array(value).items, 0..) |item, i| try collectModuleNodes(item, try ctx.arena.allocator().print("{s}/{d}", .{ path, i }), owner, null, depth + 1);
        return;
    }
    if (tree.kind(value) != .object) return;
    var it = tree.object(value).iterator();
    while (it.next()) |entry| {
        const key = entry.key_ptr.*;
        if (owner == null and path.len == 1 and (byte_string.bytesEqual(key, "x-openapi-content-mapper-documents") or byte_string.bytesEqual(key, "x-openapi-content-mapper-module"))) continue;
        const tilde = try std.mem.replaceOwned(u8, ctx.arena.allocator(), key, "~", "~0");
        const token = try std.mem.replaceOwned(u8, ctx.arena.allocator(), tilde, "/", "~1");
        try collectModuleNodes(entry.value_ptr.*, try ctx.arena.allocator().print("{s}/{s}", .{ path, token }), owner, tree.origin(key), depth + 1);
    }
}

const ModuleName = struct { name: []const u8, table: []const u8 };
fn typeIdentifierName(name: []const u8) bool {
    if (!writer.identifierName(name)) return false;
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
    const start = io.output.items.len;
    try writer.quoted(path);
    if (origin) |source| {
        try io.spans.append(ctx.allocator, .{ .generated = @intCast(start), .generated_len = @intCast(io.output.items.len - start), .original = @intCast(source.start), .original_len = @intCast(source.len) });
        if (ctx.render_mode.navigable()) try io.span_roles.append(ctx.allocator, 0);
    }
}

pub fn moduleType(location: ModuleNode, kind: ModuleKind, ref: ?[]const u8) !void {
    if (location.owner) |owner| {
        try gen.module_import_usage.put(owner, {});
        try write("__Module");
        try write(owner);
        try write(".");
    }
    if (moduleName(location, kind)) |named| {
        try write(named.table);
        try write(".");
        if (ref) |source| try writer.recordReferenceToken(source, named.name);
        try moduleIdentifier(named.name, if (ref != null) tree.origin(named.name) else null);
        try write(if (kind == .schemas) "[\"required\"]" else "[\"optional\"]");
        return;
    } else {
        try write("__");
        try write(@tagName(kind));
        try write("[");
        try modulePointer(location.pointer, if (ref) |source| tree.origin(source) else null);
    }
    try write("]");
}

fn moduleIdentifier(name: []const u8, origin: ?Origin) !void {
    const start = io.output.items.len;
    try write(name);
    if (origin) |source| {
        try io.spans.append(ctx.allocator, .{ .generated = @intCast(start), .generated_len = @intCast(name.len), .original = @intCast(source.start), .original_len = @intCast(source.len) });
        if (ctx.render_mode.navigable()) try io.span_roles.append(ctx.allocator, if (source.len == name.len and byte_string.bytesEqual(io.input[source.start..][0..source.len], name)) 1 else 0);
    }
}

pub fn moduleObject(raw: NodeId, kind: ModuleKind) !bool {
    if (ctx.render_mode != .modules) return false;
    if (kind == .pathItems and field(raw, "$ref") != null and tree.object(raw).count() != 1) return false;
    const target = try refs.resolve(raw);
    const index = gen.module_locations.get(target) orelse return false;
    const location = gen.module_nodes.items[index];
    if (location.owner == null and (!gen.module_exports or (gen.emitting_module_schema == target and gen.emitting_module_kind == kind))) return false;
    try moduleType(location, kind, string(field(raw, "$ref")));
    return true;
}

pub fn prepareModules(root: NodeId) !void {
    const options = field(root, "x-openapi-content-mapper-module") orelse return;
    gen.module_exports = tree.boolean(field(options, "exports") orelse .false_value);
    gen.module_fragment = tree.boolean(field(options, "fragment") orelse .false_value);
    if (gen.module_exports) try collectModuleNodes(root, "#", null, null, 0);
    const imports = field(options, "imports") orelse .empty_object;
    gen.module_imports = imports;
    const documents = field(root, "x-openapi-content-mapper-documents") orelse .empty_object;
    var it = tree.object(imports).iterator();
    while (it.next()) |entry| {
        const imported = ctx.fieldDynamic(documents, entry.key_ptr.*) orelse continue;
        try collectModuleNodes(imported, "#", entry.key_ptr.*, null, 0);
    }
}

pub fn generateModuleImports() !void {
    var it = tree.object(gen.module_imports).iterator();
    while (it.next()) |entry| {
        if (!gen.module_import_usage.contains(entry.key_ptr.*)) continue;
        try write("import type * as __Module");
        try write(entry.key_ptr.*);
        try write(" from ");
        try writer.quoted(string(entry.value_ptr.*) orelse return error.Invalid);
        try write(";\n");
    }
}

pub fn generateModuleExports() !void {
    if (!gen.module_exports) return;
    for (std.meta.tags(ModuleKind)) |kind| {
        try write("export interface __");
        try write(@tagName(kind));
        try write(" " ++ open_type);
        for (gen.module_nodes.items) |location| {
            if (location.owner != null or tree.kind(location.node) == .array) continue;
            if (tree.kind(location.node) != .object and kind != .schemas and kind != .optionalSchemas) continue;
            const start = io.output.items.len;
            const span_count = io.spans.items.len;
            const external_count = gen.external_schemas.items.len;
            const container_count = gen.deferred_containers.items.len;
            try modulePointer(location.pointer, location.origin);
            try write(": ");
            gen.emitting_module_schema = location.node;
            gen.emitting_module_kind = kind;
            gen.defaults_required = kind != .optionalSchemas and kind != .optionalMediaTypes;
            const generated = if (kind == .optionalSchemas and !try moduleUsesDefaults(location.node)) blk: {
                try write("__schemas[");
                try writer.quoted(location.pointer);
                try write("]");
                break :blk @as(anyerror!void, {});
            } else switch (kind) {
                .schemas, .optionalSchemas => schema.emit(location.node, 0),
                .responses => operations.responseType(location.node),
                .parameters => operations.parameterType(location.node, false),
                .headers => operations.parameterType(location.node, true),
                .requestBodies => operations.bodyType(location.node),
                .pathItems => operations.pathItemType(location.node, null),
                .mediaTypes, .optionalMediaTypes => operations.mediaTypeType(location.node),
            };
            gen.emitting_module_schema = null;
            gen.emitting_module_kind = null;
            gen.defaults_required = true;
            generated catch |err| {
                if (err == error.OutOfMemory) return err;
                io.output.shrinkRetainingCapacity(start);
                io.spans.shrinkRetainingCapacity(span_count);
                io.span_roles.shrinkRetainingCapacity(span_count);
                gen.external_schemas.shrinkRetainingCapacity(external_count);
                gen.deferred_containers.shrinkRetainingCapacity(container_count);
                try modulePointer(location.pointer, location.origin);
                try write(": never" ++ end_member);
                continue;
            };
            try write(end_member);
        }
        try writer.endType("\n");
    }
    {
        for ([_][]const u8{ "__componentModels", "__definitionModels", "__rootModels" }) |table| {
            try write("export declare namespace ");
            try write(table);
            try write(" " ++ open_type);
            for (gen.module_nodes.items) |location| {
                if (location.owner != null or tree.kind(location.node) == .array) continue;
                const named = moduleName(location, .schemas) orelse continue;
                if (!byte_string.bytesEqual(named.table, table)) continue;
                try write("export type ");
                try moduleIdentifier(named.name, location.origin);
                try write(" = " ++ open_type ++ "required: __schemas[");
                try writer.quoted(location.pointer);
                try write("]" ++ end_member ++ "optional: __optionalSchemas[");
                try writer.quoted(location.pointer);
                try write("];" ++ close_type ++ end_member);
            }
            try writer.endType("\n");
        }
    }
}

fn moduleUsesDefaults(start: NodeId) !bool {
    if (gen.module_defaults.get(start)) |cached| return cached;
    var visited: hashes.IntMap(NodeId, void) = .init(ctx.arena.allocator());
    var pending: std.ArrayList(NodeId) = .empty;
    try pending.append(ctx.arena.allocator(), start);
    var found = false;
    while (pending.pop()) |value| {
        if (visited.contains(value)) continue;
        try visited.put(value, {});
        if (gen.module_defaults.get(value)) |cached| {
            if (cached) {
                found = true;
                break;
            }
            continue;
        }
        if (tree.kind(value) == .array) {
            try pending.appendSlice(ctx.arena.allocator(), tree.array(value).items);
            continue;
        }
        if (tree.kind(value) != .object) continue;
        if (field(value, "default") != null) {
            found = true;
            break;
        }
        if (string(field(value, "$ref"))) |ref| {
            const target = refs.lookupRef(ref) catch {
                found = true;
                break;
            };
            try pending.append(ctx.arena.allocator(), target);
        }
        for ([_][]const u8{ "properties", "patternProperties", "$defs" }) |key| {
            const children = ctx.fieldDynamic(value, key) orelse continue;
            if (tree.kind(children) != .object) continue;
            try pending.appendSlice(ctx.arena.allocator(), tree.object(children).values());
        }
        for ([_][]const u8{ "allOf", "anyOf", "oneOf", "items", "prefixItems", "unevaluatedItems", "additionalProperties" }) |key| {
            if (ctx.fieldDynamic(value, key)) |child| try pending.append(ctx.arena.allocator(), child);
        }
    }
    try gen.module_defaults.put(start, found);
    return found;
}
