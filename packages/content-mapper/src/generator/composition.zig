const std = @import("std");
const byte_string = @import("../equal.zig");
const hashes = @import("../hash.zig");
const syntax = @import("../document.zig");
const type_layout = @import("../type_layout.zig");
const ctx = @import("context.zig");
const discriminators = @import("discriminators.zig");
const helpers = @import("helpers.zig");
const objects = @import("objects.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const unions = @import("unions.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const close_group = writer.close_group;
const field = ctx.field;
const gen = &ctx.gen;
const next_variant = writer.next_variant;
const open_group = writer.open_group;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

fn hasCompositionCore(v: NodeId) !bool {
    if (field(v, "const") != null or field(v, "enum") != null) return true;
    if (field(v, "type")) |typ| {
        if (tree.kind(typ) != .string or !byte_string.bytesEqual(tree.string(typ), "object")) return true;
    }
    var has_fields = false;
    for ([_][]const u8{ "properties", "patternProperties" }) |key| {
        if (ctx.fieldDynamic(v, key)) |entries| {
            if (tree.kind(entries) != .object) return error.Invalid;
            if (tree.object(entries).count() > 0) has_fields = true;
        }
    }
    if (field(v, "additionalProperties") != null or field(v, "unevaluatedProperties") != null or try objects.propertyNameEnum(v) != null or
        try objects.forbidsEmptyPropertyName(v) or
        tree.lengthBound(field(v, "maxProperties")) == 0) has_fields = true;
    return has_fields;
}

pub fn openObjectIntersection(v: NodeId) !bool {
    const typ = string(field(v, "type"));
    return typ != null and byte_string.bytesEqual(typ.?, "object") and
        field(v, "additionalProperties") == null and
        field(v, "unevaluatedProperties") == null and
        field(v, "allOf") == null and field(v, "oneOf") == null and field(v, "anyOf") == null and
        field(v, "not") == null and objects.saturatedObjectKeys(v) == null and
        !try hasCompositionCore(v);
}

// Required names can refer to properties declared in another intersection branch.
pub fn intersectionRequired(v: NodeId) !?NodeId {
    if (field(v, "allOf") == null) return null;
    if (gen.intersection_required.get(v)) |cached| return cached;
    var pending: std.ArrayList(NodeId) = .empty;
    var visited = hashes.IntMap(NodeId, void).init(ctx.arena.allocator());
    var names = hashes.StringMap(void).init(ctx.arena.allocator());
    var required: std.ArrayList(NodeId) = .empty;
    try pending.append(ctx.arena.allocator(), v);
    while (pending.pop()) |raw| {
        if (visited.contains(raw)) continue;
        try visited.put(raw, {});
        if (gen.intersection_required.get(raw)) |cached| {
            if (cached) |list| for (tree.array(list).items) |key| {
                const name = tree.string(key);
                if (!names.contains(name)) {
                    try names.put(name, {});
                    try required.append(ctx.arena.allocator(), key);
                }
            };
            continue;
        }
        const item = refs.patchedSchema(raw);
        if (field(item, "required")) |list| {
            if (tree.kind(list) != .array) return error.Invalid;
            for (tree.array(list).items) |key| {
                const name = string(key) orelse return error.Invalid;
                // Locally declared properties already carry their requiredness.
                // Only cross-branch constraints need a wrapper; this also keeps
                // discriminator overrides and shared ordinary types unchanged.
                if (field(item, "properties")) |properties| if (ctx.fieldDynamic(properties, name) != null) continue;
                if (!names.contains(name)) {
                    try names.put(name, {});
                    try required.append(ctx.arena.allocator(), key);
                }
            }
        }
        if (string(field(item, "$ref"))) |ref| try pending.append(ctx.arena.allocator(), try refs.lookupRef(ref));
        if (field(item, "allOf")) |list| {
            if (tree.kind(list) != .array) return error.Invalid;
            try pending.appendSlice(ctx.arena.allocator(), tree.array(list).items);
        }
    }
    const result: ?NodeId = if (names.count() == 0) null else try tree.addArrayItems(required.items);
    if (result == null) {
        var it = visited.keyIterator();
        while (it.next()) |node| try gen.intersection_required.put(node.*, null);
    }
    try gen.intersection_required.put(v, result);
    return result;
}

pub fn writeComposition(v: NodeId, depth: usize) anyerror!void {
    const has_literals = field(v, "const") != null or field(v, "enum") != null;
    const legacy_nullable = gen.openapi_30 and schema.isNullable(v);
    if (has_literals and !legacy_nullable) {
        const choices = field(v, "oneOf") orelse return schema.writeBase(v, depth);
        if (tree.kind(choices) != .array or tree.array(choices).items.len == 0) return schema.writeBase(v, depth);
    }
    const has_type = field(v, "type") != null;
    const core = if (try redundantObjectCore(v)) false else has_type or try hasCompositionCore(v);
    const object_constraint = core and !has_type and !has_literals and field(v, "anyOf") != null;
    if (object_constraint) {
        try write("((");
        try schema.writeBase(v, depth);
        try write(") extends infer Shape ? (");
    }
    var emitted = false;
    inline for (.{ "oneOf", "anyOf", "allOf" }) |kind| {
        if (field(v, kind)) |list| {
            const all_of = comptime byte_string.bytesEqual(kind, "allOf");
            if (tree.kind(list) != .array or tree.array(list).items.len == 0) return error.Unsupported;
            const items = tree.array(list).items;
            const multiline = items.len >= writer.multiline_composition_count;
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
                try unions.writeOneOf(items, metadata, typ != null and byte_string.bytesEqual(typ.?, "object") and !schema.isNullable(v), separator, depth + 1);
            } else if (all_of) {
                for (items, 0..) |item, i| {
                    if (i > 0) try write(separator);
                    try write("(");
                    try allOfItem(item, metadata, depth + 1);
                    try write(")");
                }
            } else {
                try unions.writeAnyOf(items, metadata, separator, depth + 1);
            }
            if (multiline) try write(close_group) else if (!all_of) try write(")");
            if (comptime byte_string.bytesEqual(kind, "oneOf")) {
                if (gen.openapi_30 and items.len > 1 and try unions.overlappingLegacyNull(items)) try write(" & {}");
            }
        }
    }
    if (object_constraint) {
        try write(") extends infer T ? unknown extends T ? Shape | unknown[] | string | number | boolean | null : T extends readonly unknown[] ? T : T extends object ? T & Shape : T : never : never)");
    } else if (core) {
        try write(" & (");
        try schema.writeBase(v, depth);
        if (legacy_nullable and !has_literals) try write(" | null");
        try write(")");
    }
}

