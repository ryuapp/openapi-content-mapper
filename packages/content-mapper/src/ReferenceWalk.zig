const std = @import("std");
const syntax = @import("document.zig");
const Graph = @import("reachability.zig").Graph;
const ReferenceWalk = @This();
const NodeId = syntax.NodeId;
const ReferenceEdges = struct { start: u32 = 0, len: u32 = std.math.maxInt(u32) };
// Build the component index only after repeated walks justify its setup cost.
const reference_graph_threshold = 128 * 1024;

allocator: std.mem.Allocator,
tree: *const syntax.Document,
lookup: *const fn ([]const u8) anyerror!NodeId,
error_offset: *usize,
ancestors: Flags = .{},
patched: Flags = .{},
lowest: u32 = std.math.maxInt(u32),
visits: std.ArrayList(u32) = .empty,
generation: u32 = 0,
pending: std.ArrayList(NodeId) = .empty,
edges: std.ArrayList(ReferenceEdges) = .empty,
child_nodes: std.ArrayList(NodeId) = .empty,
graph: Graph = .{},
steps: usize = 0,

const Flags = struct {
    bits: std.ArrayList(bool) = .empty,

    fn contains(self: *const Flags, id: NodeId) bool {
        const index = @backingInt(id);
        return index < self.bits.items.len and self.bits.items[index];
    }

    fn put(self: *Flags, allocator: std.mem.Allocator, id: NodeId) !void {
        const index = @backingInt(id);
        if (index >= self.bits.items.len) {
            const previous_len = self.bits.items.len;
            try self.bits.resize(allocator, index + 1);
            @memset(self.bits.items[previous_len..], false);
        }
        self.bits.items[index] = true;
    }
};

pub fn reset(self: *ReferenceWalk) void {
    self.ancestors.bits.clearRetainingCapacity();
    self.patched.bits.clearRetainingCapacity();
    self.lowest = std.math.maxInt(u32);
    self.edges.clearRetainingCapacity();
    self.child_nodes.clearRetainingCapacity();
    self.graph.reset();
    self.steps = 0;
}

pub fn isPatched(self: *const ReferenceWalk, id: NodeId) bool {
    return self.patched.contains(id);
}

pub fn markPatched(self: *ReferenceWalk, id: NodeId) !void {
    try self.patched.put(self.allocator, id);
    if (self.graph.next_index != 0) try self.graph.activate(self.allocator, id);
}

const Scope = struct {
    previous_lowest: u32,
    added: ?NodeId,
};

pub fn enter(self: *ReferenceWalk, id: NodeId) !Scope {
    const previous = self.lowest;
    if (id == .null_value or self.active(id)) return .{ .previous_lowest = previous, .added = null };
    try self.ancestors.put(self.allocator, id);
    if (self.graph.next_index != 0) try self.graph.activate(self.allocator, id);
    self.lowest = @min(previous, @backingInt(id));
    return .{ .previous_lowest = previous, .added = id };
}

pub fn leave(self: *ReferenceWalk, scope: Scope) void {
    const id = scope.added orelse return;
    self.lowest = scope.previous_lowest;
    self.ancestors.bits.items[@backingInt(id)] = false;
    if (self.graph.next_index != 0) self.graph.deactivate(id);
}

pub fn traversable(self: *const ReferenceWalk, node: NodeId) bool {
    return switch (self.tree.kind(node)) {
        .object => self.tree.object(node).count() > 0,
        .array => self.tree.array(node).items.len > 0,
        else => false,
    };
}

pub fn active(self: *const ReferenceWalk, node: NodeId) bool {
    return self.ancestors.contains(node);
}

fn beginWalk(self: *ReferenceWalk) !void {
    const needed = self.tree.nodes.items.len + 5;
    if (needed > self.visits.items.len) {
        const previous_len = self.visits.items.len;
        try self.visits.resize(self.allocator, needed);
        @memset(self.visits.items[previous_len..], 0);
    }
    try self.prepareEdges();
    // Each walk gets a fresh stamp without allocating or clearing a set for
    // every container. A wrapped stamp must not match an earlier visit.
    self.generation +%= 1;
    if (self.generation == 0) {
        @memset(self.visits.items, 0);
        self.generation = 1;
    }
}

