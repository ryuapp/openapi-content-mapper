const std = @import("std");
const NodeId = @import("document.zig").NodeId;
const Allocator = std.mem.Allocator;
const unseen = std.math.maxInt(u32);

// Cache the graph's components and track active ancestors separately because they change during each walk.
pub const Graph = struct {
    const State = struct { index: u32 = 0, low: u32 = 0, component: u32 = unseen };
    const Frame = struct { node: NodeId, next: usize = 0 };
    const Component = struct { members_start: u32, members_len: u32 = 0, start: u32 = 0, len: u32 = unseen, active: u32 = 0, active_index: u32 = unseen, visit: u32 = 0, last_parent: u32 = unseen };

    states: std.ArrayList(State) = .empty,
    components: std.ArrayList(Component) = .empty,
    edges: std.ArrayList(u32) = .empty,
    stack: std.ArrayList(NodeId) = .empty,
    frames: std.ArrayList(Frame) = .empty,
    members: std.ArrayList(NodeId) = .empty,
    pending: std.ArrayList(u32) = .empty,
    active_components: std.ArrayList(u32) = .empty,
    minimum_active: u32 = unseen,
    next_index: u32 = 0,
    generation: u32 = 0,
    disabled: bool = false,

    pub fn reset(self: *Graph) void {
        inline for (.{ "states", "components", "edges", "stack", "frames", "members", "pending", "active_components" }) |name| @field(self, name).clearRetainingCapacity();
        self.minimum_active = unseen;
        self.next_index = 0;
        self.generation = 0;
        self.disabled = false;
    }

    pub fn deinit(self: *Graph, allocator: Allocator) void {
        inline for (.{ "states", "components", "edges", "stack", "frames", "members", "pending", "active_components" }) |name| @field(self, name).deinit(allocator);
    }

    pub fn activate(self: *Graph, allocator: Allocator, node: NodeId) !void {
        if (self.disabled or @backingInt(node) >= self.states.items.len) return;
        const component = self.states.items[@backingInt(node)].component;
        if (component != unseen) {
            if (self.components.items[component].active == 0) try self.addActive(allocator, component);
            self.components.items[component].active += 1;
        }
    }

    pub fn deactivate(self: *Graph, node: NodeId) void {
        if (self.disabled or @backingInt(node) >= self.states.items.len) return;
        const component = self.states.items[@backingInt(node)].component;
        if (component != unseen) {
            self.components.items[component].active -= 1;
            if (self.components.items[component].active == 0) {
                const index = self.components.items[component].active_index;
                _ = self.active_components.swapRemove(index);
                if (index < self.active_components.items.len) self.components.items[self.active_components.items[index]].active_index = index;
                self.components.items[component].active_index = unseen;
                if (component == self.minimum_active) {
                    self.minimum_active = unseen;
                    for (self.active_components.items) |id| self.minimum_active = @min(self.minimum_active, id);
                }
            }
        }
    }

    fn addActive(self: *Graph, allocator: Allocator, component: u32) !void {
        self.components.items[component].active_index = @intCast(self.active_components.items.len);
        try self.active_components.append(allocator, component);
        self.minimum_active = @min(self.minimum_active, component);
    }

    // null asks the caller to use its ordered walk. Building a component can
    // discover a bad reference after an active ancestor that would have ended
    // that walk early; speculative failures must not become new diagnostics.
    pub fn reachable(self: *Graph, allocator: Allocator, count: usize, node: NodeId, context: anytype) ?bool {
        if (self.disabled) return null;
        return self.reachableInner(allocator, count, node, context) catch {
            self.disabled = true;
            return null;
        };
    }

    fn reachableInner(self: *Graph, allocator: Allocator, count: usize, node: NodeId, context: anytype) !bool {
        if (!context.traversable(node)) return false;
        if (count > self.states.items.len) {
            const old_len = self.states.items.len;
            try self.states.resize(allocator, count);
            @memset(self.states.items[old_len..], .{});
        }
        if (self.states.items[@backingInt(node)].component == unseen) try self.discoverComponents(allocator, node, context);
        const root = self.states.items[@backingInt(node)].component;
        // Components finish in dependency order: every edge goes to a lower
        // ID. A component below all active ancestors cannot reach any of them.
        if (root < self.minimum_active) return false;
        self.generation +%= 1;
        if (self.generation == 0) {
            for (self.components.items) |*component| component.visit = 0;
            self.generation = 1;
        }
        self.pending.clearRetainingCapacity();
        try self.pending.append(allocator, root);
        while (self.pending.pop()) |id| {
            if (id < self.minimum_active) continue;
            const component = self.components.items[id];
            if (component.active > 0) return true;
            if (component.visit == self.generation) continue;
            self.components.items[id].visit = self.generation;
            try self.pending.appendSlice(allocator, try self.componentEdges(allocator, id, context));
        }
        return false;
    }

    fn enter(self: *Graph, allocator: Allocator, node: NodeId) !void {
        try self.stack.append(allocator, node);
        try self.frames.append(allocator, .{ .node = node });
        self.next_index += 1;
        self.states.items[@backingInt(node)] = .{ .index = self.next_index, .low = self.next_index };
    }

    fn discoverComponents(self: *Graph, allocator: Allocator, root: NodeId, context: anytype) !void {
        try self.enter(allocator, root);
        while (self.frames.items.len > 0) {
            const frame = self.frames.items[self.frames.items.len - 1];
            const children = try context.children(frame.node);
            if (frame.next < children.len) {
                const child = children[frame.next];
                self.frames.items[self.frames.items.len - 1].next += 1;
                if (!context.traversable(child)) continue;
                const state = self.states.items[@backingInt(child)];
                if (state.index == 0) {
                    try self.enter(allocator, child);
                } else if (state.component == unseen) {
                    const parent = &self.states.items[@backingInt(frame.node)];
                    parent.low = @min(parent.low, state.index);
                }
                continue;
            }
            _ = self.frames.pop();
            const state = self.states.items[@backingInt(frame.node)];
            if (state.low == state.index) try self.finishComponent(allocator, frame.node, context);
            if (self.frames.items.len > 0) {
                const parent_node = self.frames.items[self.frames.items.len - 1].node;
                const parent = &self.states.items[@backingInt(parent_node)];
                parent.low = @min(parent.low, state.low);
            }
        }
    }

    fn finishComponent(self: *Graph, allocator: Allocator, root: NodeId, context: anytype) !void {
        const id: u32 = @intCast(self.components.items.len);
        const start = self.members.items.len;
        try self.components.append(allocator, .{ .members_start = @intCast(start) });
        while (self.stack.pop()) |node| {
            self.states.items[@backingInt(node)].component = id;
            if (context.active(node)) self.components.items[id].active += 1;
            try self.members.append(allocator, node);
            if (node == root) break;
        }
        self.components.items[id].members_len = @intCast(self.members.items.len - start);
        if (self.components.items[id].active > 0) try self.addActive(allocator, id);
    }

    fn componentEdges(self: *Graph, allocator: Allocator, id: u32, context: anytype) ![]const u32 {
        const component = self.components.items[id];
        if (component.len != unseen) return self.edges.items[component.start..][0..component.len];
        // Most queries stop at an active component or below the active rank
        // bound. Build outgoing edges only for components that need a walk.
        const start = self.edges.items.len;
        for (self.members.items[component.members_start..][0..component.members_len]) |node| {
            for (try context.children(node)) |child| {
                if (!context.traversable(child)) continue;
                const target = self.states.items[@backingInt(child)].component;
                std.debug.assert(target != unseen);
                if (target == id or self.components.items[target].last_parent == id) continue;
                std.debug.assert(target < id);
                self.components.items[target].last_parent = id;
                try self.edges.append(allocator, target);
            }
        }
        self.components.items[id].start = @intCast(start);
        self.components.items[id].len = @intCast(self.edges.items.len - start);
        return self.edges.items[start..];
    }
};