fn redundantObjectCore(v: NodeId) !bool {
    const typ = string(field(v, "type")) orelse return false;
    if (!byte_string.bytesEqual(typ, "object")) return false;
    const list = field(v, "oneOf") orelse return false;
    if (tree.kind(list) != .array or field(v, "allOf") != null or field(v, "anyOf") != null or schema.isNullable(v)) return false;
    const items = tree.array(list).items;
    var has_saturated = false;
    for (items) |item| {
        if (objects.saturatedObjectKeys(item) != null) has_saturated = true;
    }
    if (!has_saturated or try hasCompositionCore(v)) return false;
    for (items) |item| {
        const target = refs.resolve(item) catch return false;
        const name = string(field(target, "type")) orelse name: {
            const branches = field(target, "allOf") orelse return false;
            if (tree.kind(branches) != .array) return false;
            for (tree.array(branches).items) |branch| {
                const resolved = refs.resolve(branch) catch return false;
                if (!schema.isNullable(resolved) and byte_string.bytesEqual(string(field(resolved, "type")) orelse "", "object")) break :name "object";
            }
            return false;
        };
        if (schema.isNullable(target) or !byte_string.bytesEqual(name, "object")) return false;
    }
    return true;
}

fn allOfItem(item: NodeId, parent_required: ?NodeId, depth: usize) anyerror!void {
    const target = if (field(item, "discriminator") != null) item else try refs.resolve(item);
    const constraint = refs.patchedSchema(target);
    if (field(constraint, "type")) |types| {
        if (tree.kind(types) == .array) {
            var object = try ctx.copyObject(constraint);
            try object.put(ctx.arena.allocator(), "type", try tree.addString("object"));
            if (try openObjectIntersection(try tree.addObject(object)) and try transparentAllOfReference(item, target)) {
                if (tree.array(types).items.len == 0) return error.Invalid;
                try write("(");
                for (tree.array(types).items, 0..) |typ, index| {
                    if (tree.kind(typ) != .string) return error.Invalid;
                    if (index > 0) try write(" | ");
                    try object.put(ctx.arena.allocator(), "type", typ);
                    try intersectionObject(try tree.addObject(object), depth);
                }
                try write(")");
                return;
            }
        }
    }
    if (try openObjectIntersection(constraint) and try transparentAllOfReference(item, target)) return intersectionObject(constraint, depth);
    const disc = if (gen.legacy_discriminator) try discriminators.inheritedDiscriminator(target) else null;
    const property = if (disc) |value| string(field(value, "propertyName")) else null;
    if (property != null) try helpers.useTypeHelper(.__OmitDiscriminator);
    try requiredSchema(item, parent_required, depth);
    if (property) |key| {
        try write(", ");
        try writer.quoted(key);
        try write(">");
    }
}

