const std = @import("std");
const byte_string = @import("../equal.zig");
const hashes = @import("../hash.zig");
const syntax = @import("../document.zig");
const scanner = @import("scanner");
const lastIndexOf = @import("../search.zig").lastIndexOf;
const json_pointer = @import("../json_pointer.zig");
const Generation = @import("../Generation.zig");
const ctx = @import("context.zig");
const helpers = @import("helpers.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;
const DiscriminatorMappings = Generation.DiscriminatorMappings;

const close_group = writer.close_group;
const field = ctx.field;
const gen = &ctx.gen;
const next_variant = writer.next_variant;
const open_group = writer.open_group;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

pub fn analyzeDiscriminators(input_root: NodeId, keywords: []const u8) !void {
    if (scanner.findAny(keywords, 0, &.{@backingInt(syntax.Keyword.discriminator)}) < keywords.len) {
        var inheritance = try std.bit_set.Dynamic.initEmpty(ctx.arena.allocator(), tree.nodes.items.len + 5);
        defer inheritance.deinit(ctx.arena.allocator());
        if (try scanDiscriminators(true, input_root, false, 0, &inheritance) and gen.legacy_discriminator) {
            var schema_path: [discriminator_depth_limit + 1]json_pointer.Segment = undefined;
            try scanInheritedDiscriminators(input_root, .other, &schema_path, 0, inheritance);
        }
    } else {
        _ = try scanDiscriminators(false, input_root, false, 0, {});
    }
}

fn sameReferenceTarget(left_ref: []const u8, right_ref: []const u8) bool {
    if (right_ref.len == 0 or right_ref[0] != '#') return false;
    const left = refs.lookupRefInner(left_ref) catch return false;
    const right = refs.lookupRefInner(right_ref) catch return false;
    if (tree.kind(left) != .object or tree.kind(right) != .object or tree.object(left).count() == 0 or tree.object(right).count() == 0) return false;
    // Aliases retain the same node ID. Preserve the existing treatment of
    // empty maps, which do not identify named schemas.
    return left == right;
}

fn discriminatorTarget(target: []const u8) anyerror!NodeId {
    if (target.len > 0 and target[0] == '#') return refs.resolveReference(target);
    const schemas = field(field(gen.document, "components") orelse return error.Invalid, "schemas") orelse return error.Invalid;
    return refs.resolve(ctx.fieldDynamic(schemas, target) orelse return error.Invalid);
}

fn sameSchema(left: NodeId, right: NodeId) bool {
    return tree.kind(left) == .object and tree.kind(right) == .object and tree.object(left).count() > 0 and tree.object(right).count() > 0 and left == right;
}

// Inherited models share their parent's mapping. Resolve it once instead of
// rescanning every destination for each derived model, preserving label order.
fn discriminatorMappingValues(mapping: NodeId, target: NodeId) ![]const []const u8 {
    if (tree.kind(mapping) != .object) return error.Invalid;
    if (!gen.discriminator_mapping_values.contains(mapping)) {
        var grouped: DiscriminatorMappings = .init(ctx.arena.allocator());
        var entries = tree.object(mapping).iterator();
        while (entries.next()) |entry| {
            const destination = string(entry.value_ptr.*) orelse return error.Invalid;
            const resolved = try discriminatorTarget(destination);
            if (tree.kind(resolved) != .object or tree.object(resolved).count() == 0) continue;
            const group = try grouped.getOrPut(resolved);
            if (!group.found_existing) group.value_ptr.* = .empty;
            try group.value_ptr.append(ctx.arena.allocator(), entry.key_ptr.*);
        }
        try gen.discriminator_mapping_values.put(mapping, grouped);
    }
    const values = gen.discriminator_mapping_values.get(mapping).?.get(target) orelse return &.{};
    return values.items;
}

fn declaredDiscriminatorTag(target: NodeId, property: []const u8) ?NodeId {
    const properties = field(target, "properties") orelse return null;
    const tag = ctx.fieldDynamic(properties, property) orelse return null;
    return if (field(tag, "const") != null or field(tag, "enum") != null) tag else null;
}

fn registerDiscriminatorTarget(ref: []const u8, disc: NodeId) anyerror!void {
    const property = string(field(disc, "propertyName")) orelse return error.Invalid;
    const target = try discriminatorTarget(ref);
    if (!gen.legacy_discriminator) return;
    if (tree.kind(target) != .object or tree.object(target).count() == 0) return;
    const declared_tag = declaredDiscriminatorTag(target, property);
    if (declared_tag != null and ctx.isRequired(target, property)) return;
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
    const previous_target = gen.discriminator_targets.get(identity);
    var applied = if (previous_target) |previous| previous.properties else hashes.StringMap(void).init(ctx.arena.allocator());
    if (applied.contains(property)) return;
    var patched = try ctx.copyObject(if (previous_target) |previous| previous.schema else target);
    var properties = try ctx.copyObject(field(try tree.addObject(patched), "properties") orelse .empty_object);
    if (declared_tag == null) {
        try properties.put(ctx.arena.allocator(), property, try inferredDiscriminatorTag(ref, disc, target, properties.get(property)));
        try patched.put(ctx.arena.allocator(), "properties", try tree.addObject(properties));
    }
    var required: std.ArrayList(NodeId) = .empty;
    if (patched.get("required")) |existing| {
        if (tree.kind(existing) != .array) return error.Invalid;
        try required.appendSlice(ctx.arena.allocator(), tree.array(existing).items);
    }
    if (!ctx.isRequired(try tree.addObject(patched), property)) try required.append(ctx.arena.allocator(), try tree.addString(property));
    try patched.put(ctx.arena.allocator(), "required", try tree.addArrayItems(required.items));
    try applied.put(property, {});
    try gen.discriminator_targets.put(identity, .{ .schema = try tree.addObject(patched), .properties = applied });
    try refs.walk.markPatched(identity);
}

fn inferredDiscriminatorTag(ref: []const u8, disc: NodeId, target: NodeId, existing: ?NodeId) !NodeId {
    var values: std.ArrayList(NodeId) = .empty;
    if (field(disc, "mapping")) |mapping| {
        for (try discriminatorMappingValues(mapping, target)) |key| try values.append(ctx.arena.allocator(), try tree.addString(key));
    }
    if (values.items.len == 0) {
        const pointer = if (ref.len > 0 and ref[0] == '#') try refs.decodeFragmentAtReference(ref) else ref;
        const name = if (lastIndexOf(pointer, '/')) |slash| try json_pointer.decodeToken(ctx.arena.allocator(), pointer[slash + 1 ..]) else pointer;
        try values.append(ctx.arena.allocator(), try tree.addString(name));
    }
    var tag: syntax.ObjectBuilder = .empty;
    if (existing) |previous| {
        if (tree.kind(previous) == .object) {
            var entries = tree.object(previous).iterator();
            while (entries.next()) |entry| {
                if (byte_string.bytesEqual(entry.key_ptr.*, "description") or byte_string.bytesEqual(entry.key_ptr.*, "readOnly")) try tag.put(ctx.arena.allocator(), entry.key_ptr.*, entry.value_ptr.*);
            }
        }
    }
    try tag.put(ctx.arena.allocator(), "type", try tree.addString("string"));
    try tag.put(ctx.arena.allocator(), "enum", try tree.addArrayItems(values.items));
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
                (refs.dataKeyword(keyword) or (keyword == .other and byte_string.startsWith(keys[index], "x-")))) continue;
            if (try scanDiscriminators(collect, child, !is_map and (refs.anchorMapKey(keyword) or bundle_documents), depth + 1, inheritance)) has_all_of = true;
        }
    }
    if (collect and has_all_of) inheritance.set(@backingInt(value));
    return has_all_of;
}

