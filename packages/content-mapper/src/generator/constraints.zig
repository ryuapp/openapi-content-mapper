const std = @import("std");
const byte_string = @import("../equal.zig");
const hashes = @import("../hash.zig");
const syntax = @import("../document.zig");
const one_of = @import("../one_of.zig");
const arrays = @import("arrays.zig");
const composition = @import("composition.zig");
const ctx = @import("context.zig");
const helpers = @import("helpers.zig");
const objects = @import("objects.zig");
const refs = @import("refs.zig");
const scalars = @import("scalars.zig");
const schema = @import("schema.zig");
const unions = @import("unions.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const field = ctx.field;
const gen = &ctx.gen;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

pub fn excludedLiterals(v: NodeId) ![]const NodeId {
    const object = tree.object(v);
    const finite: []const syntax.Keyword = &.{ .@"enum", .@"const", .oneOf, .anyOf };
    if (!object.containsAnyKeyword(&.{ .not, .allOf }) and
        !(field(v, "$ref") != null and object.containsAnyKeyword(finite))) return &.{};
    if (gen.literal_exclusions.get(v)) |cached| return cached;
    const allocator = ctx.arena.allocator();
    const analysis = unions.oneOfAnalysis();
    var pending: std.ArrayList(NodeId) = .empty;
    defer pending.deinit(allocator);
    var visited = hashes.IntMap(NodeId, void).init(allocator);
    var values: std.ArrayList(NodeId) = .empty;
    var has_finite_source = false;
    try pending.append(allocator, v);
    while (pending.pop()) |raw| {
        if (tree.kind(raw) != .object or visited.contains(raw)) continue;
        try visited.put(raw, {});
        const item = refs.patchedSchema(raw);
        if (string(field(item, "$ref"))) |ref| {
            try pending.append(allocator, try refs.lookupRef(ref));
            if (gen.openapi_30) continue;
        }
        has_finite_source = has_finite_source or tree.object(item).containsAnyKeyword(finite);
        if (field(item, "not")) |negated| {
            try analysis.appendLiteralValues(try unions.oneOfTarget(negated), &values);
        }
        if (field(item, "allOf")) |list| {
            if (tree.kind(list) != .array) continue;
            const choices = tree.array(list).items;
            for (0..choices.len) |index| try pending.append(allocator, choices[choices.len - 1 - index]);
        }
    }
    const result = if (has_finite_source) values.items else &.{};
    try gen.literal_exclusions.put(v, result);
    return result;
}

pub fn writeNonNull(v: NodeId, depth: usize) anyerror!void {
    if (depth > 100 or tree.kind(v) != .object) return error.Unsupported;
    const normalized = try gen.unevaluated_properties.normalize(v);
    if (normalized != v) return writeNonNull(normalized, depth);
    const required = try composition.intersectionRequired(v);
    const negated = field(v, "not");
    const prohibited = if (negated) |value| requiredOnly(value) else null;
    const prohibited_groups = if (negated) |value| prohibitedRequirements(value) else null;
    const excluded_alternatives = if (negated) |value| try negatedAlternatives(v, value) else &.{};
    const remaining_types = if (negated != null and !gen.openapi_30) unions.oneOfAnalysis().negatedTypes(negated.?) else null;
    const implicit_object = remaining_types != null and field(v, "type") == null and field(v, "$ref") == null and
        field(v, "enum") == null and field(v, "const") == null and !schema.hasComposition(v) and
        (field(v, "properties") != null or field(v, "additionalProperties") != null or field(v, "patternProperties") != null);
    if (remaining_types == 0) return write("never");
    if (implicit_object and remaining_types.? & one_of.object_mask == 0) return unions.writeOneOfRemainder(.{ .types = remaining_types.? }, depth);
    const difference = if (negated != null and prohibited == null and prohibited_groups == null and remaining_types == null and !schema.isNullable(v)) difference: {
        const analysis = unions.oneOfAnalysis();
        break :difference try analysis.differenceWithObjects(
            analysis.branch(v, false, true),
            analysis.branch(try unions.oneOfTarget(negated.?), false, false),
            unions.negatedPropertyObject,
        );
    } else one_of.Difference.unchanged;
    if (difference == .empty) return write("never");
    for (excluded_alternatives) |item| if (item == .empty) return write("never");
    const composed = schema.hasComposition(v);
    const reference = field(v, "$ref") != null;
    const object_keys = if ((reference and !gen.openapi_30) or composed)
        objects.saturatedObjectKeys(v)
    else
        null;
    const array_bounds: arrays.ArrayBounds = if (composed and !reference)
        arrays.untypedArrayBounds(v)
    else
        .fallback;
    const string_limit = tree.stringLimit(v);
    const string_constraint = string_limit != .unbounded and if (reference)
        !gen.openapi_30
    else
        composed and field(v, "type") == null;
    if (string_constraint) try write("((");
    if (array_bounds != .fallback) try write("((");
    if (remaining_types != null) try write("((");
    if (object_keys != null) {
        gen.uses_only_object_keys = true;
        try write("__OnlyObjectKeys<");
    }
    if (required != null) try helpers.useTypeHelper(.__RequiredOnObjects);
    if (excluded_alternatives.len != 0) {
        try write("((");
        try schema.writeNonNullValue(v, depth);
        try write(")");
        for (excluded_alternatives) |item| {
            try write(" & ");
            try unions.writeOneOfDifference(item, depth);
        }
        try write(")");
    } else if (difference != .unchanged) {
        try write("((");
        try schema.writeNonNullValue(v, depth);
        try write(") & ");
        try unions.writeOneOfDifference(difference, depth);
        try write(")");
    } else {
        if (prohibited != null or prohibited_groups != null) try write("(");
        try schema.writeNonNullValue(v, depth);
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
            try writer.quoted(tree.string(key));
        }
        try write(">");
    }
    if (object_keys) |keys| {
        try write(", ");
        for (keys, 0..) |key, i| {
            if (i > 0) try write(" | ");
            try writer.quoted(string(key) orelse return error.Invalid);
        }
        try write(">");
    }
    if (remaining_types) |mask| {
        if (implicit_object) {
            try write(")");
            if (mask & ~one_of.object_mask != 0) {
                try write(" | ");
                try unions.writeOneOfRemainder(.{ .types = mask & ~one_of.object_mask }, depth);
            }
            try write(")");
        } else {
            try write(") & (");
            try unions.writeOneOfRemainder(.{ .types = mask }, depth);
            try write("))");
        }
    }
    if (string_constraint) {
        if (array_bounds != .fallback) try endArrayConstraint(v, array_bounds, depth);
        try write(") & (");
        try scalars.writeStringConstraint(string_limit);
        try write("))");
    } else if (array_bounds != .fallback) {
        try endArrayConstraint(v, array_bounds, depth);
    }
}

