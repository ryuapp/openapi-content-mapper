const std = @import("std");
const byte_string = @import("equal.zig");
const hashes = @import("hash.zig");
const Allocator = std.mem.Allocator;

pub const NodeId = enum(u32) { null_value, false_value, true_value, empty_object, empty_array, _ };
pub const Origin = struct { start: usize, len: usize };
pub const Origins = hashes.IntMap(usize, Origin);
pub const ObjectBuilder = hashes.ArrayStringMap(NodeId);
pub const Keyword = enum(u8) {
    other,
    @"$anchor",
    @"$defs",
    @"$dynamicRef",
    @"$dynamicAnchor",
    @"$id",
    @"$ref",
    @"$self",
    additionalProperties,
    allOf,
    anyOf,
    components,
    @"const",
    content,
    default,
    defaultMapping,
    deprecated,
    description,
    discriminator,
    @"enum",
    headers,
    in,
    itemSchema,
    items,
    mapping,
    name,
    nullable,
    oneOf,
    openapi,
    parameters,
    paths,
    patternProperties,
    prefixItems,
    properties,
    propertyName,
    readOnly,
    requestBody,
    required,
    responses,
    schema,
    schemas,
    summary,
    type,
    webhooks,
    requestBodies,
    pathItems,
    mediaTypes,
    additionalOperations,
    callbacks,
    links,
    securitySchemes,
    example,
    examples,
    componentResponses,
    @"x-openapi-content-mapper-documents",
    writeOnly,
    format,
    contentEncoding,
    contentMediaType,
    unevaluatedProperties,
    minItems,
    maxItems,
    not,
    unevaluatedItems,
};
const longest_keyword = blk: {
    const names = @typeInfo(Keyword).@"enum".field_names;
    var longest: usize = 0;
    for (names[1..]) |name| longest = @max(longest, name.len);
    break :blk longest;
};
pub inline fn keyword(key: []const u8) Keyword {
    @setEvalBranchQuota(10000);
    // Fixed lengths let the compiler compare short keys with whole-word loads.
    switch (key.len) {
        inline 0...longest_keyword => |len| {
            inline for (@typeInfo(Keyword).@"enum".field_names[1..], 1..) |name, tag| {
                if (comptime name.len == len) {
                    if (byte_string.bytesEqual(key[0..len], name)) return @fromBackingInt(tag);
                }
            }
            return .other;
        },
        else => return .other,
    }
}
const Range = struct { start: u32, len: u32 };
pub const schema_modifiers: []const Keyword = &.{ .@"$ref", .@"$defs", .@"const", .@"enum", .nullable, .allOf, .oneOf, .anyOf, .unevaluatedProperties, .not };
fn keywordMask(comptime tags: []const Keyword) u64 {
    var result: u64 = 0;
    for (tags) |tag| {
        if (tag == .other) @compileError("Expected a recognized keyword");
        result |= @as(u64, 1) << @intCast(@backingInt(tag));
    }
    return result;
}
const modifier_mask = keywordMask(schema_modifiers);
inline fn foldMask(mask: u64) u8 {
    const ordinary = mask & ~modifier_mask;
    const halves: u32 = @truncate(ordinary | (ordinary >> 32));
    const quarters: u16 = @truncate(halves | (halves >> 16));
    const byte: u8 = @truncate(quarters | (quarters >> 8));
    return (byte & 127) | (byte >> 7) | (@as(u8, @intFromBool(mask & modifier_mask != 0)) << 7);
}
const NodeTag = enum(u3) {
    null,
    bool,
    integer,
    float,
    number_string,
    string,
    array,
    object,
};
pub const SubtreeFeatures = packed struct(u8) {
    read_only: bool = false,
    write_only: bool = false,
    default: bool = false,
    media_format: bool = false,
    reference: bool = false,
    reserved: u3 = 0,
};
const Node = extern struct {
    payload: [@max(8, @sizeOf([]const u8))]u8,
    info: packed struct(u8) { kind: NodeTag, height: u4 = 0, discriminator_keys: bool = false },
    keyword_filter: u8 = 0,
    subtree_features: u8 = 0,
};
comptime {
    std.debug.assert(@alignOf(Node) == 1);
    std.debug.assert(@sizeOf(Node) == @max(8, @sizeOf([]const u8)) + 3);
}
const Member = struct { key: []const u8, value: NodeId, keyword: Keyword };
const IndexedMember = struct { index: u32, hash32: u32 };
const MemberContext = struct {
    pub fn hash(_: @This(), key: IndexedMember) u64 {
        return hashes.widen(key.hash32);
    }
    pub fn eql(_: @This(), a: IndexedMember, b: IndexedMember) bool {
        return a.index == b.index;
    }
};
const MemberLookupContext = struct {
    keys: []const []const u8,
    range: Range,
    hash32: u32,

    pub fn hash(self: @This(), _: []const u8) u64 {
        return hashes.widen(self.hash32);
    }
    pub fn eql(self: @This(), name: []const u8, entry: IndexedMember) bool {
        return entry.index >= self.range.start and entry.index - self.range.start < self.range.len and
            byte_string.bytesEqual(self.keys[entry.index], name);
    }
};
fn memberHash(object: NodeId, key_hash: u32) u32 {
    return key_hash ^ (@backingInt(object) *% 0x9e3779b1);
}

