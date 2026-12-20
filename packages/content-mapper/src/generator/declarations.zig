const std = @import("std");
const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const scanner = @import("scanner");
const arrays = @import("arrays.zig");
const ctx = @import("context.zig");
const discriminators = @import("discriminators.zig");
const helpers = @import("helpers.zig");
const modules = @import("modules.zig");
const objects = @import("objects.zig");
const operations = @import("operations.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const end_member = writer.end_member;
const field = ctx.field;
const gen = &ctx.gen;
const open_type = writer.open_type;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

pub fn generate(input_root: NodeId) !void {
    var empty: syntax.ObjectBuilder = .empty;
    if (gen.module_fragment) try empty.put(ctx.arena.allocator(), "openapi", try tree.addString("3.1.0"));
    const root = if (gen.module_fragment) try tree.addObject(empty) else input_root;
    const version = string(field(root, "openapi")) orelse return error.Invalid;
    gen.openapi_30 = byte_string.startsWith(version, "3.0.");
    gen.legacy_discriminator = discriminators.usesLegacyDiscriminator(version);
    try analyze(input_root);
    if (gen.inline_common_types) try operations.writePaths(root) else try helpers.writeTypeHelpers();
    try writeComponents(root);
    if (!gen.inline_common_types) try operations.writePaths(root);
    try writeWebhooks(root);
    try writeDefs(root);
    if (ctx.render_mode == .modules) try modules.generateModuleExports();
    try writeDeferred();
    try helpers.writeObjectHelpers();
    if (gen.inline_common_types) try helpers.writeTypeHelpers();
    if (ctx.render_mode == .modules) try modules.generateModuleImports();
}

fn analyze(input_root: NodeId) !void {
    const keywords = std.mem.sliceAsBytes(tree.members.items(.keyword));
    const members = tree.members.items(.value);
    var negative_index = scanner.findAny(keywords, 0, &.{@backingInt(syntax.Keyword.not)});
    while (negative_index < keywords.len) : (negative_index = scanner.findAny(keywords, negative_index + 1, &.{@backingInt(syntax.Keyword.not)})) {
        const nested = members[negative_index];
        if (tree.kind(nested) == .object and tree.object(nested).containsAnyKeyword(&.{ .@"enum", .@"const", .@"$ref" })) {
            gen.has_literal_exclusions = true;
            break;
        }
    }
    try discriminators.analyzeDiscriminators(input_root, keywords);
}

fn writeComponents(root: NodeId) anyerror!void {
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
            try writer.docComment(e.value_ptr.*);
            try writer.propertyName(e.key_ptr.*);
            try write(": ");
            try schema.emit(e.value_ptr.*, 0);
            try write(end_member);
        }
        try writer.endType(end_member);
    }
    for ([_][]const u8{ "responses", "parameters", "requestBodies", "headers", "pathItems", "mediaTypes" }) |category| {
        if (byte_string.bytesEqual(category, "mediaTypes") and ctx.fieldDynamic(components, category) == null) continue;
        const entries = ctx.fieldDynamic(components, category) orelse .empty_object;
        if (tree.kind(entries) != .object) return error.Invalid;
        try write(category);
        if (tree.object(entries).count() == 0) {
            try write(": never" ++ end_member);
            continue;
        }
        try write(": " ++ open_type);
        var entry_iterator = tree.object(entries).iterator();
        while (entry_iterator.next()) |entry| {
            try writer.docComment(entry.value_ptr.*);
            try writer.memberName(entry.key_ptr.*, false);
            try write(": ");
            if (byte_string.bytesEqual(category, "responses")) {
                try operations.responseType(entry.value_ptr.*);
            } else if (byte_string.bytesEqual(category, "requestBodies")) {
                try operations.bodyType(entry.value_ptr.*);
            } else if (byte_string.bytesEqual(category, "pathItems")) {
                try operations.pathItemType(entry.value_ptr.*, .{ .category = .pathItems, .name = entry.key_ptr.* });
            } else if (byte_string.bytesEqual(category, "mediaTypes")) {
                try operations.mediaTypeType(entry.value_ptr.*);
            } else {
                try operations.parameterType(entry.value_ptr.*, byte_string.bytesEqual(category, "headers"));
            }
            try write(end_member);
        }
        try writer.endType(end_member);
    }
    try writer.endType("\n");
}

fn writeWebhooks(root: NodeId) anyerror!void {
    const webhooks = field(root, "webhooks") orelse .empty_object;
    if (tree.kind(webhooks) != .object) return error.Invalid;
    if (tree.object(webhooks).count() == 0) {
        try write("export type webhooks = Record<string, never>;\n");
    } else {
        try write("export interface webhooks " ++ open_type);
        var webhook_iterator = tree.object(webhooks).iterator();
        while (webhook_iterator.next()) |entry| {
            try writer.docComment(entry.value_ptr.*);
            try writer.memberName(entry.key_ptr.*, false);
            try write(": ");
            try operations.pathItemType(entry.value_ptr.*, .{ .category = .webhooks, .name = entry.key_ptr.* });
            try write(end_member);
        }
        try writer.endType("\n");
    }
}

fn writeDefs(root: NodeId) anyerror!void {
    const defs = field(root, "$defs") orelse .empty_object;
    if (tree.kind(defs) != .object) return error.Invalid;
    if (tree.object(defs).count() != 0) {
        try write("interface $defs " ++ open_type);
        var def_iterator = tree.object(defs).iterator();
        while (def_iterator.next()) |entry| {
            try writer.docComment(entry.value_ptr.*);
            try writer.propertyName(entry.key_ptr.*);
            try write(": ");
            try schema.emit(entry.value_ptr.*, 0);
            try write(end_member);
        }
        try writer.endType("\n");
    }
}

fn writeDeferred() anyerror!void {
    var index: usize = 0;
    var container_index: usize = 0;
    // A deferred container may introduce a new external reference, whose
    // schema can introduce another container. Drain both queues to a fixpoint.
    while (true) {
        if (!gen.inline_common_types or index < gen.external_schemas.items.len) {
            try write("interface __externalSchemas " ++ open_type);
            while (index < gen.external_schemas.items.len) : (index += 1) {
                const id = gen.external_schemas.items[index];
                const previous = gen.defaults_required;
                defer gen.defaults_required = previous;
                const target = if (gen.projections.index(id)) |i| blk: {
                    try writer.projectionKey(i);
                    gen.defaults_required = gen.projections.entries.items[i].defaults;
                    break :blk try gen.projections.resolve(i);
                } else blk: {
                    const ref = tree.string(id);
                    try writer.quoted(ref);
                    break :blk try refs.lookupRef(ref);
                };
                try write(": ");
                try schema.emit(target, 0);
                try write(end_member);
            }
            try writer.endType("\n");
        }
        while (container_index < gen.deferred_containers.items.len) : (container_index += 1) {
            const container = gen.deferred_containers.items[container_index];
            try write(switch (container.kind) {
                .array, .dictionary => "interface ",
                .tuple, .bounded_array, .array_item => "type ",
            });
            try write(container.name);
            switch (container.kind) {
                .dictionary => try objects.writeDeferredDictionary(container.schema),
                else => try arrays.writeDeferredArray(container),
            }
        }
        if (index == gen.external_schemas.items.len) break;
    }
}
