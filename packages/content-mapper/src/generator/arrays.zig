const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const containsAny = @import("../search.zig").containsAny;
const LiteralBounds = @import("../LiteralBounds.zig");
const Generation = @import("../Generation.zig");
const io = &@import("../wasm_io.zig").buffers;
const ctx = @import("context.zig");
const helpers = @import("helpers.zig");
const refs = @import("refs.zig");
const scalars = @import("scalars.zig");
const schema = @import("schema.zig");
const unions = @import("unions.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;
const DeferredContainer = Generation.DeferredContainer;

const close_group = writer.close_group;
const field = ctx.field;
const gen = &ctx.gen;
const next_variant = writer.next_variant;
const open_group = writer.open_group;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

const array_item_width = @import("../incremental.zig").array_item_width;
const max_tuple_length = 10;
const max_unique_items = 4;

pub fn writeArray(v: NodeId, depth: usize) anyerror!void {
    const items = field(v, "items");
    const tuple = arrayPrefix(v, items);
    if (tuple) |elements| if (tree.kind(elements) != .array) return error.Invalid;
    if (tuple == null and items != null and field(v, "uniqueItems") == .true_value and
        try writeUniqueArray(v, items.?, depth)) return;
    const positional = tuple != null and tuple != items and !gen.openapi_30;
    if (positional or tree.object(v).containsAnyKeyword(&.{ .minItems, .maxItems }) or containsLengthBounds(v) != null) {
        switch (arrayBounds(v, items, tuple)) {
            .impossible => return write("never"),
            .empty => return write("[]"),
            .bounded => |array| return boundedArray(v, array, depth),
            .fallback => {},
        }
    }
    if (tuple) |elements| {
        if (try refs.walk.recursiveContainer(elements)) return helpers.deferredContainer(v, .tuple);
        try write("[");
        for (tree.array(elements).items, 0..) |item, i| {
            if (i > 0) try write(", ");
            try schema.emit(item, depth + 1);
        }
        try write("]");
    } else {
        if (items) |item| if (try refs.walk.recursiveContainer(item)) return helpers.deferredContainer(v, .array);
        try writeArrayOf(items orelse .true_value, depth + 1);
    }
}

const BoundedArray = struct {
    min: usize,
    max: ?usize,
    prefix: []const NodeId,
    tail: NodeId,
};
pub const ArrayBounds = union(enum) { fallback, empty, impossible, bounded: BoundedArray };

fn arrayPrefix(v: NodeId, items: ?NodeId) ?NodeId {
    return field(v, "prefixItems") orelse if (items != null and tree.kind(items.?) == .array) items else null;
}

fn arrayBounds(v: NodeId, items: ?NodeId, tuple: ?NodeId) ArrayBounds {
    var min = tree.lengthBound(field(v, "minItems")) orelse 0;
    var max = tree.lengthBound(field(v, "maxItems"));
    if (containsLengthBounds(v)) |contains| {
        min = @max(min, contains.min);
        max = if (max) |current| @min(current, contains.max.?) else contains.max;
    }
    const positional = tuple != null and tuple != items and !gen.openapi_30;
    if (min == 0 and max == null and !positional) return .fallback;
    const prefix = if (tuple) |elements| tree.array(elements).items else &.{};
    const tail = if (tuple != null and tuple == items)
        ctx.fieldDynamic(v, "additionalItems") orelse .true_value
    else
        items orelse if (positional and !schema.hasComposition(v) and field(v, "contains") == null and
            ctx.fieldDynamic(v, "if") == null and field(v, "$ref") == null)
            field(v, "unevaluatedItems") orelse .true_value
        else
            .true_value;
    const effective_max = if (tail == .false_value) @min(max orelse prefix.len, prefix.len) else max;
    if (effective_max) |limit| {
        if (min > limit) return .impossible;
        if (limit == 0) return .empty;
    }
    const bounded_max = if (effective_max) |limit|
        if (limit <= max_tuple_length) @as(?usize, @intCast(limit)) else null
    else
        null;
    if (bounded_max == null and !positional and (min == 0 or min > ctx.narrowing_limit or prefix.len > ctx.narrowing_limit)) return .fallback;
    if (bounded_max == null and positional and min > ctx.narrowing_limit) min = @min(min, prefix.len);
    return .{ .bounded = .{ .min = @intCast(min), .max = bounded_max, .prefix = prefix, .tail = tail } };
}

const UniqueArrayValues = struct {
    storage: [max_unique_items]NodeId = undefined,
    count: usize = 0,

    fn add(self: *UniqueArrayValues, value: NodeId, reject_duplicate: bool) bool {
        for (self.storage[0..self.count]) |other| {
            if (unions.oneOfAnalysis().sameLiteral(value, other)) return !reject_duplicate;
        }
        if (self.count == self.storage.len) return false;
        self.storage[self.count] = value;
        self.count += 1;
        return true;
    }
};

fn uniqueArrayValues(items: NodeId, depth: usize) !?UniqueArrayValues {
    if (depth > 100) return null;
    const target = try unions.oneOfTarget(items);
    if (target != items) return uniqueArrayValues(target, depth + 1);
    const analysis = unions.oneOfAnalysis();
    var result: UniqueArrayValues = .{};
    var single: [1]NodeId = undefined;
    if (analysis.finiteValues(items, &single)) |values| {
        for (values) |value| if (!result.add(value, false)) return null;
    } else if (analysis.plainOneOf(items)) |choices| {
        for (choices) |choice| {
            const branch = try unions.oneOfTarget(choice);
            const values = analysis.finiteValues(branch, &single) orelse return null;
            for (values) |value| {
                if (analysis.allowsLiteralType(items, value) and !result.add(value, true)) return null;
            }
        }
    } else return null;
    return result;
}

fn writeUniqueTuples(values: []const NodeId, tuple: []NodeId, index: usize, used: u8, depth: usize, emitted: *bool) anyerror!void {
    if (index == tuple.len) {
        if (emitted.*) try write(" | ");
        emitted.* = true;
        try write("[");
        for (tuple, 0..) |item, i| {
            if (i != 0) try write(", ");
            try scalars.literalType(item, depth + 1);
        }
        return write("]");
    }
    for (values, 0..) |item, i| {
        const bit = @as(u8, 1) << @intCast(i);
        if (used & bit != 0) continue;
        tuple[index] = item;
        try writeUniqueTuples(values, tuple, index + 1, used | bit, depth, emitted);
    }
}

fn writeUniqueArray(v: NodeId, items: NodeId, depth: usize) !bool {
    const values = (try uniqueArrayValues(items, 0)) orelse return false;
    var min = tree.lengthBound(field(v, "minItems")) orelse 0;
    var max = @min(tree.lengthBound(field(v, "maxItems")) orelse values.count, values.count);
    if (containsLengthBounds(v)) |contains| {
        min = @max(min, contains.min);
        max = @min(max, contains.max.?);
    }
    if (min > max) {
        try write("never");
        return true;
    }
    var tuple: [max_unique_items]NodeId = undefined;
    var emitted = false;
    try write("(");
    for (@as(usize, @intCast(min))..@as(usize, @intCast(max + 1))) |length| {
        try writeUniqueTuples(values.storage[0..values.count], tuple[0..length], 0, 0, depth, &emitted);
    }
    try write(")");
    return true;
}

pub fn containsLengthBounds(v: NodeId) ?LiteralBounds.Length {
    if (gen.openapi_30) return null;
    const contains = field(v, "contains") orelse return null;
    const maximum = tree.lengthBound(field(v, "maxContains")) orelse return null;
    const minimum = tree.lengthBound(field(v, "minContains")) orelse 1;
    if (minimum > maximum or (contains == .false_value and minimum != 0)) return .{ .min = 1, .max = 0 };
    if (contains == .true_value or contains == .empty_object) return .{ .min = minimum, .max = maximum };
    if (field(v, "items")) |items| {
        if (arrayPrefix(v, items) == null and unions.oneOfAnalysis().scalarTypesCover(items, contains)) {
            return .{ .min = minimum, .max = maximum };
        }
    }
    return null;
}

pub fn untypedArrayBounds(v: NodeId) ArrayBounds {
    if (field(v, "type") != null or field(v, "enum") != null or field(v, "const") != null) return .fallback;
    const items = field(v, "items");
    const tuple = arrayPrefix(v, items);
    if (tuple != null and tree.kind(tuple.?) != .array) return .fallback;
    const bounds = arrayBounds(v, items, tuple);
    return if (bounds == .bounded and bounds.bounded.max == null and tuple == null) .fallback else bounds;
}

pub fn writeUntypedArrayBounds(v: NodeId, bounds: ArrayBounds, depth: usize) !void {
    try write("(");
    switch (bounds) {
        .empty => try write("[] | "),
        .bounded => |array| {
            try boundedArray(v, array, depth);
            try write(" | ");
        },
        .impossible => {},
        .fallback => unreachable,
    }
    try write("Record<string, unknown> | string | number | boolean | null)");
}

fn boundedArray(v: NodeId, bounds: BoundedArray, depth: usize) !void {
    const prefix = bounds.prefix[0..@min(bounds.prefix.len, bounds.max orelse bounds.prefix.len)];
    for (prefix) |item| if (try refs.walk.recursiveContainer(item)) return helpers.deferredContainer(v, .bounded_array);
    if (bounds.max == null or bounds.max.? > prefix.len) {
        if (try refs.walk.recursiveContainer(bounds.tail)) return helpers.deferredContainer(v, .bounded_array);
    }
    try writeBoundedArray(bounds, depth, false);
}

pub fn writeArrayOf(item: NodeId, depth: usize) anyerror!void {
    var postfix = false;
    if (gen.inline_common_types) {
        if (tree.kind(item) == .bool) {
            postfix = true;
        } else if (tree.kind(item) == .object and tree.object(item).count() == 1) {
            if (string(field(item, "type"))) |typ| {
                postfix = scalars.scalarType(typ) != null;
            } else if (string(field(item, "$ref"))) |ref| {
                const prefix = "#/components/schemas/";
                postfix = ctx.render_mode != .modules and byte_string.startsWith(ref, prefix) and !containsAny(ref[prefix.len..], "%~/");
            }
        }
    }
    if (!postfix) try write("Array<");
    try schema.emit(item, depth);
    try write(if (postfix) "[]" else ">");
}

const TupleElement = struct {
    node: NodeId,
    measure: bool,
    alias: ?[]const u8 = null,
    primitive: bool = false,

    fn atomic(self: TupleElement) bool {
        if (self.alias != null or self.primitive or tree.kind(self.node) == .bool) return true;
        if (tree.kind(self.node) != .object or tree.object(self.node).count() != 1) return false;
        const typ = string(field(self.node, "type")) orelse return false;
        return scalars.scalarType(typ) != null;
    }

    fn emit(self: *TupleElement, depth: usize) !void {
        if (self.alias) |name| return write(name);
        if (!self.measure) return schema.emit(self.node, depth);
        self.measure = false;
        const start = io.output.items.len;
        const span_count = io.spans.items.len;
        const role_count = io.span_roles.items.len;
        const block_count = gen.shared_types.blocks.items.len;
        const limit_count = ctx.snapshot.near_limits.items.len;
        const event_count = ctx.snapshot.events.items.len;
        try schema.emit(self.node, depth);
        if (io.output.items.len - start < array_item_width) {
            self.primitive = scalars.scalarType(io.output.items[start..]) != null;
            if (ctx.snapshot.recording) ctx.snapshot.noteArrayItem(start, io.output.items.len);
            return;
        }
        io.output.shrinkRetainingCapacity(start);
        io.spans.shrinkRetainingCapacity(span_count);
        io.span_roles.shrinkRetainingCapacity(role_count);
        gen.shared_types.blocks.shrinkRetainingCapacity(block_count);
        ctx.snapshot.near_limits.shrinkRetainingCapacity(limit_count);
        ctx.snapshot.events.shrinkRetainingCapacity(event_count);
        self.alias = try helpers.containerName(self.node, .array_item);
        try write(self.alias.?);
    }
};

fn writeBoundedArray(bounds: BoundedArray, depth: usize, recursive: bool) anyerror!void {
    if (bounds.min == 0 and bounds.max == null) {
        for (bounds.prefix) |item| {
            if (!unions.oneOfAnalysis().equal(item, bounds.tail, 100)) break;
        } else {
            if (!recursive) return writeArrayOf(bounds.tail, depth + 1);
            try write("Array<");
            try helpers.deferredContainer(bounds.tail, .array_item);
            return write(">");
        }
    }
    const last = bounds.max orelse @max(bounds.min, bounds.prefix.len);
    const prefix_count = @min(bounds.prefix.len, last);
    const element_count = prefix_count + @as(usize, @intFromBool(last > prefix_count or bounds.max == null));
    const optional = last - bounds.min > max_tuple_length;
    const first = if (optional) last else bounds.min;
    const tail_slots = last - prefix_count + @intFromBool(bounds.max == null);
    var single: [1]TupleElement = undefined;
    const elements = if (element_count == 1) &single else try ctx.arena.allocator().alloc(TupleElement, element_count);
    for (elements, 0..) |*element, i| {
        const node = if (i < prefix_count) bounds.prefix[i] else bounds.tail;
        const alias = if (recursive and tree.subtreeContains(node, .{ .reference = true })) try helpers.containerName(node, .array_item) else null;
        if (ctx.render_mode == .check) {
            if (alias != null) continue;
            try schema.emit(node, depth + 1);
            continue;
        }
        const repeated = (last > first and i + 1 < last) or (i == prefix_count and tail_slots > 1);
        element.* = .{ .node = node, .measure = repeated, .alias = alias };
    }
    if (ctx.render_mode == .check) return;
    const multiline = last - first + 1 >= writer.multiline_composition_count;
    if (last > first) try write(if (multiline) open_group else "(");
    for (first..last + 1) |length| {
        if (length > first) try write(if (multiline) next_variant else " | ");
        try write("[");
        for (0..length) |i| {
            if (i > 0) try write(", ");
            const element = &elements[@min(i, prefix_count)];
            const is_optional = optional and i >= bounds.min;
            const wrap = is_optional and !element.atomic();
            if (wrap) try write("(");
            try element.emit(depth + 1);
            if (wrap) try write(")");
            if (is_optional) try write("?");
        }
        if (bounds.max == null and length == last) {
            if (length > 0) try write(", ");
            const tail = &elements[prefix_count];
            const atomic = tail.atomic();
            try write(if (atomic) "..." else "...Array<");
            try tail.emit(depth + 1);
            try write(if (atomic) "[]" else ">");
        }
        try write("]");
    }
    if (last > first) try write(if (multiline) close_group else ")");
}

pub fn writeDeferredArray(container: DeferredContainer) anyerror!void {
    const v = container.schema;
    switch (container.kind) {
        .array_item, .bounded_array => {
            const previous = gen.defaults_required;
            gen.defaults_required = container.defaults;
            defer gen.defaults_required = previous;
            try write(" = ");
            if (container.kind == .array_item) {
                const start = io.output.items.len;
                try schema.emit(v, 0);
                if (ctx.snapshot.recording) ctx.snapshot.noteArrayItem(start, io.output.items.len);
            } else {
                const items = field(v, "items");
                try writeBoundedArray(arrayBounds(v, items, arrayPrefix(v, items)).bounded, 0, true);
            }
            try write(";\n");
        },
        .array => {
            try write(" extends Array<");
            try schema.emit(field(v, "items") orelse .true_value, 0);
            try write("> {}\n");
        },
        .tuple => {
            const elements = field(v, "prefixItems") orelse field(v, "items").?;
            try write(" = [");
            for (tree.array(elements).items, 0..) |item, i| {
                if (i > 0) try write(", ");
                try schema.emit(item, 0);
            }
            try write("];\n");
        },
        .dictionary => unreachable,
    }
}