fn endArrayConstraint(v: NodeId, bounds: arrays.ArrayBounds, depth: usize) !void {
    try write(") & ");
    try arrays.writeUntypedArrayBounds(v, bounds, depth);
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
        schema.isNullable(source)) return &.{};
    const typ = field(negated, "type");
    if (tree.object(negated).count() != @as(usize, if (typ == null) 1 else 2) or
        (typ != null and !byte_string.bytesEqual(string(typ) orelse "", "object"))) return &.{};
    const analysis = unions.oneOfAnalysis();
    const branch = analysis.branch(source, false, true);
    if (branch != .object) return &.{};
    var differences: std.ArrayList(one_of.Difference) = .empty;
    var members: usize = 1;
    for (tree.array(alternatives).items) |alternative| {
        const target = analysis.branch(try unions.oneOfTarget(alternative), true, false);
        const difference = try analysis.difference(branch, target);
        switch (difference) {
            .unchanged => continue,
            .empty => return try ctx.arena.allocator().dupe(one_of.Difference, &.{difference}),
            .values => unreachable,
            .fields => |failures| {
                if (failures.len > ctx.max_one_of_intersection_members / members) continue;
                members *= failures.len;
                try differences.append(ctx.arena.allocator(), difference);
            },
        }
    }
    return differences.items;
}

const ConditionalRequirement = struct { condition: NodeId, keys: NodeId };

pub fn conditionalRequirement(v: NodeId) ?ConditionalRequirement {
    if (gen.openapi_30) return null;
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
        if (!ctx.hasRequired(names, entry.key_ptr.*)) return false;
        const value = entry.value_ptr.*;
        if (!unions.oneOfAnalysis().isLiteralSchema(value) and !supportsCondition(value, false, depth + 1)) return false;
    }
    return true;
}

pub fn requiredOnly(node: NodeId) ?NodeId {
    if (tree.kind(node) != .object or tree.object(node).count() != 1) return null;
    return field(node, "required");
}

pub fn writeRequiredChoice(keys: NodeId, positive: bool) !void {
    if (tree.kind(keys) != .array) return error.Invalid;
    const names = tree.array(keys).items;
    if (names.len == 0) return write(if (positive) "unknown" else "never");
    try write(if (positive) "(Record<" else "(");
    for (names, 0..) |key, index| {
        const name = string(key) orelse return error.Invalid;
        if (index > 0) try write(" | ");
        if (!positive) try write("{ ");
        try writer.quoted(name);
        if (!positive) try write("?: never }");
    }
    try write(if (positive) ", unknown> | unknown[] | string | number | boolean | null)" else ")");
}