// Arena-backed growth keeps earlier slices alive as semantic analysis adds derived nodes.
pub const Document = struct {
    allocator: Allocator,
    table_allocator: Allocator,
    scratch_arena: std.heap.ArenaAllocator,
    source: []const u8 = "",
    nodes: std.ArrayList(Node) = .empty,
    members: std.MultiArrayList(Member) = .empty,
    initial_members: std.MultiArrayList(Member) = .empty,
    elements: std.ArrayList(NodeId) = .empty,
    large_members: std.HashMapUnmanaged(IndexedMember, NodeId, MemberContext, 80) = .empty,
    origins: Origins,
    track_scalar_reads: bool = false,
    const plain_value = 1;
    const observed_value = 2;

    pub fn init(allocator: Allocator, scratch_allocator: Allocator) Document {
        return .{ .allocator = allocator, .table_allocator = allocator, .scratch_arena = .init(scratch_allocator), .origins = .init(allocator) };
    }
    pub fn releaseScratch(self: *Document) void {
        self.scratch_arena.deinit();
    }
    pub fn releaseTables(self: *Document) void {
        self.nodes.deinit(self.table_allocator);
        self.initial_members.deinit(self.table_allocator);
    }
    pub fn reserveNodes(self: *Document, count: usize) !void {
        try self.nodes.ensureTotalCapacityPrecise(self.table_allocator, count);
    }
    pub fn reserveMembers(self: *Document, count: usize) !void {
        if (count <= self.members.capacity) return;
        if (self.members.capacity == 0) {
            try self.initial_members.ensureTotalCapacity(self.table_allocator, count);
            self.members = self.initial_members;
        } else {
            var replacement: std.MultiArrayList(Member) = .empty;
            try replacement.ensureTotalCapacity(self.allocator, count);
            replacement.len = self.members.len;
            inline for (.{ .key, .value, .keyword }) |field_name| {
                @memcpy(replacement.items(field_name), self.members.items(field_name));
            }
            self.members = replacement;
        }
    }
    pub inline fn origin(self: *const Document, text: []const u8) ?Origin {
        return self.sourceOrigin(text) orelse self.origins.get(@intFromPtr(text.ptr));
    }
    pub inline fn sourceOrigin(self: *const Document, text: []const u8) ?Origin {
        const base = @intFromPtr(self.source.ptr);
        const address = @intFromPtr(text.ptr);
        return if (address >= base and address - base <= self.source.len and text.len <= self.source.len - (address - base))
            .{ .start = address - base, .len = text.len }
        else
            null;
    }
    pub const Kind = NodeTag;
    fn describeSubtree(self: *Document, id: NodeId, children: []const NodeId, has_keys: bool, features: SubtreeFeatures) void {
        var height: u4 = 1;
        var keys = has_keys;
        var subtree: u8 = @bitCast(features);
        for (children) |child| {
            if (@backingInt(child) < 5) continue;
            const node = &self.nodes.items[@backingInt(child) - 5];
            height = @max(height, node.info.height +| 1);
            keys = keys or node.info.discriminator_keys;
            subtree |= node.subtree_features;
        }
        const node = &self.nodes.items[@backingInt(id) - 5];
        node.info = .{ .kind = node.info.kind, .height = height, .discriminator_keys = keys };
        node.subtree_features = subtree;
    }
    pub fn subtreeContains(self: *const Document, id: NodeId, features: SubtreeFeatures) bool {
        return @backingInt(id) >= 5 and self.nodes.items[@backingInt(id) - 5].subtree_features & @as(u8, @bitCast(features)) != 0;
    }
    pub fn needsDiscriminatorWalk(self: *const Document, id: NodeId, remaining_depth: usize, collect: bool) bool {
        if (@backingInt(id) < 5) return false;
        const node = &self.nodes.items[@backingInt(id) - 5];
        return node.info.height == 15 or node.info.height > remaining_depth or (collect and node.info.discriminator_keys);
    }
    pub fn kind(self: *const Document, id: NodeId) Kind {
        return switch (id) {
            .null_value => .null,
            .false_value, .true_value => .bool,
            .empty_object => .object,
            .empty_array => .array,
            else => self.nodes.items[@backingInt(id) - 5].info.kind,
        };
    }
    inline fn add(self: *Document, comptime tag: Kind, value_: anytype) !NodeId {
        return self.addNode(tag, value_, 0);
    }
    inline fn addNode(self: *Document, comptime tag: Kind, value_: anytype, comptime filter: u8) !NodeId {
        const index = self.nodes.items.len;
        var node_value: Node = .{ .payload = undefined, .info = .{ .kind = tag }, .keyword_filter = filter };
        @memcpy(node_value.payload[0..@sizeOf(@TypeOf(value_))], std.mem.asBytes(&value_));
        try self.nodes.append(self.table_allocator, node_value);
        return @fromBackingInt(@intCast(index + 5));
    }
    inline fn payload(self: *const Document, id: NodeId, comptime T: type) T {
        return std.mem.bytesToValue(T, self.nodes.items[@backingInt(id) - 5].payload[0..@sizeOf(T)]);
    }
    pub fn addString(self: *Document, text: []const u8) !NodeId {
        return self.add(.string, text);
    }
    pub fn addPlainString(self: *Document, text: []const u8) !NodeId {
        return self.addNode(.string, text, plain_value);
    }
    pub fn addInteger(self: *Document, value_: i64) !NodeId {
        return self.add(.integer, value_);
    }
    pub fn addFloat(self: *Document, value_: f64) !NodeId {
        return self.add(.float, value_);
    }
    pub fn addNumber(self: *Document, text: []const u8) !NodeId {
        return self.add(.number_string, text);
    }
    pub fn addArrayItems(self: *Document, items: []const NodeId) !NodeId {
        if (items.len == 0) return .empty_array;
        const range = Range{ .start = @intCast(self.elements.items.len), .len = @intCast(items.len) };
        const needed = self.elements.items.len + items.len;
        if (needed > self.elements.capacity) {
            const capacity = @max(needed, self.elements.capacity + self.elements.capacity / 2 + 8);
            const replacement = try self.allocator.alloc(NodeId, capacity);
            @memcpy(replacement[0..self.elements.items.len], self.elements.items);
            // Existing child views may be active during derived-schema creation.
            // Do not realloc/free (or poison) their immutable backing storage.
            const length = self.elements.items.len;
            self.elements = .fromOwnedSlice(replacement);
            self.elements.items.len = length;
        }
        self.elements.appendSliceAssumeCapacity(items);
        const id = try self.add(.array, range);
        self.describeSubtree(id, items, false, .{});
        return id;
    }
    pub fn addObject(self: *Document, object_: anytype) !NodeId {
        if (object_.count() == 0) return .empty_object;
        const range = Range{ .start = @intCast(self.members.len), .len = @intCast(object_.count()) };
        const id = try self.add(.object, range);
        const needed = self.members.len + range.len;
        if (needed > self.members.capacity) {
            try self.reserveMembers(@max(needed, self.members.capacity + self.members.capacity / 2 + 8));
        }
        const Builder = switch (@typeInfo(@TypeOf(object_))) {
            .pointer => |info| info.child,
            else => @TypeOf(object_),
        };
        if (range.len > 16) try self.large_members.ensureUnusedCapacity(self.allocator, range.len);
        self.members.len = needed;
        const keys = self.members.items(.key)[range.start..needed];
        const values = self.members.items(.value)[range.start..needed];
        const keywords = self.members.items(.keyword)[range.start..needed];
        const cached = if (@hasDecl(Builder, "cachedKeywords")) object_.cachedKeywords() else @as(?[]const Keyword, null);
        if (range.len <= 8) {
            for (object_.keys(), object_.values(), keys, values, keywords, 0..) |key, child, *dest_key, *dest_value, *dest_tag, i| {
                dest_key.* = key;
                dest_value.* = child;
                dest_tag.* = if (cached) |tags| tags[i] else keyword(key);
            }
        } else {
            @memcpy(keys, object_.keys());
            @memcpy(values, object_.values());
            if (cached) |tags| {
                @memcpy(keywords, tags);
            } else {
                for (keys, keywords) |key, *tag| tag.* = keyword(key);
            }
        }
        const cached_mask = if (@hasDecl(Builder, "cachedKeywordMask")) object_.cachedKeywordMask() else @as(?u64, null);
        const mask = cached_mask orelse blk: {
            var result: u64 = 0;
            for (keywords) |tag| result |= @as(u64, 1) << @intCast(@backingInt(tag));
            break :blk result;
        };
        self.nodes.items[@backingInt(id) - 5].keyword_filter = foldMask(mask);
        const has_keys = mask & ((@as(u64, 1) << @backingInt(Keyword.discriminator)) | (@as(u64, 1) << @backingInt(Keyword.allOf))) != 0;
        self.describeSubtree(id, values, has_keys, .{
            .reference = mask & (comptime keywordMask(&.{.@"$ref"})) != 0,
            .read_only = mask & (comptime keywordMask(&.{.readOnly})) != 0,
            .write_only = mask & (comptime keywordMask(&.{.writeOnly})) != 0,
            .default = mask & (comptime keywordMask(&.{.default})) != 0,
            .media_format = mask & (comptime keywordMask(&.{ .format, .contentMediaType })) != 0,
        });
        if (range.len > 16) {
            const key_hashes = if (@hasDecl(Builder, "cachedHashes")) object_.cachedHashes() else @as(?[]const u32, null);
            for (keys, values, 0..) |key, child, offset| {
                const key_hash = if (key_hashes) |cached_hashes| cached_hashes[offset] else hashes.ArrayStringContext.hash(.{}, key);
                self.large_members.putAssumeCapacityNoClobber(.{
                    .index = range.start + @as(u32, @intCast(offset)),
                    .hash32 = memberHash(id, key_hash),
                }, child);
            }
        }
        return id;
    }
    pub fn string(self: *const Document, id: NodeId) []const u8 {
        if (self.track_scalar_reads) self.nodes.items[@backingInt(id) - 5].keyword_filter |= observed_value;
        return self.outputString(id);
    }
    pub fn outputString(self: *const Document, id: NodeId) []const u8 {
        std.debug.assert(self.kind(id) == .string);
        return self.payload(id, []const u8);
    }
    pub fn markPlainValue(self: *Document, id: NodeId, raw: []const u8) void {
        if (self.kind(id) != .string) return;
        const value_ = self.outputString(id);
        if (raw.ptr == value_.ptr and raw.len == value_.len) self.nodes.items[@backingInt(id) - 5].keyword_filter |= plain_value;
    }
    pub fn indexScalarUses(self: *const Document, editable: *std.bit_set.Dynamic, observed: *std.bit_set.Dynamic) void {
        for (self.nodes.items, 5..) |node, index| {
            if (node.info.kind != .string or node.keyword_filter == 0) continue;
            const value_ = self.outputString(@fromBackingInt(@intCast(index)));
            if (node.keyword_filter & plain_value != 0 and value_.len > 0) {
                if (self.sourceOrigin(value_)) |loc| {
                    if (loc.start + loc.len == self.source.len or self.source[loc.start + loc.len] == '\n' or self.source[loc.start + loc.len] == '\r') editable.set(loc.start);
                }
            }
            if (node.keyword_filter & observed_value != 0) {
                if (self.origin(value_)) |loc| observed.setRangeValue(.{ .start = loc.start, .end = loc.start + loc.len }, true);
            }
        }
        for (self.members.items(.key)) |name| {
            if (self.origin(name)) |loc| observed.setRangeValue(.{ .start = loc.start, .end = loc.start + loc.len }, true);
        }
    }
    pub fn boolean(self: *const Document, id: NodeId) bool {
        std.debug.assert(self.kind(id) == .bool);
        return id == .true_value;
    }
    pub fn integer(self: *const Document, id: NodeId) i64 {
        std.debug.assert(self.kind(id) == .integer);
        return self.payload(id, i64);
    }
    pub fn float(self: *const Document, id: NodeId) f64 {
        std.debug.assert(self.kind(id) == .float);
        return self.payload(id, f64);
    }
    pub fn number(self: *const Document, id: NodeId) []const u8 {
        std.debug.assert(self.kind(id) == .number_string);
        return self.payload(id, []const u8);
    }
    pub fn array(self: *const Document, id: NodeId) ArrayView {
        std.debug.assert(self.kind(id) == .array);
        const range: Range = if (id == .empty_array) .{ .start = 0, .len = 0 } else self.payload(id, Range);
        return .{ .items = self.elements.items[range.start..][0..range.len] };
    }
    pub fn object(self: *const Document, id: NodeId) ObjectView {
        std.debug.assert(self.kind(id) == .object);
        const range: Range = if (id == .empty_object) .{ .start = 0, .len = 0 } else self.payload(id, Range);
        return .{ .document = self, .id = id, .range = range };
    }
    pub inline fn field(self: *const Document, id: NodeId, key: []const u8) ?NodeId {
        if (self.kind(id) != .object) return null;
        return self.object(id).get(key);
    }
    pub inline fn fieldKnown(self: *const Document, id: NodeId, comptime key: []const u8) ?NodeId {
        if (self.kind(id) != .object) return null;
        return self.object(id).getKnown(key);
    }
    pub const Value = union(enum) {
        null,
        bool: bool,
        integer: i64,
        float: f64,
        number_string: []const u8,
        string: []const u8,
        array: ArrayView,
        object: ObjectView,
    };
    pub fn value(self: *const Document, id: NodeId) Value {
        return switch (self.kind(id)) {
            .null => .null,
            .bool => .{ .bool = self.boolean(id) },
            .integer => .{ .integer = self.integer(id) },
            .float => .{ .float = self.float(id) },
            .number_string => .{ .number_string = self.number(id) },
            .string => .{ .string = self.string(id) },
            .array => .{ .array = self.array(id) },
            .object => .{ .object = self.object(id) },
        };
    }
    pub fn lengthBound(self: *const Document, id: ?NodeId) ?u64 {
        const bound = switch (self.value(id orelse return null)) {
            .integer => |value_| return std.math.cast(u64, value_),
            .float => |value_| value_,
            .number_string => |value_| std.fmt.parseFloat(f64, value_) catch return null,
            else => return null,
        };
        if (!(bound >= 0) or bound != @trunc(bound)) return null;
        if (bound >= 0x1p64) return std.math.maxInt(u64);
        return @intFromFloat(bound);
    }
    pub const StringLimit = enum { unbounded, empty, impossible };
    pub fn stringLimit(self: *const Document, schema: NodeId) StringLimit {
        if (self.kind(schema) != .object) return .unbounded;
        const object_ = self.object(schema);
        if (!object_.mayHaveKeywords(@as(u64, 1) << @backingInt(Keyword.other))) return .unbounded;
        const maximum = self.lengthBound(object_.getKnown("maxLength")) orelse return .unbounded;
        if ((self.lengthBound(object_.getKnown("minLength")) orelse 0) > maximum) return .impossible;
        return if (maximum == 0) .empty else .unbounded;
    }
    pub fn materialize(self: *const Document, id: NodeId, allocator: Allocator) Allocator.Error!std.json.Value {
        return switch (self.value(id)) {
            .null => .null,
            .bool => |v| .{ .bool = v },
            .integer => |v| .{ .integer = v },
            .float => |v| .{ .float = v },
            .number_string => |v| .{ .number_string = v },
            .string => |v| .{ .string = v },
            .array => |items| blk: {
                var array_: std.json.Array = .init(allocator);
                for (items.items) |child| try array_.append(try self.materialize(child, allocator));
                break :blk .{ .array = array_ };
            },
            .object => |items| blk: {
                var object_: std.json.ObjectMap = .empty;
                var it = items.iterator();
                while (it.next()) |entry| try object_.put(allocator, entry.key_ptr.*, try self.materialize(entry.value_ptr.*, allocator));
                break :blk .{ .object = object_ };
            },
        };
    }
};
pub const ArrayView = struct { items: []const NodeId };
pub const ObjectView = struct {
    document: *const Document,
    id: NodeId,
    range: Range,
    pub fn count(self: ObjectView) usize {
        return self.range.len;
    }
    pub fn keys(self: ObjectView) []const []const u8 {
        return self.document.members.items(.key)[self.range.start..][0..self.range.len];
    }
    pub fn values(self: ObjectView) []const NodeId {
        return self.document.members.items(.value)[self.range.start..][0..self.range.len];
    }
    pub fn keywords(self: ObjectView) []const Keyword {
        return self.document.members.items(.keyword)[self.range.start..][0..self.range.len];
    }
    pub fn containsAnyKeyword(self: ObjectView, comptime wanted: []const Keyword) bool {
        const mask = comptime keywordMask(wanted);
        if (comptime mask == modifier_mask) return self.mayHaveKeywords(mask);
        if (!self.mayHaveKeywords(mask)) return false;
        for (self.keywords()) |tag| {
            if ((@as(u64, 1) << @intCast(@backingInt(tag))) & mask != 0) return true;
        }
        return false;
    }
    inline fn mayHaveKeywords(self: ObjectView, comptime mask: u64) bool {
        const filter = comptime foldMask(mask);
        return self.id != .empty_object and self.document.nodes.items[@backingInt(self.id) - 5].keyword_filter & filter != 0;
    }
    pub inline fn get(self: ObjectView, key: []const u8) ?NodeId {
        if (self.range.len > 16) return self.getIndexed(key);
        return self.getSmall(key, keyword(key));
    }
    pub inline fn getTagged(self: ObjectView, key: []const u8, tag: Keyword) ?NodeId {
        if (self.range.len > 16) return self.getIndexed(key);
        return self.getSmall(key, tag);
    }
    inline fn getSmall(self: ObjectView, key: []const u8, tag: Keyword) ?NodeId {
        for (self.keywords(), self.keys(), self.values()) |candidate, name, child| {
            if (tag != .other) {
                if (candidate == tag) return child;
            } else if (byte_string.bytesEqual(name, key)) return child;
        }
        return null;
    }
    pub inline fn getKnown(self: ObjectView, comptime key: []const u8) ?NodeId {
        const tag = comptime keyword(key);
        if (!self.mayHaveKeywords(@as(u64, 1) << @intCast(@backingInt(tag)))) return null;
        if (tag == .other) return self.get(key);
        const len = self.range.len;
        if (len > 16) return self.getIndexed(key);
        const tags = self.document.members.items(.keyword)[self.range.start..];
        const values_ = self.values();
        if (len >= 2 and tags.len >= 8) {
            const bytes = std.mem.sliceAsBytes(tags);
            const repeated = @as(u64, @backingInt(tag)) * 0x0101010101010101;
            const first = matchingKeywordByte(bytes[0..8], repeated);
            if (first < @min(len, 8)) return values_[first];
            if (len <= 8) return null;
            if (tags.len >= 16) {
                const second = 8 + matchingKeywordByte(bytes[8..16], repeated);
                return if (second < len) values_[second] else null;
            }
        }
        for (tags[0..len], values_) |candidate, child| {
            if (candidate == tag) return child;
        }
        return null;
    }
    inline fn matchingKeywordByte(bytes: *const [8]u8, repeated: u64) usize {
        const xor = std.mem.readInt(u64, bytes, .little) ^ repeated;
        const matches = (xor -% 0x0101010101010101) & ~xor & 0x8080808080808080;
        return @ctz(matches) / 8;
    }
    fn getIndexed(self: ObjectView, key: []const u8) ?NodeId {
        return self.document.large_members.getAdapted(key, MemberLookupContext{
            .keys = self.document.members.items(.key),
            .range = self.range,
            .hash32 = memberHash(self.id, hashes.ArrayStringContext.hash(.{}, key)),
        });
    }
    pub fn iterator(self: ObjectView) Iterator {
        return .{ .keys = self.keys(), .values = self.values(), .keywords = self.keywords() };
    }
    pub const Iterator = struct {
        keys: []const []const u8,
        values: []const NodeId,
        keywords: []const Keyword,
        index: usize = 0,
        pub const Entry = struct { key_ptr: *const []const u8, value_ptr: *const NodeId, keyword: Keyword };
        pub fn next(self: *Iterator) ?Entry {
            if (self.index == self.keys.len) return null;
            const i = self.index;
            self.index += 1;
            return .{ .key_ptr = &self.keys[i], .value_ptr = &self.values[i], .keyword = self.keywords[i] };
        }
    };
};

