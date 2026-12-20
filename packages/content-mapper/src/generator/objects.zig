const byte_string = @import("../equal.zig");
const syntax = @import("../document.zig");
const ctx = @import("context.zig");
const helpers = @import("helpers.zig");
const refs = @import("refs.zig");
const schema = @import("schema.zig");
const unions = @import("unions.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;

const close_type = writer.close_type;
const end_member = writer.end_member;
const field = ctx.field;
const gen = &ctx.gen;
const open_type = writer.open_type;
const string = ctx.string;
const tree = &ctx.tree;
const write = writer.write;

const PropertyNameEnum = struct {
    rule: NodeId,
    values: []const NodeId,
    string_count: usize,

    fn contains(values: []const NodeId, name: []const u8) bool {
        for (values) |value| {
            const key = string(value) orelse continue;
            if (byte_string.bytesEqual(key, name)) return true;
        }
        return false;
    }
};

pub fn propertyNameEnum(v: NodeId) !?PropertyNameEnum {
    if (gen.openapi_30) return null;
    const rule = field(v, "propertyNames") orelse return null;
    var current = rule;
    for (0..100) |_| {
        const ref = string(field(current, "$ref")) orelse {
            const values = unions.oneOfAnalysis().enumValues(current) orelse return null;
            var string_count: usize = 0;
            for (values) |value| string_count += @intFromBool(tree.kind(value) == .string);
            return .{ .rule = rule, .values = values, .string_count = string_count };
        };
        if (tree.object(current).count() != 1) return null;
        current = try refs.lookupRef(ref);
    }
    return null;
}

pub fn forbidsEmptyPropertyName(v: NodeId) !bool {
    if (gen.openapi_30) return false;
    var rule = field(v, "propertyNames") orelse return false;
    for (0..100) |_| {
        if ((tree.lengthBound(field(rule, "minLength")) orelse 0) > 0) return true;
        const ref = string(field(rule, "$ref")) orelse return false;
        if (tree.object(rule).count() != 1) return false;
        rule = try refs.lookupRef(ref);
    }
    return false;
}

fn writeDictionaryKeys(names: PropertyNameEnum, props: NodeId, depth: usize) !void {
    const has_props = tree.object(props).count() != 0;
    const mixed = names.string_count != names.values.len;
    if (has_props) try write("Exclude<");
    if (mixed) try write("Extract<");
    try schema.emit(names.rule, depth + 1);
    if (mixed) try write(", string>");
    if (has_props) {
        try write(", ");
        for (tree.object(props).keys(), 0..) |key, i| {
            if (i != 0) try write(" | ");
            try writer.quoted(key);
        }
        try write(">");
    }
}

fn writeDictionary(names: ?PropertyNameEnum, props: NodeId, additional: ?NodeId, patterns: NodeId, depth: usize) !void {
    if (names) |keys| {
        try write("Partial<Record<");
        try writeDictionaryKeys(keys, props, depth);
        try write(", ");
        try indexType(additional orelse .true_value, patterns, depth);
        try write(">>");
    } else {
        try write("Record<string, ");
        try indexType(additional, patterns, depth);
        try write(">");
    }
}

pub fn saturatedObjectKeys(v: NodeId) ?[]const NodeId {
    const maximum = tree.lengthBound(field(v, "maxProperties")) orelse return null;
    if (maximum == 0 or maximum > ctx.narrowing_limit) return null;
    const required = ctx.requiredEntries(v);
    return if (maximum == required.len) required else null;
}

const ObjectKeyLimit = struct {
    keys: [ctx.narrowing_limit][]const u8 = undefined,
    count: usize = 0,
    maximum: usize,

    fn add(self: *ObjectKeyLimit, key: []const u8, required: []const NodeId) bool {
        if (ctx.hasRequired(required, key)) return true;
        for (self.keys[0..self.count]) |previous| if (byte_string.bytesEqual(key, previous)) return true;
        if (self.count == self.keys.len) return false;
        self.keys[self.count] = key;
        self.count += 1;
        return true;
    }

    fn read(maximum: u64, required: []const NodeId, props: NodeId, names: ?PropertyNameEnum, use_names: bool) ?ObjectKeyLimit {
        var result: ObjectKeyLimit = .{ .maximum = @intCast(maximum - required.len) };
        if (use_names) {
            for (names.?.values) |item| {
                if (string(item)) |name| if (!result.add(name, required)) return null;
            }
        } else {
            for (tree.object(props).keys()) |name| {
                if (names != null and !PropertyNameEnum.contains(names.?.values, name)) continue;
                if (!result.add(name, required)) return null;
            }
        }
        return if (result.count > result.maximum) result else null;
    }

    fn writeChoices(self: ObjectKeyLimit) !void {
        var emitted = false;
        const end = @as(usize, 1) << @intCast(self.count);
        for (0..end) |mask| {
            if (@popCount(mask) != self.maximum) continue;
            if (emitted) try write(" | ");
            emitted = true;
            try write("Partial<Record<");
            var first = true;
            for (self.keys[0..self.count], 0..) |key, index| {
                if (mask & (@as(usize, 1) << @intCast(index)) != 0) continue;
                if (!first) try write(" | ");
                first = false;
                try writer.quoted(key);
            }
            try write(", never>>");
        }
    }
};

pub fn writeObject(v: NodeId, types: ?NodeId, names: ?PropertyNameEnum, depth: usize) !void {
    const props = field(v, "properties") orelse .empty_object;
    if (tree.kind(props) != .object) return error.Invalid;
    const additional = field(v, "additionalProperties");
    const patterns = field(v, "patternProperties") orelse .empty_object;
    if (tree.kind(patterns) != .object) return error.Invalid;
    const has_additional = if (additional) |a| tree.kind(a) != .bool or tree.boolean(a) else false;
    const required = ctx.requiredEntries(v);
    const minimum = tree.lengthBound(field(v, "minProperties")) orelse 0;
    const maximum = tree.lengthBound(field(v, "maxProperties"));
    if (maximum) |max| {
        if (minimum > max or required.len > max) return write("never");
        if (max == 0) return write("Record<string, never>");
    }
    if (names) |keys| {
        for (required) |item| {
            if (string(item)) |name| if (!PropertyNameEnum.contains(keys.values, name)) return write("never");
        }
        if (keys.string_count == 0) return write(if (minimum == 0) "Record<string, never>" else "never");
    }
    const has_index = has_additional or tree.object(patterns).count() > 0 or (names != null and additional == null);
    const saturated = maximum != null and maximum.? == required.len and !schema.hasComposition(v);
    const limit = if (maximum != null and maximum.? <= ctx.narrowing_limit and !saturated)
        ObjectKeyLimit.read(maximum.?, required, props, names, names != null and has_index)
    else
        null;
    const at_least_one = minimum == 1 and required.len == 0 and !schema.hasComposition(v);
    const finite_nonempty = at_least_one and (names != null or additional == .false_value and patterns == .empty_object);
    const open_nonempty = at_least_one and names == null and has_additional and props == .empty_object and types != null;
    if (finite_nonempty and !has_index and props == .empty_object) return write("never");
    if (limit != null) try write("((");
    if (finite_nonempty) try write("((");
    if (open_nonempty) {
        gen.uses_nonempty_object = true;
        try write("NonEmptyObject<");
    }
    try writeObjectShape(v, types, names, props, additional, patterns, required, has_index, saturated, depth);
    if (open_nonempty) try write(">");
    if (finite_nonempty) {
        gen.uses_at_least_one_key = true;
        try write(") & __AtLeastOneKey<");
        if (has_index) {
            try writeDictionaryKeys(names.?, .empty_object, depth);
        } else {
            var emitted = false;
            for (tree.object(props).keys()) |name| {
                if (names != null and !PropertyNameEnum.contains(names.?.values, name)) continue;
                if (emitted) try write(" | ");
                try writer.quoted(name);
                emitted = true;
            }
            if (!emitted) try write("never");
        }
        try write(">)");
    }
    if (limit) |key_limit| {
        try write(") & (");
        try key_limit.writeChoices();
        try write("))");
    }
}

fn writeObjectShape(v: NodeId, types: ?NodeId, names: ?PropertyNameEnum, props: NodeId, additional: ?NodeId, patterns: NodeId, required: []const NodeId, has_index: bool, saturated: bool, depth: usize) !void {
    const write_index = has_index and !saturated;
    const deferred_index = write_index and try refs.walk.recursiveIndex(additional, patterns);
    if (tree.object(props).count() == 0 and (required.len == 0 or schema.hasComposition(v))) {
        if (!has_index) {
            try write(if (types == null and names == null)
                "unknown"
            else if (additional == null)
                "Record<string, unknown>"
            else
                "Record<string, never>");
            return;
        }
        if (deferred_index) return helpers.deferredContainer(v, .dictionary);
        return writeDictionary(names, props, additional, patterns, depth);
    }
    if (write_index) try write("(");
    try write(open_type);
    var unmatched_required = required.len;
    var it = tree.object(props).iterator();
    while (it.next()) |entry| {
        try writer.docComment(entry.value_ptr.*);
        if (field(entry.value_ptr.*, "readOnly")) |readonly| {
            if (tree.kind(readonly) != .bool) return error.Invalid;
            if (tree.boolean(readonly)) try write("readonly ");
        }
        try writer.propertyName(entry.key_ptr.*);
        const declared_required = ctx.hasRequired(required, entry.key_ptr.*);
        unmatched_required -= @intFromBool(declared_required);
        const allowed = (!saturated or declared_required) and (names == null or PropertyNameEnum.contains(names.?.values, entry.key_ptr.*));
        try write(if (declared_required or ((!saturated or allowed) and gen.defaults_required and field(entry.value_ptr.*, "default") != null)) ": " else "?: ");
        if (allowed) {
            try schema.emit(entry.value_ptr.*, depth + 1);
        } else try write("never");
        try write(end_member);
    }
    if (unmatched_required != 0 and !schema.hasComposition(v)) for (required, 0..) |item, index| {
        const name = string(item) orelse continue;
        if (ctx.fieldDynamic(props, name) != null or ctx.hasRequired(required[0..index], name)) continue;
        try writer.propertyName(name);
        try write(": ");
        if (has_index) {
            try indexType(if (names != null) additional orelse .true_value else additional, patterns, depth);
        } else {
            try write(if (additional == .false_value) "never" else "unknown");
        }
        try write(end_member);
    };
    try writer.endType("");
    if (write_index) {
        try write(" & ");
        if (deferred_index) {
            try helpers.deferredContainer(v, .dictionary);
        } else {
            try writeDictionary(names, props, additional, patterns, depth);
        }
        try write(")");
    }
}

fn indexType(additional: ?NodeId, patterns: NodeId, depth: usize) !void {
    var emitted = false;
    if (additional) |value| {
        if (tree.kind(value) != .bool or tree.boolean(value)) {
            if (tree.kind(value) == .bool) try write("unknown") else try schema.emit(value, depth + 1);
            emitted = true;
        }
    }
    var entries = tree.object(patterns).iterator();
    while (entries.next()) |entry| {
        if (emitted) try write(" | ");
        try schema.emit(entry.value_ptr.*, depth + 1);
        emitted = true;
    }
}

pub fn writeDeferredDictionary(v: NodeId) anyerror!void {
    const additional = field(v, "additionalProperties");
    const patterns = field(v, "patternProperties") orelse .empty_object;
    if (try propertyNameEnum(v)) |keys| {
        const props = tree.object(field(v, "properties") orelse .empty_object);
        try write(" " ++ open_type);
        for (keys.values, 0..) |key, i| {
            const name_ = string(key) orelse continue;
            if (props.get(name_) != null or PropertyNameEnum.contains(keys.values[0..i], name_)) continue;
            try writer.propertyName(name_);
            try write("?: ");
            try indexType(additional orelse .true_value, patterns, 0);
            try write(end_member);
        }
        try writer.endType("\n");
    } else {
        try write(" " ++ open_type ++ "[key: string]: ");
        try indexType(additional, patterns, 0);
        try write(";" ++ close_type ++ "\n");
    }
}
