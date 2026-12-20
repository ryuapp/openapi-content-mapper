const std = @import("std");
const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const LiteralBounds = @import("../LiteralBounds.zig");
const NumericBounds = @import("../NumericBounds.zig");
const io = &@import("../wasm_io.zig").buffers;
const arrays = @import("arrays.zig");
const composition = @import("composition.zig");
const constraints = @import("constraints.zig");
const ctx = @import("context.zig");
const modules = @import("modules.zig");
const objects = @import("objects.zig");
const refs = @import("refs.zig");
const scalars = @import("scalars.zig");
const schema_refs = @import("schema_refs.zig");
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

pub fn emit(raw: NodeId, depth: usize) anyerror!void {
    const reference = field(raw, "$ref");
    if (ctx.render_mode != .modules and reference != null and depth <= 100 and tree.object(raw).count() == 1) {
        if (string(reference)) |ref| {
            if (try schema_refs.writeDirectSchemaReference(ref)) return;
        } else if (gen.projections.index(reference.?)) |i| return schema_refs.writeProjected(raw, i);
    }
    const mark = if (reference == null) writer.sharingMark() else null;
    try schemaInner(raw, depth);
    try writer.finishSharing(mark);
}

fn schemaInner(raw: NodeId, depth: usize) anyerror!void {
    if (gen.projections.blobs.contains(raw)) {
        if (field(raw, "type")) |types| if (tree.kind(types) == .array) {
            var copy = try ctx.copyObject(raw);
            try write("(");
            for (tree.array(types).items, 0..) |typ, index| {
                const name = string(typ) orelse return error.Invalid;
                if (index > 0) try write(" | ");
                if (byte_string.bytesEqual(name, "string")) {
                    try write("Blob");
                } else {
                    try copy.put(ctx.arena.allocator(), "type", typ);
                    try writeBase(try tree.addObject(copy), depth + 1);
                }
            }
            if (isNullable(raw)) try write(" | null");
            try write(")");
            return;
        };
        try write(if (isNullable(raw)) "(Blob | null)" else "Blob");
        return;
    }
    if (ctx.render_mode == .modules and gen.emitting_module_schema != raw) {
        if (gen.module_locations.get(raw)) |index| {
            const location = gen.module_nodes.items[index];
            if (location.owner != null or gen.module_exports) {
                try modules.moduleType(location, if (gen.defaults_required) .schemas else .optionalSchemas, null);
                return;
            }
        }
    }
    const v = refs.patchedSchema(raw);
    if (depth > 100) return error.Unsupported;
    if (tree.kind(v) == .bool) {
        try write(if (tree.boolean(v)) "unknown" else "never");
        return;
    }
    if (tree.kind(v) != .object) return error.Unsupported;
    const conditional = constraints.conditionalRequirement(v);
    const plain = conditional == null and !tree.object(v).containsAnyKeyword(syntax.schema_modifiers);
    if (plain) if (field(v, "type")) |id| if (writer.emittedString(id)) |name| {
        if (scalars.scalarType(name)) |scalar| {
            if (try scalars.writeBoundedNumber(v, name)) {
                if (ctx.snapshot.recording) _ = tree.string(id);
                return;
            }
            const is_string = byte_string.bytesEqual(name, "string");
            const limit = if (is_string or ctx.snapshot.recording) tree.stringLimit(v) else .unbounded;
            const text = if (is_string) scalars.stringType(limit) else scalar;
            if (ctx.snapshot.recording) {
                if (limit != .unbounded or NumericBounds.read(tree, v, gen.openapi_30).lower != null) {
                    _ = tree.string(id);
                } else if (tree.sourceOrigin(name)) |loc| ctx.snapshot.note(loc, io.output.items.len, text.len, true);
            }
            return write(text);
        }
        if (ctx.snapshot.recording) _ = tree.string(id);
    };
    const identity = if (tree.object(raw).count() > 0) raw else NodeId.null_value;
    const scope = try refs.walk.enter(identity);
    defer refs.walk.leave(scope);
    if (plain) return writeBase(v, depth);
    const excluded = if (gen.has_literal_exclusions) try constraints.excludedLiterals(v) else &.{};
    if (excluded.len != 0) try write("Exclude<");
    const nullable = isNullable(v) and (!gen.openapi_30 or !hasComposition(v));
    if (nullable) try write("(");
    if (conditional != null) try write("((");
    try constraints.writeNonNull(v, depth);
    if (conditional) |constraint| {
        try write(") & (");
        if (constraints.requiredOnly(constraint.condition)) |keys| {
            try constraints.writeRequiredChoice(keys, true);
        } else {
            try emit(constraint.condition, depth + 1);
        }
        try write(" | ");
        try constraints.writeRequiredChoice(constraint.keys, true);
        try write("))");
    }
    if (nullable) try write(") | null");
    if (excluded.len != 0) {
        try write(", ");
        try unions.writeOneOfRemainder(.{ .literals = excluded }, depth);
        try write(">");
    }
}