const TestContext = struct {
    adjacency: []const []const NodeId,
    flags: []const bool,
    invalid: ?NodeId = null,

    pub fn traversable(self: @This(), node: NodeId) bool {
        return @backingInt(node) < self.adjacency.len;
    }
    pub fn children(self: @This(), node: NodeId) error{InvalidReference}![]const NodeId {
        if (node == self.invalid) return error.InvalidReference;
        return self.adjacency[@backingInt(node)];
    }
    pub fn active(self: @This(), node: NodeId) bool {
        return self.flags[@backingInt(node)];
    }
};

test "compressed reachability agrees with independent walks for every three-node graph and ancestor set" {
    const allocator = std.testing.allocator;
    var graph: Graph = .{};
    defer graph.deinit(allocator);
    for (0..512) |mask| {
        graph.reset();
        var storage: [3][3]NodeId = undefined;
        var adjacency: [3][]const NodeId = undefined;
        for (&storage, 0..) |*row, from| {
            var count: usize = 0;
            for (0..3) |to| {
                if (mask & (@as(usize, 1) << @intCast(from * 3 + to)) != 0) {
                    row[count] = @fromBackingInt(@intCast(to));
                    count += 1;
                }
            }
            adjacency[from] = row[0..count];
        }
        var flags: [3]bool = @splat(false);
        const context = TestContext{ .adjacency = &adjacency, .flags = &flags };
        for (0..8) |active_mask| {
            for (&flags, 0..) |*flag, index| {
                const next = active_mask & (@as(usize, 1) << @intCast(index)) != 0;
                if (flag.* != next) {
                    flag.* = next;
                    if (next) try graph.activate(allocator, @fromBackingInt(@intCast(index))) else graph.deactivate(@fromBackingInt(@intCast(index)));
                }
            }
            for (0..3) |root| {
                var visited: [3]bool = @splat(false);
                var queue: [3]usize = undefined;
                queue[0] = root;
                visited[root] = true;
                var length: usize = 1;
                var cursor: usize = 0;
                var expected = false;
                while (cursor < length) : (cursor += 1) {
                    const node = queue[cursor];
                    expected = expected or flags[node];
                    for (adjacency[node]) |child| {
                        const index = @backingInt(child);
                        if (visited[index]) continue;
                        visited[index] = true;
                        queue[length] = index;
                        length += 1;
                    }
                }
                try std.testing.expectEqual(expected, graph.reachable(allocator, 3, @fromBackingInt(@intCast(root)), context).?);
            }
        }
    }
}

