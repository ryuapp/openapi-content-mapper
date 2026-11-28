const std = @import("std");
const byte_string = @import("equal.zig");
const syntax = @import("document.zig");
const NodeId = syntax.NodeId;

const null_type: u8 = 1 << 0;
const false_type: u8 = 1 << 1;
const true_type: u8 = 1 << 2;
const empty_string_type: u8 = 1 << 3;
const nonempty_string_type: u8 = 1 << 4;
const number_type: u8 = 1 << 5;
const array_type: u8 = 1 << 6;
const object_type: u8 = 1 << 7;
const string_type = empty_string_type | nonempty_string_type;
const all_types: u8 = std.math.maxInt(u8);

pub const object_mask = object_type;

pub const type_names = [_]struct { mask: u8, name: []const u8 }{
    .{ .mask = null_type, .name = "null" },
    .{ .mask = false_type | true_type, .name = "boolean" },
    .{ .mask = false_type, .name = "false" },
    .{ .mask = true_type, .name = "true" },
    .{ .mask = string_type, .name = "string" },
    .{ .mask = empty_string_type, .name = "\"\"" },
    .{ .mask = nonempty_string_type, .name = "string" },
    .{ .mask = number_type, .name = "number" },
    .{ .mask = array_type | object_type, .name = "object" },
    .{ .mask = array_type, .name = "unknown[]" },
    .{ .mask = object_type, .name = "Record<string, unknown>" },
};

const Values = union(enum) {
    types: u8,
    literal: NodeId,
    literals: []const NodeId,

    fn items(self: *const Values) []const NodeId {
        return switch (self.*) {
            .types => unreachable,
            .literal => |*literal| @as(*const [1]NodeId, @ptrCast(literal)),
            .literals => |literals| literals,
        };
    }
};

pub const Remainder = union(enum) {
    whole,
    empty,
    types: u8,
    nullable_empty_object,
    literals: []const NodeId,
    fields: []const Failure,
};

pub const Failure = struct { name: []const u8, missing: bool, values: Remainder };
pub const Difference = union(enum) {
    unchanged,
    empty,
    values: Remainder,
    fields: []const Failure,
};

pub const Shape = struct {
    properties: syntax.ObjectView,
    required: []const NodeId,
    closed: bool,
};

pub const ObjectResolver = *const fn (NodeId) anyerror!?Shape;

pub const Branch = union(enum) {
    other,
    scalar: Values,
    object: Shape,
};