test "subtree feature checks retain nested references and direction-specific annotations" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const allocator = arena.allocator();
    var property: ObjectBuilder = .empty;
    try property.put(allocator, "readOnly", .true_value);
    try property.put(allocator, "default", .null_value);
    const annotated = try tree.addObject(property);
    var reference: ObjectBuilder = .empty;
    try reference.put(allocator, "$ref", try tree.addString("#/components/schemas/Item"));
    const referenced = try tree.addObject(reference);
    const array = try tree.addArrayItems(&.{ annotated, referenced });
    var wrapper: ObjectBuilder = .empty;
    try wrapper.put(allocator, "items", array);
    const root = try tree.addObject(wrapper);
    try std.testing.expect(tree.subtreeContains(root, .{ .read_only = true }));
    try std.testing.expect(tree.subtreeContains(root, .{ .default = true }));
    try std.testing.expect(tree.subtreeContains(root, .{ .reference = true }));
    try std.testing.expect(!tree.subtreeContains(root, .{ .write_only = true, .media_format = true }));
    try std.testing.expect(!tree.subtreeContains(annotated, .{ .reference = true }));
}

test "compact node payloads preserve full-width values through growth" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const minimum = try tree.addInteger(std.math.minInt(i64));
    const maximum = try tree.addInteger(std.math.maxInt(i64));
    const zero = try tree.addFloat(-0.0);
    const fraction = try tree.addFloat(1.23456789012345);
    const infinity = try tree.addFloat(std.math.inf(f64));
    const nan = try tree.addFloat(std.math.nan(f64));
    const text = try tree.addString("unaligned\x00猫");
    const number_ = try tree.addNumber("9007199254740993123456789");
    const array = try tree.addArrayItems(&.{ minimum, maximum, zero, text });
    var object: ObjectBuilder = .empty;
    try object.put(tree.allocator, "value", array);
    const root = try tree.addObject(object);
    for (0..4096) |i| _ = try tree.addInteger(@intCast(i));
    try std.testing.expectEqual(std.math.minInt(i64), tree.integer(minimum));
    try std.testing.expectEqual(std.math.maxInt(i64), tree.integer(maximum));
    try std.testing.expectEqual(@as(u64, 0x8000000000000000), @as(u64, @bitCast(tree.float(zero))));
    try std.testing.expectEqual(@as(f64, 1.23456789012345), tree.float(fraction));
    try std.testing.expect(std.math.isPositiveInf(tree.float(infinity)));
    try std.testing.expect(std.math.isNan(tree.float(nan)));
    try std.testing.expectEqualStrings("unaligned\x00猫", tree.string(text));
    try std.testing.expectEqualStrings("9007199254740993123456789", tree.number(number_));
    try std.testing.expectEqualSlices(NodeId, &.{ minimum, maximum, zero, text }, tree.array(tree.field(root, "value").?).items);
    try std.testing.expectEqual(@as(usize, 0), tree.array(.empty_array).items.len);
    try std.testing.expectEqual(@as(usize, 0), tree.object(.empty_object).count());
    try std.testing.expectEqual(@as(bool, false), tree.value(.false_value).bool);
    try std.testing.expectEqual(@as(bool, true), tree.value(.true_value).bool);
    try std.testing.expectEqual(Document.Kind.null, tree.kind(.null_value));
}