fn transparentAllOfReference(item: NodeId, target: NodeId) !bool {
    // Constraints anywhere in the alias chain can change the inherited shape.
    var current = item;
    while (current != target) {
        if (try hasCompositionCore(current) or schema.isNullable(current) or
            (!gen.openapi_30 and tree.stringLimit(current) != .unbounded) or
            tree.object(current).containsAnyKeyword(&.{ .required, .items, .prefixItems, .minItems, .maxItems })) return false;
        const ref = string(field(current, "$ref")) orelse return false;
        current = try refs.lookupRef(ref);
    }
    return true;
}

fn intersectionObject(constraint: NodeId, depth: usize) anyerror!void {
    if (try openObjectIntersection(constraint)) {
        try write(if (schema.isNullable(constraint)) "(Record<string, unknown> | null)" else "Record<string, unknown>");
    } else try schema.emit(constraint, depth);
}

pub fn requiredSchema(item: NodeId, parent_required: ?NodeId, depth: usize) anyerror!void {
    const required = parent_required orelse .empty_array;
    if (tree.kind(required) != .array) return error.Invalid;
    if (tree.kind(item) != .object) return schema.emit(item, depth);
    const inherited = tree.array(required).items;
    if (field(item, "$ref") != null) {
        if (inherited.len == 0) return schema.emit(item, depth);
        for (inherited) |key| {
            if (tree.kind(key) != .string) return error.Invalid;
        }
        try helpers.useTypeHelper(.__RequiredOnObjects);
        try schema.emit(item, depth);
        try write(", ");
        for (inherited, 0..) |key, i| {
            if (i > 0) try write(" | ");
            try writer.quoted(tree.string(key));
        }
        try write(">");
        return;
    }
    const patched = refs.patchedSchema(item);
    const own = ctx.requiredEntries(patched);
    if (own.len == 0 and inherited.len == 0) return schema.emit(item, depth);
    const properties = field(patched, "properties") orelse .empty_object;
    var merged: std.ArrayList(NodeId) = .empty;
    for (own) |key| {
        const name = string(key) orelse return error.Invalid;
        if (ctx.fieldDynamic(properties, name) != null) try merged.append(ctx.arena.allocator(), key);
    }
    const retained = merged.items.len;
    for (inherited) |key| {
        const name = string(key) orelse return error.Invalid;
        if (ctx.fieldDynamic(properties, name) != null) try merged.append(ctx.arena.allocator(), key);
    }
    if (retained == own.len and merged.items.len == own.len) return schema.emit(item, depth);
    var copy = try ctx.copyObject(patched);
    try copy.put(ctx.arena.allocator(), "required", try tree.addArrayItems(merged.items));
    try schema.emit(try tree.addObject(copy), depth);
}