pub fn isNullable(value: NodeId) bool {
    if (field(value, "nullable") != .true_value) return false;
    if (gen.openapi_30 and (string(field(value, "type")) == null or field(value, "$ref") != null)) return false;
    if (field(value, "const")) |literal| if (literal != .null_value) return false;
    const literals = field(value, "enum") orelse return true;
    return tree.kind(literals) == .array and std.mem.findScalar(NodeId, tree.array(literals).items, .null_value) != null;
}

pub fn hasComposition(v: NodeId) bool {
    return tree.object(v).containsAnyKeyword(&.{ .allOf, .oneOf, .anyOf });
}

pub fn writeNonNullValue(v: NodeId, depth: usize) anyerror!void {
    if (field(v, "$defs")) |defs| if (tree.kind(defs) != .object) return error.Invalid;
    if (refs.reference(v)) |ref| return schema_refs.writeReference(v, ref, depth);
    if (hasComposition(v)) return composition.writeComposition(v, depth);
    return writeBase(v, depth);
}

pub fn writeBase(v: NodeId, depth: usize) anyerror!void {
    const string_limit = tree.stringLimit(v);
    if (field(v, "const")) |constant| {
        if (!LiteralBounds.read(unions.oneOfAnalysis(), v).allows(constant)) return write("never");
        try scalars.literalType(constant, depth + 1);
        return;
    }
    if (field(v, "enum")) |list| {
        if (tree.kind(list) != .array) return error.Unsupported;
        const items = tree.array(list).items;
        const bounds = LiteralBounds.read(unions.oneOfAnalysis(), v);
        const multiline = items.len >= writer.multiline_variant_count;
        const separator = if (multiline) next_variant else " | ";
        if (multiline) try write(open_group);
        var emitted = false;
        for (items) |item| {
            if (!bounds.allows(item)) continue;
            if (emitted) try write(separator);
            try scalars.literalType(item, depth + 1);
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
        const has_number = ctx.hasRequired(items, "number");
        var emitted = false;
        try write("(");
        for (items, 0..) |item, i| {
            const name = string(item) orelse return error.Invalid;
            if ((has_number and byte_string.bytesEqual(name, "integer")) or ctx.hasRequired(items[0..i], name)) continue;
            if (emitted) try write(" | ");
            emitted = true;
            var copy = try ctx.copyObject(v);
            try copy.put(ctx.arena.allocator(), "type", item);
            try writeBase(try tree.addObject(copy), depth + 1);
        }
        try write(")");
        return;
    };
    const declared = string(types);
    const can_be_object = declared == null or byte_string.bytesEqual(declared.?, "object");
    const property_names = if (can_be_object) try objects.propertyNameEnum(v) else null;
    const nonempty_names = can_be_object and try objects.forbidsEmptyPropertyName(v);
    const implicit_object_bound = declared == null and (tree.lengthBound(field(v, "maxProperties")) == 0 or
        (!hasComposition(v) and objects.saturatedObjectKeys(v) != null));
    const typ = declared orelse if (property_names != null or nonempty_names or implicit_object_bound or field(v, "properties") != null or field(v, "additionalProperties") != null or field(v, "patternProperties") != null) "object" else {
        if (!hasComposition(v)) {
            const bounds = arrays.untypedArrayBounds(v);
            if (bounds != .fallback) return arrays.writeUntypedArrayBounds(v, bounds, depth);
        }
        if (string_limit != .unbounded) {
            try write("(");
            try scalars.writeStringConstraint(string_limit);
            return write(")");
        }
        try write("unknown");
        return;
    };
    if (byte_string.bytesEqual(typ, "string")) return write(scalars.stringType(string_limit));
    if (scalars.scalarType(typ)) |scalar| {
        if (try scalars.writeBoundedNumber(v, typ)) return;
        return write(scalar);
    }
    if (byte_string.bytesEqual(typ, "array")) return arrays.writeArray(v, depth);
    if (byte_string.bytesEqual(typ, "object")) {
        const implicit = types == null and (property_names != null or nonempty_names or implicit_object_bound);
        if (implicit) try write("(");
        if (nonempty_names) try write("((");
        try objects.writeObject(v, if (nonempty_names) types orelse .true_value else types, property_names, depth);
        if (nonempty_names) try write(") & { \"\"?: never })");
        if (implicit) try write(" | unknown[] | string | number | boolean | null)");
    } else return error.Unsupported;
}