test "keyword dispatch matches exact names at every byte and alignment" {
    const names = @typeInfo(Keyword).@"enum".field_names;
    const reference = comptime blk: {
        var entries: [names.len - 1]struct { []const u8, Keyword } = undefined;
        for (names[1..], 1..) |name, tag| entries[tag - 1] = .{ name, @fromBackingInt(tag) };
        break :blk std.StaticStringMap(Keyword).initComptime(entries);
    };
    var storage: [longest_keyword + 32]u8 = undefined;
    try std.testing.expectEqual(Keyword.other, keyword(""));
    try std.testing.expectEqual(Keyword.other, keyword("other"));
    for (names[1..]) |name| {
        for (0..16) |alignment| {
            const key = storage[alignment..][0..name.len];
            @memcpy(key, name);
            try std.testing.expectEqual(reference.get(name).?, keyword(key));
            for (0..key.len) |position| {
                const original = key[position];
                for (0..256) |byte| {
                    key[position] = @intCast(byte);
                    try std.testing.expectEqual(reference.get(key) orelse .other, keyword(key));
                }
                key[position] = original;
            }
        }
        for (0..name.len) |len| {
            try std.testing.expectEqual(reference.get(name[0..len]) orelse .other, keyword(name[0..len]));
        }
    }
}