pub const Analysis = struct {
    tree: *const syntax.Document,
    allocator: std.mem.Allocator,
    openapi_30: bool = false,

    fn field(self: Analysis, v: NodeId, comptime name: []const u8) ?NodeId {
        return self.tree.fieldKnown(v, name);
    }

    fn declaredType(self: Analysis, v: NodeId) []const u8 {
        const typ = self.field(v, "type") orelse return "";
        return if (self.tree.kind(typ) == .string) self.tree.string(typ) else "";
    }

    fn annotation(key: syntax.Keyword, name: []const u8) bool {
        return switch (key) {
            .default, .deprecated, .description, .example, .examples, .readOnly, .summary, .writeOnly => true,
            .other => byte_string.bytesEqual(name, "title") or byte_string.startsWith(name, "x-"),
            else => false,
        };
    }

    fn shape(self: Analysis, v: NodeId, assume_object: bool, allow_not: bool) ?Shape {
        if (self.tree.kind(v) != .object) return null;
        if (!byte_string.bytesEqual(self.declaredType(v), "object") and !(assume_object and self.field(v, "type") == null)) return null;
        var entries = self.tree.object(v).iterator();
        while (entries.next()) |entry| {
            const name = entry.key_ptr.*;
            switch (entry.keyword) {
                .type, .properties, .required, .additionalProperties => {},
                .not => if (!allow_not) return null,
                else => if (!(allow_not and byte_string.bytesEqual(name, "minProperties")) and !annotation(entry.keyword, name)) return null,
            }
        }
        const properties = self.field(v, "properties") orelse .empty_object;
        const required = self.field(v, "required") orelse .empty_array;
        const additional = self.field(v, "additionalProperties") orelse .true_value;
        if (self.tree.kind(properties) != .object or self.tree.kind(required) != .array or self.tree.kind(additional) != .bool) return null;
        const keys = self.tree.array(required).items;
        for (keys) |key| if (self.tree.kind(key) != .string) return null;
        return .{ .properties = self.tree.object(properties), .required = keys, .closed = additional == .false_value };
    }

    pub fn openShape(self: Analysis, value: NodeId, assume_object: bool) ?Shape {
        const object = self.shape(value, assume_object, false) orelse return null;
        return if (object.closed) null else object;
    }

    pub fn plainAllOf(self: Analysis, schema: NodeId) ?[]const NodeId {
        const alternatives = self.field(schema, "allOf") orelse return null;
        if (self.tree.kind(alternatives) != .array or alternatives == .empty_array) return null;
        var entries = self.tree.object(schema).iterator();
        while (entries.next()) |entry| switch (entry.keyword) {
            .allOf => {},
            .type => if (!byte_string.bytesEqual(self.declaredType(schema), "object")) return null,
            else => if (!annotation(entry.keyword, entry.key_ptr.*)) return null,
        };
        return self.tree.array(alternatives).items;
    }

    fn isRequired(self: Analysis, object: Shape, name: []const u8) bool {
        for (object.required) |key| if (byte_string.bytesEqual(self.tree.string(key), name)) return true;
        return false;
    }

    fn simpleTypes(name: []const u8) ?u8 {
        if (byte_string.bytesEqual(name, "null")) return null_type;
        if (byte_string.bytesEqual(name, "boolean")) return true_type | false_type;
        if (byte_string.bytesEqual(name, "string")) return string_type;
        if (byte_string.bytesEqual(name, "number")) return number_type;
        if (byte_string.bytesEqual(name, "array")) return array_type;
        return null;
    }

    fn literalKind(self: Analysis, value: NodeId) u8 {
        return switch (self.tree.kind(value)) {
            .null => null_type,
            .bool => if (self.tree.boolean(value)) true_type else false_type,
            .string => if (self.tree.string(value).len == 0) empty_string_type else nonempty_string_type,
            .integer, .float, .number_string => number_type,
            else => 0,
        };
    }

    fn scalar(self: Analysis, v: NodeId, allow_integer_literals: bool) ?Values {
        if (v == .true_value) return .{ .types = all_types };
        if (v == .false_value) return .{ .types = 0 };
        if (self.tree.kind(v) != .object) return null;
        const limit = self.tree.stringLimit(v);
        const typ = self.declaredType(v);
        var entries = self.tree.object(v).iterator();
        while (entries.next()) |entry| switch (entry.keyword) {
            .type, .@"const", .@"enum" => {},
            .nullable => if (!self.openapi_30 or self.tree.kind(entry.value_ptr.*) != .bool) return null,
            .format => {
                const value = entry.value_ptr.*;
                if (!byte_string.bytesEqual(typ, "number") or self.tree.kind(value) != .string) return null;
                const format = self.tree.string(value);
                if (!byte_string.bytesEqual(format, "double") and !byte_string.bytesEqual(format, "float")) return null;
            },
            .additionalProperties => if (!byte_string.bytesEqual(typ, "string")) return null,
            else => {
                const name = entry.key_ptr.*;
                if (annotation(entry.keyword, name)) continue;
                if (limit == .unbounded or !(byte_string.bytesEqual(name, "minLength") or byte_string.bytesEqual(name, "maxLength"))) return null;
            },
        };
        const integer = allow_integer_literals and byte_string.bytesEqual(typ, "integer");
        const declared = if (integer)
            number_type
        else if (typ.len != 0)
            simpleTypes(typ) orelse return null
        else if (self.field(v, "type") == null)
            all_types
        else
            return null;
        const nullable = self.openapi_30 and typ.len != 0 and self.field(v, "nullable") == .true_value;
        const types = (switch (limit) {
            .unbounded => declared,
            .empty => declared & ~nonempty_string_type,
            .impossible => declared & ~string_type,
        }) | (if (nullable) null_type else 0);
        if (self.field(v, "const")) |value| {
            if (self.field(v, "enum") != null or !self.acceptsLiteral(value, types, integer)) return null;
            return .{ .literal = value };
        }
        if (self.field(v, "enum")) |list| {
            if (self.tree.kind(list) != .array) return null;
            const items = self.tree.array(list).items;
            for (items) |item| if (!self.acceptsLiteral(item, types, integer)) return null;
            return .{ .literals = items };
        }
        return if (integer) null else .{ .types = types };
    }

    fn acceptsLiteral(self: Analysis, value: NodeId, types: u8, integer: bool) bool {
        if (self.literalKind(value) & types == 0) return false;
        if (!integer or self.tree.kind(value) == .integer) return true;
        const number = self.numericValue(value) orelse return false;
        return std.math.isFinite(number) and number == @trunc(number);
    }

    pub fn appendLiteralValues(self: Analysis, schema: NodeId, destination: *std.ArrayList(NodeId)) !void {
        const values = self.scalar(schema, true) orelse return;
        if (values != .types) try destination.appendSlice(self.allocator, values.items());
    }

    pub fn enumValues(self: Analysis, schema: NodeId) ?[]const NodeId {
        const values = self.scalar(schema, false) orelse return null;
        return if (values == .literals) values.literals else null;
    }

    pub fn finiteValues(self: Analysis, schema: NodeId, single: *[1]NodeId) ?[]const NodeId {
        return switch (self.scalar(schema, true) orelse return null) {
            .types => null,
            .literal => |value| values: {
                single[0] = value;
                break :values single;
            },
            .literals => |values| values,
        };
    }

    pub fn plainOneOf(self: Analysis, schema: NodeId) ?[]const NodeId {
        const alternatives = self.field(schema, "oneOf") orelse return null;
        if (self.tree.kind(alternatives) != .array) return null;
        var entries = self.tree.object(schema).iterator();
        while (entries.next()) |entry| switch (entry.keyword) {
            .type, .oneOf, .format => {},
            else => if (!annotation(entry.keyword, entry.key_ptr.*)) return null,
        };
        return self.tree.array(alternatives).items;
    }

    pub fn allowsLiteralType(self: Analysis, schema: NodeId, value: NodeId) bool {
        if (self.field(schema, "type") == null) return true;
        const name = self.declaredType(schema);
        if (byte_string.bytesEqual(name, "integer")) return self.acceptsLiteral(value, number_type, true);
        return self.literalKind(value) & (typeMask(name) orelse return false) != 0;
    }

    pub fn sameLiteral(self: Analysis, value: NodeId, other: NodeId) bool {
        return self.matches(value, &.{ .literal = other });
    }

    pub fn scalarTypesCover(self: Analysis, source: NodeId, target: NodeId) bool {
        const items = self.scalar(source, false) orelse return false;
        const rule = self.scalar(target, false) orelse return false;
        if (rule != .types) return false;
        if (items == .types) return items.types & ~rule.types == 0;
        for (items.items()) |item| if (!self.matches(item, &rule)) return false;
        return true;
    }

    pub fn matchesLiteral(self: Analysis, rule: Branch, item: NodeId) ?bool {
        if (rule != .scalar) return null;
        const values = rule.scalar;
        if (values == .types) {
            const mask = switch (self.tree.kind(item)) {
                .array => array_type,
                .object => object_type,
                else => self.literalKind(item),
            };
            return mask & values.types != 0;
        }
        if (self.literalKind(item) != number_type) return self.matches(item, &values);
        for (values.items()) |candidate| {
            if (self.literalKind(candidate) != number_type) continue;
            if (self.equal(item, candidate, 1)) return true;
            if (self.tree.kind(item) != .integer or self.tree.kind(candidate) != .integer) return null;
        }
        return false;
    }

    pub fn isLiteralSchema(self: Analysis, schema: NodeId) bool {
        const values = self.scalar(schema, true) orelse return false;
        return values != .types;
    }

    pub fn negatedTypes(self: Analysis, schema: NodeId) ?u8 {
        if (self.tree.kind(schema) != .object or self.tree.object(schema).count() != 1) return null;
        const types = self.field(schema, "type") orelse return null;
        if (self.tree.kind(types) == .string) return ~(typeMask(self.tree.string(types)) orelse return null);
        if (self.tree.kind(types) != .array or types == .empty_array) return null;
        var mask: u8 = 0;
        for (self.tree.array(types).items) |value| {
            if (self.tree.kind(value) != .string) return null;
            mask |= typeMask(self.tree.string(value)) orelse return null;
        }
        return ~mask;
    }

    fn typeMask(name: []const u8) ?u8 {
        return if (byte_string.bytesEqual(name, "object")) object_type else simpleTypes(name);
    }

    pub fn equal(self: Analysis, a: NodeId, b: NodeId, depth: usize) bool {
        if (a == b) return true;
        const kind = self.tree.kind(a);
        if (kind != self.tree.kind(b) or depth == 0) return false;
        switch (kind) {
            .null => return true,
            .bool => return self.tree.boolean(a) == self.tree.boolean(b),
            .string => return byte_string.bytesEqual(self.tree.string(a), self.tree.string(b)),
            .integer => return self.tree.integer(a) == self.tree.integer(b),
            .float => return self.tree.float(a) == self.tree.float(b),
            .number_string => return byte_string.bytesEqual(self.tree.number(a), self.tree.number(b)),
            .array => {
                const left = self.tree.array(a).items;
                const right = self.tree.array(b).items;
                if (left.len != right.len) return false;
                for (left, right) |x, y| if (!self.equal(x, y, depth - 1)) return false;
            },
            .object => {
                const right = self.tree.object(b);
                var left = self.tree.object(a).iterator();
                if (self.tree.object(a).count() != right.count()) return false;
                while (left.next()) |entry| {
                    switch (entry.keyword) {
                        .@"$ref", .@"$dynamicRef", .@"$id", .@"$self" => return false,
                        else => {},
                    }
                    const other = right.getTagged(entry.key_ptr.*, entry.keyword) orelse return false;
                    if (!self.equal(entry.value_ptr.*, other, depth - 1)) return false;
                }
            },
        }
        return true;
    }

    fn numericValue(self: Analysis, item: NodeId) ?f64 {
        return switch (self.tree.kind(item)) {
            .integer => @floatFromInt(self.tree.integer(item)),
            .float => self.tree.float(item),
            .number_string => std.fmt.parseFloat(f64, self.tree.number(item)) catch null,
            else => null,
        };
    }

    fn matches(self: Analysis, item: NodeId, target: *const Values) bool {
        if (target.* == .types) return self.literalKind(item) & target.types != 0;
        for (target.items()) |other| {
            if (self.equal(item, other, 1)) return true;
            if (self.tree.kind(item) == .integer and self.tree.kind(other) == .integer) continue;
            const a = self.numericValue(item) orelse continue;
            const b = self.numericValue(other) orelse continue;
            if (a == b) return true;
        }
        return false;
    }

    fn subtract(self: Analysis, source: Values, target: Values) !Remainder {
        if (source == .types) {
            var excluded: u8 = 0;
            if (target == .types) {
                excluded = target.types;
            } else {
                for (target.items()) |item| excluded |= self.literalKind(item) & (null_type | false_type | true_type | empty_string_type);
            }
            if (source.types & string_type == string_type and excluded & string_type == empty_string_type) excluded &= ~empty_string_type;
            const remaining = source.types & ~excluded;
            if (remaining == source.types) return .whole;
            return if (remaining == 0) .empty else .{ .types = remaining };
        }
        const items = source.items();
        var count: usize = 0;
        for (items) |item| count += @intFromBool(!self.matches(item, &target));
        if (count == items.len) return .whole;
        if (count == 0) return .empty;
        const remaining = try self.allocator.alloc(NodeId, count);
        var index: usize = 0;
        for (items) |item| if (!self.matches(item, &target)) {
            remaining[index] = item;
            index += 1;
        };
        return .{ .literals = remaining };
    }

    fn subtractField(self: Analysis, source: Shape, target: Shape, name: []const u8, property: ?NodeId, rule: NodeId, resolve_object: ?ObjectResolver) !?Failure {
        const required = self.isRequired(target, name);
        if (property == null and source.closed) {
            return if (required) .{ .name = name, .missing = true, .values = .whole } else null;
        }
        const missing = required and !self.isRequired(source, name);
        const values: Remainder = if (property != null and self.equal(property.?, rule, 16)) .empty else values: {
            if (self.openapi_30) if (property) |value| {
                if (self.subtractNullable(value, rule)) |remaining| break :values remaining;
            };
            if (self.scalar(rule, false)) |target_values| {
                const source_values = if (property) |value| self.scalar(value, false) orelse Values{ .types = all_types } else Values{ .types = all_types };
                break :values try self.subtract(source_values, target_values);
            }
            const resolve = resolve_object orelse break :values .whole;
            const child = property orelse break :values .whole;
            const target_object = self.shape(rule, false, false) orelse break :values .whole;
            const source_object = (try resolve(child)) orelse break :values .whole;
            break :values switch (try self.difference(.{ .object = source_object }, .{ .object = target_object })) {
                .unchanged => .whole,
                .empty => .empty,
                .fields => |fields| .{ .fields = fields },
                .values => unreachable,
            };
        };
        if (values == .empty and !missing) return null;
        return .{ .name = name, .missing = missing, .values = values };
    }

    fn subtractNullable(self: Analysis, source: NodeId, target: NodeId) ?Remainder {
        if (self.field(source, "nullable") != .true_value) return null;
        const typ = self.declaredType(source);
        const object = byte_string.bytesEqual(typ, "object");
        if ((!object and !byte_string.bytesEqual(typ, "integer")) or !byte_string.bytesEqual(typ, self.declaredType(target))) return null;
        var source_entries = self.tree.object(source).iterator();
        while (source_entries.next()) |entry| switch (entry.keyword) {
            .type, .nullable, .format => {},
            else => if (!annotation(entry.keyword, entry.key_ptr.*)) return null,
        };
        var minimum: u64 = 0;
        var entries = self.tree.object(target).iterator();
        while (entries.next()) |entry| {
            const name = entry.key_ptr.*;
            if (entry.keyword == .type or annotation(entry.keyword, name)) continue;
            if (!object or !byte_string.bytesEqual(name, "minProperties")) return null;
            minimum = self.tree.lengthBound(entry.value_ptr.*) orelse return null;
        }
        return switch (minimum) {
            0 => .{ .types = null_type },
            1 => .nullable_empty_object,
            else => null,
        };
    }

    pub fn branch(self: Analysis, value: NodeId, assume_object: bool, allow_not: bool) Branch {
        if (self.scalar(value, false)) |values| return .{ .scalar = values };
        if (self.shape(value, assume_object, allow_not)) |object| return .{ .object = object };
        return .other;
    }

    pub fn difference(self: Analysis, source: Branch, target: Branch) !Difference {
        return self.differenceWithObjects(source, target, null);
    }

    pub fn differenceWithObjects(self: Analysis, source: Branch, target: Branch, resolve_object: ?ObjectResolver) anyerror!Difference {
        if (target == .scalar) {
            if (target.scalar == .types and target.scalar.types == all_types) return .empty;
            if (source == .scalar) return switch (try self.subtract(source.scalar, target.scalar)) {
                .whole => .unchanged,
                .empty => .empty,
                else => |remainder| .{ .values = remainder },
            };
            return .unchanged;
        }
        if (source != .object or target != .object) return .unchanged;
        const left = source.object;
        const right = target.object;
        if (right.closed) {
            if (!left.closed) return .unchanged;
            var properties = left.properties.iterator();
            while (properties.next()) |entry| if (right.properties.getTagged(entry.key_ptr.*, entry.keyword) == null) return .unchanged;
        }
        var failures: std.ArrayList(Failure) = .empty;
        var properties = right.properties.iterator();
        while (properties.next()) |entry| {
            const name = entry.key_ptr.*;
            const property = left.properties.getTagged(name, entry.keyword);
            const failure = (try self.subtractField(left, right, name, property, entry.value_ptr.*, resolve_object)) orelse continue;
            if (failure.values == .whole and (failure.missing or self.isRequired(left, failure.name))) return .unchanged;
            try failures.append(self.allocator, failure);
        }
        for (right.required) |key| {
            const name = self.tree.string(key);
            if (right.properties.get(name) != null) continue;
            const failure = (try self.subtractField(left, right, name, left.properties.get(name), .true_value, resolve_object)) orelse continue;
            if (failure.values == .whole and failure.missing) return .unchanged;
            try failures.append(self.allocator, failure);
        }
        return if (failures.items.len == 0) .empty else .{ .fields = failures.items };
    }
};