pub fn inheritedDiscriminator(value: NodeId) anyerror!?NodeId {
    if (tree.kind(value) != .object or tree.object(value).count() == 0) return null;
    const identity = value;
    if (gen.inherited_discriminators.get(identity)) |cached| return cached;
    const Frame = struct { schema: NodeId, next: usize = 0, found: ?NodeId = null };
    var pending: std.ArrayList(Frame) = .empty;
    try pending.append(ctx.arena.allocator(), .{ .schema = value });
    // Explicit frames permit long reference chains without native recursion.
    // A cached placeholder stops composition cycles while searching parents.
    try gen.inherited_discriminators.put(identity, null);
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
                    const target = if (field(parent, "discriminator") != null) parent else try refs.resolve(parent);
                    if (tree.kind(target) != .object or tree.object(target).count() == 0) continue;
                    const target_identity = target;
                    if (gen.inherited_discriminators.get(target_identity)) |cached| {
                        if (cached) |disc| current.found = disc;
                        continue;
                    }
                    try gen.inherited_discriminators.put(target_identity, null);
                    try pending.append(ctx.arena.allocator(), .{ .schema = target });
                    continue;
                }
            }
        }
        const found = current.found;
        try gen.inherited_discriminators.put(current.schema, found);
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
    const is_map = refs.anchorMapKey(context) or context == .componentResponses or context == .@"x-openapi-content-mapper-documents";
    if (tree.kind(value) == .array) {
        for (tree.array(value).items, 0..) |item, i| {
            if (skipScalarChild(item, depth)) continue;
            path[depth] = .{ .index = i };
            try scanInheritedDiscriminators(item, .other, path, depth + 1, inheritance);
        }
    } else if (tree.kind(value) == .object) {
        if (!is_map and field(value, "allOf") != null and field(value, "discriminator") == null) {
            if (try inheritedDiscriminator(value)) |disc| try registerDiscriminatorTarget(try json_pointer.encodeFragment(ctx.arena.allocator(), path[0..depth]), disc);
        }
        var entries = tree.object(value).iterator();
        while (entries.next()) |entry| {
            const key = entry.key_ptr.*;
            const bundle_documents = entry.keyword == .@"x-openapi-content-mapper-documents";
            if ((context == .paths or context == .responses) and byte_string.startsWith(key, "x-")) continue;
            if (!is_map and !bundle_documents and (byte_string.startsWith(key, "x-") or refs.dataKeyword(entry.keyword))) continue;
            const child_context: syntax.Keyword = if (is_map) .other else if (context == .components and entry.keyword == .responses) .componentResponses else entry.keyword;
            if (skipScalarChild(entry.value_ptr.*, depth)) continue;
            path[depth] = .{ .key = key };
            try scanInheritedDiscriminators(entry.value_ptr.*, child_context, path, depth + 1, inheritance);
        }
    }
}