test "node identities and existing child views survive document growth" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const original = try tree.addString("original");
    var children: std.ArrayList(NodeId) = .empty;
    try children.append(tree.allocator, original);
    const array_id = try tree.addArrayItems(children.items);
    var builder: ObjectBuilder = .empty;
    try builder.put(tree.allocator, "properties", array_id);
    const object_id = try tree.addObject(builder);
    const object_view = tree.object(object_id);
    const array_view = tree.array(array_id);
    var it = object_view.iterator();
    for (0..1000) |i| {
        const text = try tree.allocator.print("value-{d}", .{i});
        const child = try tree.addString(text);
        var added: ObjectBuilder = .empty;
        try added.put(tree.allocator, text, child);
        _ = try tree.addObject(added);
        var items: std.ArrayList(NodeId) = .empty;
        try items.append(tree.allocator, child);
        _ = try tree.addArrayItems(items.items);
    }
    try std.testing.expectEqual(array_id, object_view.get("properties").?);
    try std.testing.expectEqual(original, array_view.items[0]);
    try std.testing.expectEqual(array_id, it.next().?.value_ptr.*);
    try std.testing.expectEqualStrings("original", tree.string(original));
}

test "keyword indexing retains arbitrary property names and source order" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    for ([_]usize{ 5, 20 }) |count| {
        var builder: ObjectBuilder = .empty;
        for (0..count) |i| {
            const name = try tree.allocator.print("field-{d}", .{i});
            try builder.put(tree.allocator, name, try tree.addInteger(@intCast(i)));
        }
        const lowercase = try tree.addString("lowercase");
        const uppercase = try tree.addString("uppercase");
        try builder.put(tree.allocator, "type", lowercase);
        try builder.put(tree.allocator, "Type", uppercase);
        const id = try tree.addObject(builder);
        try std.testing.expectEqual(lowercase, tree.field(id, "type").?);
        try std.testing.expectEqual(uppercase, tree.field(id, "Type").?);
        try std.testing.expectEqual(@as(?NodeId, null), tree.field(id, "types"));
        try std.testing.expectEqualStrings("field-0", tree.object(id).keys()[0]);
        try std.testing.expectEqualStrings("Type", tree.object(id).keys()[count + 1]);
        try std.testing.expectEqual(@as(i64, @intCast(count - 1)), tree.integer(tree.field(id, builder.keys()[count - 1]).?));
    }
}