fn prepareEdges(self: *ReferenceWalk) !void {
    const needed = self.tree.nodes.items.len + 5;
    if (needed > self.edges.items.len) {
        const previous_len = self.edges.items.len;
        try self.edges.resize(self.allocator, needed);
        @memset(self.edges.items[previous_len..], .{});
    }
}

pub fn children(self: *ReferenceWalk, current: NodeId) ![]const NodeId {
    const index = @backingInt(current);
    if (self.edges.items[index].len == std.math.maxInt(u32)) {
        const start = self.child_nodes.items.len;
        if (self.tree.kind(current) == .array) {
            try self.child_nodes.appendSlice(self.allocator, self.tree.array(current).items);
        } else if (self.tree.kind(current) == .object) {
            if (self.tree.fieldKnown(current, "$ref")) |id| {
                if (self.tree.kind(id) == .string) try self.child_nodes.append(self.allocator, try self.lookup(self.tree.string(id)));
            }
            inline for ([_][]const u8{ "properties", "patternProperties", "$defs" }) |key| {
                if (self.tree.fieldKnown(current, key)) |entries| {
                    if (self.tree.kind(entries) == .object) try self.child_nodes.appendSlice(self.allocator, self.tree.object(entries).values());
                }
            }
            inline for ([_][]const u8{ "items", "prefixItems", "unevaluatedItems", "additionalProperties", "allOf", "oneOf", "anyOf" }) |key| {
                if (self.tree.fieldKnown(current, key)) |child| try self.child_nodes.append(self.allocator, child);
            }
        }
        self.edges.items[index] = .{ .start = @intCast(start), .len = @intCast(self.child_nodes.items.len - start) };
    }
    const edges = self.edges.items[index];
    return self.child_nodes.items[edges.start..][0..edges.len];
}

fn recursiveReference(self: *ReferenceWalk, value: NodeId) anyerror!bool {
    self.pending.clearRetainingCapacity();
    try self.pending.append(self.allocator, value);
    while (self.pending.pop()) |current| {
        self.steps +|= 1;
        if (self.tree.kind(current) == .array) {
            try self.pending.appendSlice(self.allocator, self.tree.array(current).items);
            continue;
        }
        if (self.tree.kind(current) != .object or self.tree.object(current).count() == 0) continue;
        if (self.ancestors.contains(current)) return true;
        const index = @backingInt(current);
        if (self.visits.items[index] == self.generation) continue;
        self.visits.items[index] = self.generation;
        try self.pending.appendSlice(self.allocator, try self.children(current));
    }
    return false;
}

pub fn recursiveContainer(self: *ReferenceWalk, value: NodeId) !bool {
    if (@backingInt(value) < self.lowest and !self.tree.subtreeContains(value, .{ .reference = true })) return false;
    if (self.steps >= reference_graph_threshold) {
        try self.prepareEdges();
        const previous_offset = self.error_offset.*;
        if (self.graph.reachable(self.allocator, self.tree.nodes.items.len + 5, value, self)) |result| return result;
        self.error_offset.* = previous_offset;
    }
    try self.beginWalk();
    return self.recursiveReference(value);
}

pub fn recursiveIndex(self: *ReferenceWalk, additional: ?NodeId, patterns: NodeId) !bool {
    const extra = additional orelse .null_value;
    if (@backingInt(extra) < self.lowest and @backingInt(patterns) < self.lowest and
        !self.tree.subtreeContains(extra, .{ .reference = true }) and !self.tree.subtreeContains(patterns, .{ .reference = true })) return false;
    if (self.steps >= reference_graph_threshold) {
        try self.prepareEdges();
        const previous_offset = self.error_offset.*;
        if (self.graphIndex(additional, patterns)) |result| return result;
        self.error_offset.* = previous_offset;
    }
    try self.beginWalk();
    if (additional) |value| if (try self.recursiveReference(value)) return true;
    for (self.tree.object(patterns).values()) |value| if (try self.recursiveReference(value)) return true;
    return false;
}

fn graphIndex(self: *ReferenceWalk, additional: ?NodeId, patterns: NodeId) ?bool {
    if (additional) |value| {
        const result = self.graph.reachable(self.allocator, self.tree.nodes.items.len + 5, value, self) orelse return null;
        if (result) return true;
    }
    for (self.tree.object(patterns).values()) |value| {
        const result = self.graph.reachable(self.allocator, self.tree.nodes.items.len + 5, value, self) orelse return null;
        if (result) return true;
    }
    return false;
}
