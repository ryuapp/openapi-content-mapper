const std = @import("std");
const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const one_of = @import("../one_of.zig");
const NumericBounds = @import("../NumericBounds.zig");
const constraints = @import("constraints.zig");
const ctx = @import("context.zig");
const discriminators = @import("discriminators.zig");
const refs = @import("refs.zig");
const scalars = @import("scalars.zig");
const schema = @import("schema.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const field = ctx.field;
const gen = &ctx.gen;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

pub fn oneOfAnalysis() one_of.Analysis {
    return .{ .tree = tree, .allocator = ctx.arena.allocator(), .openapi_30 = gen.openapi_30 };
}

pub fn oneOfTarget(raw: NodeId) !NodeId {
    if (tree.kind(raw) != .object or tree.object(raw).count() != 1) return refs.patchedSchema(raw);
    const ref = string(field(raw, "$ref")) orelse return refs.patchedSchema(raw);
    return refs.patchedSchema(try refs.lookupRef(ref));
}

pub fn negatedPropertyObject(raw: NodeId) anyerror!?one_of.Shape {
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
    const allocator = ctx.arena.allocator();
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
            if (!ctx.hasRequired(required.items, tree.string(key))) try required.append(allocator, key);
        }
    }
    if (!object_proven) return .other;
    return .{ .object = .{
        .properties = tree.object(try tree.addObject(props)),
        .required = required.items,
        .closed = false,
    } };
}

pub fn writeOneOfRemainder(value: one_of.Remainder, depth: usize) anyerror!void {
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
            try scalars.literalType(item, depth + 1);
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
        try writer.quoted(failure.name);
        try write(if (failure.missing) "?: " else ": ");
        try writeOneOfRemainder(failure.values, depth);
        try write(" }");
    }
}

pub fn writeOneOfDifference(difference: one_of.Difference, depth: usize) !void {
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
            .number => NumericBounds.classify(tree, v, gen.openapi_30, byte_string.bytesEqual(typ, "integer"), ctx.narrowing_limit) != .broad,
            else => false,
        };
        return .{ .kinds = bit, .broad = if (narrow) 0 else bit };
    }

    fn read(v: NodeId) PrimitiveDomain {
        if (tree.kind(v) != .object or gen.projections.blobs.contains(v) or schema.hasComposition(v) or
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
        if (schema.isNullable(v) and (domain.kinds == null or domain.kinds.? != 0)) {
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
    if (domain.broad != 0 or gen.projections.blobs.contains(item) or schema.hasComposition(item) or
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
    try values.ensureTotalCapacity(ctx.arena.allocator(), retained);
    for (items) |value| if (Primitive.ofValue(value) & covered == 0) values.appendAssumeCapacity(value);
    var copy = try ctx.copyObject(item);
    try copy.put(ctx.arena.allocator(), "enum", try tree.addArrayItems(values.items));
    return try tree.addObject(copy);
}

fn nestedAnyOf(v: NodeId) ?[]const NodeId {
    if (tree.kind(v) != .object or tree.object(v).count() != 1 or refs.patchedSchema(v) != v or
        (ctx.render_mode == .modules and gen.module_locations.contains(v))) return null;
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
            try result.append(ctx.arena.allocator(), item);
        }
    }
}

pub fn writeAnyOf(raw: []const NodeId, discriminator: ?NodeId, separator: []const u8, depth: usize) anyerror!void {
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
        if (constraints.requiredOnly(choice)) |keys| try constraints.writeRequiredChoice(keys, true) else try discriminators.discriminatorItem(choice, discriminator, depth);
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
    if (schema.hasComposition(target) or field(target, "not") != null or field(target, "if") != null) return false;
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

pub fn writeOneOf(items: []const NodeId, discriminator: ?NodeId, object: bool, separator: []const u8, depth: usize) anyerror!void {
    const analysis = oneOfAnalysis();
    const allocator = ctx.arena.allocator();
    const Choice = struct { target: NodeId, branch: one_of.Branch };
    const choices: []Choice = if (items.len > 1 and !(gen.legacy_discriminator and discriminator != null))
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
                    if (count > ctx.max_one_of_intersection_members / members) continue;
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
            var nonempty = try ctx.copyObject(choice);
            try nonempty.put(allocator, "minItems", try tree.addInteger(1));
            try schema.emit(try tree.addObject(nonempty), depth);
        } else if (add_minimum) {
            try write("((");
            try discriminators.discriminatorItem(choice, discriminator, depth);
            try write(") & (readonly [unknown, ...unknown[]] | null))");
        } else if (constraints.requiredOnly(choice)) |keys| {
            try constraints.writeRequiredChoice(keys, true);
        } else {
            try discriminators.discriminatorItem(choice, discriminator, depth);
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

pub fn overlappingLegacyNull(items: []const NodeId) !bool {
    var matched = false;
    for (items) |item| {
        const target = try refs.resolve(item);
        if (!schema.isNullable(target) or schema.hasComposition(target) or field(target, "not") != null) continue;
        if (matched) return true;
        matched = true;
    }
    return false;
}