test "large member indexes isolate shared and long keys across objects" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    var objects: [8]NodeId = undefined;
    for (&objects, 0..) |*object, object_index| {
        var builder: ObjectBuilder = .empty;
        for (0..257) |i| {
            const name = try tree.allocator.print("shared-prefix-long-enough-to-exercise-multiple-hash-blocks-{d}", .{i});
            try builder.put(tree.allocator, name, try tree.addInteger(@intCast(object_index * 1000 + i)));
        }
        object.* = try tree.addObject(builder);
    }
    for (objects, 0..) |object, object_index| {
        const view = tree.object(object);
        for (0..257) |i| {
            const name = try tree.allocator.print("shared-prefix-long-enough-to-exercise-multiple-hash-blocks-{d}", .{i});
            try std.testing.expectEqual(@as(i64, @intCast(object_index * 1000 + i)), tree.integer(view.get(name).?));
        }
        try std.testing.expectEqual(@as(?NodeId, null), view.get("shared-prefix-long-enough-to-exercise-multiple-hash-blocks-257"));
    }
}

test "source origins distinguish borrowed tokens from decoded strings" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    tree.source = "#/components/schemas/Name";
    const token = tree.source[21..];
    try std.testing.expectEqual(Origin{ .start = 21, .len = 4 }, tree.sourceOrigin(token).?);
    try tree.origins.put(@intFromPtr(token.ptr), .{ .start = 0, .len = tree.source.len });
    try std.testing.expectEqual(Origin{ .start = 21, .len = 4 }, tree.origin(token).?);
    const decoded = try arena.allocator().dupe(u8, "Name");
    try std.testing.expectEqual(@as(?Origin, null), tree.sourceOrigin(decoded));
    try std.testing.expectEqual(@as(?Origin, null), tree.origin(decoded));
    try tree.origins.put(@intFromPtr(decoded.ptr), .{ .start = 21, .len = 4 });
    try std.testing.expectEqual(Origin{ .start = 21, .len = 4 }, tree.origin(decoded).?);
    const past_end = tree.source.ptr[tree.source.len..][0..1];
    try std.testing.expectEqual(@as(?Origin, null), tree.sourceOrigin(past_end));
}