test "new nodes can reach finished components without changing existing reachability" {
    const allocator = std.testing.allocator;
    var graph: Graph = .{};
    defer graph.deinit(allocator);
    const zero: NodeId = @fromBackingInt(@intCast(0));
    const one: NodeId = @fromBackingInt(@intCast(1));
    const two: NodeId = @fromBackingInt(@intCast(2));
    const adjacency = [_][]const NodeId{ &.{one}, &.{zero}, &.{one}, &.{two} };
    var flags = [_]bool{ false, false, false, true };
    const context = TestContext{ .adjacency = &adjacency, .flags = &flags };
    try std.testing.expectEqual(false, graph.reachable(allocator, 2, zero, context).?);
    try std.testing.expectEqual(true, graph.reachable(allocator, 4, @fromBackingInt(@intCast(3)), context).?);
    try std.testing.expectEqual(false, graph.reachable(allocator, 4, zero, context).?);
    flags[1] = true;
    try graph.activate(allocator, one);
    try std.testing.expectEqual(true, graph.reachable(allocator, 4, two, context).?);
    flags[1] = false;
    graph.deactivate(one);
    try std.testing.expectEqual(false, graph.reachable(allocator, 4, two, context).?);
    flags[0] = true;
    try graph.activate(allocator, zero);
    graph.generation = std.math.maxInt(u32);
    try std.testing.expectEqual(true, graph.reachable(allocator, 4, two, context).?);
    try std.testing.expectEqual(@as(u32, 1), graph.generation);
}

test "speculative reference failures disable compression until the next document" {
    const allocator = std.testing.allocator;
    var graph: Graph = .{};
    defer graph.deinit(allocator);
    const zero: NodeId = @fromBackingInt(@intCast(0));
    const one: NodeId = @fromBackingInt(@intCast(1));
    const adjacency = [_][]const NodeId{ &.{one}, &.{} };
    const flags = [_]bool{ true, false };
    try std.testing.expectEqual(null, graph.reachable(allocator, 2, zero, TestContext{ .adjacency = &adjacency, .flags = &flags, .invalid = one }));
    try std.testing.expectEqual(null, graph.reachable(allocator, 2, one, TestContext{ .adjacency = &adjacency, .flags = &flags }));
    graph.reset();
    try std.testing.expectEqual(true, graph.reachable(allocator, 2, zero, TestContext{ .adjacency = &adjacency, .flags = &flags }).?);
}

test "long reference chains use explicit frames and deactivate the lowest component" {
    const allocator = std.testing.allocator;
    const count = 12000;
    const nodes = try allocator.alloc(NodeId, count);
    defer allocator.free(nodes);
    const adjacency = try allocator.alloc([]const NodeId, count);
    defer allocator.free(adjacency);
    const flags = try allocator.alloc(bool, count);
    defer allocator.free(flags);
    @memset(flags, false);
    for (nodes, 0..) |*node, i| node.* = @fromBackingInt(@intCast(i));
    for (adjacency, 0..) |*children, i| children.* = if (i + 1 == count) &.{} else nodes[i + 1 ..][0..1];
    flags[count - 1] = true;
    var graph: Graph = .{};
    defer graph.deinit(allocator);
    const context = TestContext{ .adjacency = adjacency, .flags = flags };
    try std.testing.expectEqual(true, graph.reachable(allocator, count, nodes[0], context).?);
    flags[count - 1] = false;
    graph.deactivate(nodes[count - 1]);
    try std.testing.expectEqual(false, graph.reachable(allocator, count, nodes[0], context).?);
    flags[0] = true;
    try graph.activate(allocator, nodes[0]);
    try std.testing.expectEqual(false, graph.reachable(allocator, count, nodes[count - 1], context).?);
    try std.testing.expectEqual(true, graph.reachable(allocator, count, nodes[0], context).?);
}

fn failingAllocations(allocator: Allocator) !void {
    const zero: NodeId = @fromBackingInt(@intCast(0));
    const one: NodeId = @fromBackingInt(@intCast(1));
    const two: NodeId = @fromBackingInt(@intCast(2));
    const adjacency = [_][]const NodeId{ &.{ one, two }, &.{zero}, &.{} };
    const flags = [_]bool{ false, false, true };
    var graph: Graph = .{};
    defer graph.deinit(allocator);
    const result = graph.reachable(allocator, 3, zero, TestContext{ .adjacency = &adjacency, .flags = &flags }) orelse return error.OutOfMemory;
    try std.testing.expect(result);
}

test "speculative allocation failures retain cleanly owned buffers" {
    try std.testing.checkAllAllocationFailures(std.testing.allocator, failingAllocations, .{});
}
