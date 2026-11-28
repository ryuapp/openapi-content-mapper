const syntax = @import("document.zig");
const Document = syntax.Document;
const NodeId = syntax.NodeId;
const NumericBounds = @import("NumericBounds.zig");
const one_of = @import("one_of.zig");
const LiteralBounds = @This();

pub const Length = struct {
    min: u64 = 0,
    max: ?u64 = null,

    fn allows(self: Length, count: usize) bool {
        const maximum = self.max orelse return true;
        return count >= self.min and count <= maximum;
    }
};

analysis: one_of.Analysis,
strings: Length,
arrays: Length,
objects: Length,
numbers: NumericBounds,
contains: ?struct { rule: one_of.Branch, count: Length } = null,

fn length(tree: *const Document, v: NodeId, comptime min: []const u8, comptime max: []const u8) Length {
    const maximum = tree.lengthBound(tree.fieldKnown(v, max)) orelse return .{};
    return .{ .max = maximum, .min = tree.lengthBound(tree.fieldKnown(v, min)) orelse 0 };
}

pub fn read(analysis: one_of.Analysis, v: NodeId) LiteralBounds {
    const tree = analysis.tree;
    var result: LiteralBounds = .{
        .analysis = analysis,
        .strings = length(tree, v, "minLength", "maxLength"),
        .arrays = length(tree, v, "minItems", "maxItems"),
        .objects = length(tree, v, "minProperties", "maxProperties"),
        .numbers = .read(tree, v, analysis.openapi_30),
    };
    if (!analysis.openapi_30) if (tree.fieldKnown(v, "contains")) |rule| {
        if (tree.lengthBound(tree.fieldKnown(v, "maxContains"))) |maximum| {
            result.contains = .{
                .rule = analysis.branch(rule, false, false),
                .count = .{ .min = tree.lengthBound(tree.fieldKnown(v, "minContains")) orelse 1, .max = maximum },
            };
        }
    };
    return result;
}

fn allowsArray(self: LiteralBounds, items: []const NodeId) bool {
    if (!self.arrays.allows(items.len)) return false;
    const contains = self.contains orelse return true;
    if (contains.count.min > contains.count.max.?) return false;
    var matched: usize = 0;
    var unknown: usize = 0;
    for (items) |item| {
        if (self.analysis.matchesLiteral(contains.rule, item)) |matches| {
            matched += @intFromBool(matches);
        } else unknown += 1;
    }
    return matched <= contains.count.max.? and matched + unknown >= contains.count.min;
}

pub fn allows(self: LiteralBounds, id: NodeId) bool {
    const tree = self.analysis.tree;
    return switch (tree.value(id)) {
        .string => |value| value: {
            const maximum = self.strings.max orelse break :value true;
            if (maximum == 0) break :value self.strings.allows(value.len);
            var count: usize = 0;
            for (value) |byte| count += @intFromBool(byte & 0xc0 != 0x80);
            break :value self.strings.allows(count);
        },
        .array => |value| self.allowsArray(value.items),
        .object => |value| self.objects.allows(value.count()),
        .integer, .number_string, .float => self.numbers.allows(tree, id),
        .bool, .null => true,
    };
}