test "keyword group checks retain empty, arbitrary and large object behavior" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    try std.testing.expect(!tree.object(.empty_object).containsAnyKeyword(&.{ .oneOf, .anyOf, .allOf }));
    for ([_]usize{ 0, 20 }) |padding| {
        var builder: ObjectBuilder = .empty;
        for (0..padding) |i| try builder.put(tree.allocator, try tree.allocator.print("x-padding-{d}", .{i}), .null_value);
        try builder.put(tree.allocator, "OneOf", .null_value);
        try builder.put(tree.allocator, "x-allOf", .null_value);
        try builder.put(tree.allocator, "properties", .empty_object);
        const plain = try tree.addObject(builder);
        try std.testing.expect(!tree.object(plain).containsAnyKeyword(&.{ .oneOf, .anyOf, .allOf }));
        try std.testing.expect(tree.object(plain).containsAnyKeyword(&.{.properties}));
        try builder.put(tree.allocator, "anyOf", .null_value);
        try builder.put(tree.allocator, "x-openapi-content-mapper-documents", .empty_object);
        const composed = try tree.addObject(builder);
        try std.testing.expect(tree.object(composed).containsAnyKeyword(&.{ .oneOf, .anyOf, .allOf }));
        try std.testing.expect(tree.object(composed).containsAnyKeyword(&.{.@"x-openapi-content-mapper-documents"}));
        try std.testing.expect(!tree.object(composed).containsAnyKeyword(&.{.oneOf}));
        try std.testing.expect(!tree.object(composed).containsAnyKeyword(&.{}));
    }
}

