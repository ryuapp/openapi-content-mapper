const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const containsAny = @import("../search.zig").containsAny;
const json_pointer = @import("../json_pointer.zig");
const arrays = @import("arrays.zig");
const composition = @import("composition.zig");
const constraints = @import("constraints.zig");
const ctx = @import("context.zig");
const modules = @import("modules.zig");
const objects = @import("objects.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const field = ctx.field;
const gen = &ctx.gen;
const tree = &ctx.tree;
const write = writer.write;

pub fn writeDirectSchemaReference(ref: []const u8) !bool {
    const prefix = "#/components/schemas/";
    if (!byte_string.startsWith(ref, prefix) or containsAny(ref[prefix.len..], "%~/")) return false;
    _ = try refs.resolveReference(ref);
    const name = ref[prefix.len..];
    try write("components[\"schemas\"][");
    try writer.recordReferenceToken(ref, name);
    try writer.referenceName(name);
    try write("]");
    return true;
}

fn referenceSibling(v: NodeId, depth: usize) anyerror!void {
    if (try composition.openObjectIntersection(v)) {
        try write("Record<string, unknown>");
    } else if (field(v, "additionalProperties") == .false_value and
        (field(v, "properties") orelse .empty_object) == .empty_object and
        (field(v, "patternProperties") orelse .empty_object) == .empty_object and
        !tree.object(v).containsAnyKeyword(&.{ .type, .@"const", .@"enum", .allOf, .oneOf, .anyOf, .unevaluatedProperties }) and
        try objects.propertyNameEnum(v) == null and !try objects.forbidsEmptyPropertyName(v))
    {
        try write("Record<string, never> | unknown[] | string | number | boolean | null");
    } else try constraints.writeNonNull(v, depth);
}

fn arrayReferenceConstraint(v: NodeId, ref: NodeId, depth: usize) anyerror!void {
    var array_schema: syntax.ObjectBuilder = .empty;
    try array_schema.put(ctx.arena.allocator(), "type", try tree.addString("array"));
    inline for (.{ "items", "prefixItems", "minItems", "maxItems", "contains", "minContains", "maxContains" }) |key| {
        if (field(v, key)) |value| try array_schema.put(ctx.arena.allocator(), key, value);
    }
    var reference: syntax.ObjectBuilder = .empty;
    try reference.put(ctx.arena.allocator(), "$ref", ref);
    try write(" & ((");
    try schema.writeBase(try tree.addObject(array_schema), depth + 1);
    try write(") | Exclude<");
    try composition.requiredSchema(try tree.addObject(reference), field(v, "required"), depth + 1);
    try write(", unknown[]>)");
}

pub fn writeProjected(v: NodeId, i: u32) anyerror!void {
    _ = try refs.resolve(v);
    const entry = &gen.projections.entries.items[i];
    const external = gen.external_schemas.items;
    if (entry.external == null or entry.external.? >= external.len or external[entry.external.?] != entry.id) {
        entry.external = @intCast(external.len);
        try gen.external_schemas.append(ctx.arena.allocator(), entry.id);
    }
    try write("__externalSchemas[");
    try writer.projectionKey(i);
    try write("]");
}

pub fn writeReference(v: NodeId, ref: NodeId, depth: usize) anyerror!void {
    const projected = gen.projections.index(ref);
    const text = if (projected == null) tree.string(ref) else "";
    if (projected == null and ctx.render_mode == .modules and tree.object(v).count() == 1) {
        const target = try refs.lookupRef(text);
        if (gen.module_locations.get(target)) |index| {
            const location = gen.module_nodes.items[index];
            if (location.owner != null or (gen.module_exports and gen.module_fragment)) {
                _ = try refs.resolve(v);
                try modules.moduleType(location, if (gen.defaults_required) .schemas else .optionalSchemas, text);
                return;
            }
        }
    }
    if (tree.object(v).count() == 1 and try writeDirectSchemaReference(text)) return;
    // `items` and `prefixItems` constrain array branches even when the
    // sibling omits `type`. Preserve all explicitly declared types of the
    // referenced schema, including non-array branches such as null.
    const has_array_keywords = tree.object(v).containsAnyKeyword(&.{ .items, .prefixItems, .minItems, .maxItems }) or arrays.containsLengthBounds(v) != null;
    var inferred_types: ?NodeId = null;
    var generic_array = false;
    if (has_array_keywords and field(v, "type") == null) {
        const target = try refs.resolve(v);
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
        try reference.put(ctx.arena.allocator(), "$ref", ref);
        var copy: syntax.ObjectBuilder = .empty;
        var entries = tree.object(v).iterator();
        while (entries.next()) |entry| {
            if (entry.keyword == .@"$ref" or entry.keyword == .nullable or entry.keyword == .unevaluatedItems) continue;
            try copy.put(ctx.arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
        }
        if (inferred_types) |types| try copy.put(ctx.arena.allocator(), "type", types);
        try write("(");
        try composition.requiredSchema(try tree.addObject(reference), required, depth + 1);
        const siblings = tree.object(v).containsAnyKeyword(&.{ .type, .properties, .@"enum", .@"const", .additionalProperties, .patternProperties, .allOf, .oneOf, .anyOf }) or
            try objects.forbidsEmptyPropertyName(v);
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
    const pointer = if (projected == null) try refs.decodeFragmentAtReference(text) else "";
    const siblings = inferred_types != null or tree.object(v).containsAnyKeyword(&.{ .type, .properties, .@"enum", .@"const", .additionalProperties, .patternProperties, .allOf, .oneOf, .anyOf }) or
        try objects.forbidsEmptyPropertyName(v);
    if (siblings or generic_array) try write("(");
    if (projected) |i| {
        try writeProjected(v, i);
    } else if (byte_string.startsWith(pointer, "#/x-openapi-content-mapper-documents/") or
        (!byte_string.startsWith(pointer, prefix) and !byte_string.startsWith(pointer, "#/$defs/")) or
        (byte_string.startsWith(pointer, prefix) and containsAny(pointer[prefix.len..], "/")) or
        (byte_string.startsWith(pointer, "#/$defs/") and containsAny(pointer["#/$defs/".len..], "/")))
    {
        _ = try refs.resolve(v);
        const existing = gen.external_schema_indices.get(text);
        // Module export probing can roll back the pending list. Stale
        // indices must not suppress a reference introduced by a later probe.
        if (existing == null or existing.? >= gen.external_schemas.items.len or
            !byte_string.bytesEqual(ctx.string(gen.external_schemas.items[existing.?]) orelse "", text))
        {
            try gen.external_schema_indices.put(text, gen.external_schemas.items.len);
            try gen.external_schemas.append(ctx.arena.allocator(), ref);
        }
        try write("__externalSchemas[");
        try writer.quoted(text);
        try write("]");
    } else if (byte_string.startsWith(pointer, "#/$defs/") and !containsAny(pointer["#/$defs/".len..], "/")) {
        _ = try refs.resolve(v);
        try write("$defs[");
        const name = try json_pointer.decodeToken(ctx.arena.allocator(), pointer["#/$defs/".len..]);
        try writer.recordReferenceToken(text, name);
        try writer.referenceName(name);
        try write("]");
    } else {
        _ = try refs.resolve(v);
        try write("components[\"schemas\"][");
        const name = try json_pointer.decodeToken(ctx.arena.allocator(), pointer[prefix.len..]);
        try writer.recordReferenceToken(text, name);
        try writer.referenceName(name);
        try write("]");
    }
    if (siblings) {
        try write(" & (");
        var copy: syntax.ObjectBuilder = .empty;
        var it = tree.object(v).iterator();
        while (it.next()) |entry| {
            if (entry.keyword == .@"$ref" or entry.keyword == .nullable or entry.keyword == .unevaluatedItems) continue;
            try copy.put(ctx.arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
        }
        if (inferred_types) |types| try copy.put(ctx.arena.allocator(), "type", types);
        try referenceSibling(try tree.addObject(copy), depth + 1);
        try write(")");
    }
    if (generic_array) try arrayReferenceConstraint(v, ref, depth + 1);
    if (siblings or generic_array) try write(")");
}