pub fn discriminatorItem(item: NodeId, discriminator: ?NodeId, depth: usize) anyerror!void {
    const disc = discriminator orelse return schema.emit(item, depth);
    if (tree.kind(disc) != .object) return error.Invalid;
    const property = string(field(disc, "propertyName")) orelse return error.Invalid;
    if (!gen.legacy_discriminator) return schema.emit(item, depth);
    const ref = refs.reference(item) orelse return schema.emit(item, depth);
    const original_ref = if (gen.projections.index(ref)) |i|
        string(field(gen.projections.entries.items[i].source, "$ref")) orelse return schema.emit(item, depth)
    else
        tree.string(ref);
    const target_schema = try refs.resolve(item);
    if (declaredDiscriminatorTag(target_schema, property) != null) {
        if (ctx.isRequired(refs.patchedSchema(target_schema), property)) return schema.emit(item, depth);
        try helpers.useTypeHelper(.__RequiredOnObjects);
        try schema.emit(item, depth);
        try write(", ");
        try writer.quoted(property);
        try write(">");
        return;
    }
    const pointer = try refs.decodeFragmentAtReference(original_ref);
    if (pointer.len <= 1) return schema.emit(item, depth);
    const fallback = if (lastIndexOf(pointer, '/')) |last_slash|
        try json_pointer.decodeToken(ctx.arena.allocator(), pointer[last_slash + 1 ..])
    else
        pointer[1..];
    // Requiring a schema-name literal would exclude valid unmapped fallback values.
    if (string(field(disc, "defaultMapping"))) |target| {
        const equivalent_pointer = target.len > 0 and target[0] == '#' and byte_string.bytesEqual(try refs.decodeFragmentAtReference(target), pointer);
        if (equivalent_pointer or byte_string.bytesEqual(target, fallback) or sameReferenceTarget(original_ref, target)) return schema.emit(item, depth);
    }
    var values: std.ArrayList([]const u8) = .empty;
    if (field(disc, "mapping")) |mapping| {
        if (tree.kind(mapping) != .object) return error.Invalid;
        var entries = tree.object(mapping).iterator();
        while (entries.next()) |entry| {
            const target = string(entry.value_ptr.*) orelse return error.Invalid;
            const equivalent_pointer = target.len > 0 and target[0] == '#' and byte_string.bytesEqual(try refs.decodeFragmentAtReference(target), pointer);
            if (equivalent_pointer or byte_string.bytesEqual(target, fallback) or sameReferenceTarget(original_ref, target)) try values.append(ctx.arena.allocator(), entry.key_ptr.*);
        }
    }
    if (values.items.len == 0) try values.append(ctx.arena.allocator(), fallback);
    const multiline = values.items.len >= writer.multiline_composition_count;
    try write(if (multiline) open_group else "(");
    const separator = if (multiline) next_variant else " | ";
    for (values.items, 0..) |value, i| {
        if (i > 0) try write(separator);
        try helpers.useTypeHelper(.__Discriminated);
        try schema.emit(item, depth);
        try write(", ");
        try writer.quoted(property);
        try write(", ");
        try writer.quoted(value);
        try write(">");
    }
    try write(if (multiline) close_group else ")");
}

pub fn usesLegacyDiscriminator(version: []const u8) bool {
    const base = version[0 .. std.mem.findAny(u8, version, "-+") orelse version.len];
    if (byte_string.bytesEqual(base, "3.1.0")) return true;
    if (!byte_string.startsWith(base, "3.0.")) return false;
    const patch = std.fmt.parseInt(u32, base[4..], 10) catch return false;
    return patch < 4;
}