test "constant keyword lookups retain dynamic lookup results at index boundaries" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    const names = .{ "type", "Type", "description", "allOf", "$ref", "x-name", "writeOnly", "format", "contentEncoding", "contentMediaType", "unevaluatedProperties" };
    for ([_]usize{ 0, 5, 7, 9, 10, 11, 64 }) |padding| {
        var builder: ObjectBuilder = .empty;
        for (0..padding) |i| try builder.put(tree.allocator, try tree.allocator.print("padding-{d}", .{i}), .null_value);
        inline for (names, 0..) |name, i| try builder.put(tree.allocator, name, try tree.addInteger(i));
        const id = try tree.addObject(builder);
        inline for (names, 0..) |name, i| {
            const found = tree.fieldKnown(id, name).?;
            try std.testing.expectEqual(@as(i64, i), tree.integer(found));
            try std.testing.expectEqual(found, tree.field(id, name).?);
        }
        inline for (.{ "oneOf", "summary", "x-missing", "TYPE" }) |name| {
            try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(id, name));
        }
    }
    try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(.empty_object, "type"));
    try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(.true_value, "type"));
}

test "constant keyword lookups follow interleaved objects and document growth" {
    var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
    defer arena.deinit();
    var tree = Document.init(arena.allocator(), std.testing.allocator);
    defer tree.releaseScratch();
    var first: ObjectBuilder = .empty;
    try first.put(tree.allocator, "readOnly", .true_value);
    const input = try tree.addObject(first);
    var second: ObjectBuilder = .empty;
    try second.put(tree.allocator, "writeOnly", .false_value);
    const output = try tree.addObject(second);
    for (0..128) |i| {
        try std.testing.expectEqual(@as(?NodeId, .true_value), tree.fieldKnown(input, "readOnly"));
        try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(input, "writeOnly"));
        try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(.empty_object, "readOnly"));
        try std.testing.expectEqual(@as(?NodeId, .false_value), tree.fieldKnown(output, "writeOnly"));
        try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(output, "readOnly"));
        var growing: ObjectBuilder = .empty;
        try growing.put(tree.allocator, "format", try tree.addInteger(@intCast(i)));
        const added = try tree.addObject(growing);
        try std.testing.expectEqual(@as(i64, @intCast(i)), tree.integer(tree.fieldKnown(added, "format").?));
        try std.testing.expectEqual(@as(?NodeId, null), tree.fieldKnown(added, "writeOnly"));
    }
}
