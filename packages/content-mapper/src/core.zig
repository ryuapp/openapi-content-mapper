const std = @import("std");
const syntax = @import("document.zig");
const json = @import("json.zig");
const jsonc = @import("jsonc.zig");
const yaml = @import("yaml.zig");
const io = &@import("wasm_io.zig").buffers;
const ctx = @import("generator/context.zig");
const declarations = @import("generator/declarations.zig");
const modules = @import("generator/modules.zig");
const refs = @import("generator/refs.zig");
const scalars = @import("generator/scalars.zig");
const writer = @import("generator/writer.zig");

const retained_arena_limit = 16 * 1024 * 1024;
const NodeId = syntax.NodeId;
const OutputFormat = @import("type_layout.zig").Format;

const field = ctx.field;
const string = ctx.string;
const write = writer.write;

fn parseInput(len: usize, format: u32) ?NodeId {
    defer ctx.tree.releaseScratch();
    if (len > io.input.len) {
        io.last_error_name = "InputAllocationFailed";
        return null;
    }
    if (format == 1) {
        const value = yaml.parseDocument(&ctx.tree, io.input[0..len], &io.last_error_offset) catch |err| {
            io.last_error_name = @errorName(err);
            return null;
        };
        io.last_error_offset = 0;
        return value;
    }
    const parsed = if (format == 2)
        jsonc.parse(&ctx.tree, io.input[0..len], &io.last_error_offset)
    else
        json.parse(&ctx.tree, io.input[0..len], &io.last_error_offset);
    return parsed catch |err| {
        io.last_error_name = @errorName(err);
        return null;
    };
}

export fn transform(len: usize, format: u32, inline_types: bool) u32 {
    return transformDocument(len, format, .types, inline_types, .typescript);
}

export fn transform_navigation(len: usize, format: u32, inline_types: bool) u32 {
    return transformDocument(len, format, .navigation, inline_types, .typescript);
}

export fn transform_modules(len: usize, format: u32, inline_types: bool) u32 {
    return transformDocument(len, format, .modules, inline_types, .typescript);
}

export fn transform_rpc(len: usize, format: u32, inline_types: bool, utf16: bool) usize {
    if (transformDocument(len, format, .navigation, inline_types, if (utf16) .rpc_utf16 else .rpc_utf8) != 0) return 0;
    return io.rpc_length;
}

fn transformDocument(len: usize, format: u32, mode: ctx.RenderMode, inline_types: bool, output_format: OutputFormat) u32 {
    beginDocument(len, mode);
    defer ctx.tree.releaseTables();
    beginGeneration(inline_types);
    if (mode == .navigation and format == 1 and len <= io.input.len and len >= 1024 * 1024 and len <= 32 * 1024 * 1024) {
        const bytes = io.input[0..len];
        if (ctx.snapshot.previous_len != 0 and ctx.snapshot.inline_types != inline_types) ctx.snapshot.discard();
        if (ctx.snapshot.replay(bytes, &io.output, &io.spans, &io.span_roles, &ctx.gen.shared_types, ctx.allocator, scalars.scalarType) catch false) {
            return renderTypes(output_format);
        }
        io.clearOutput();
        ctx.gen.shared_types.blocks.clearRetainingCapacity();
        ctx.snapshot.consider(bytes);
        ctx.snapshot.inline_types = inline_types;
        ctx.tree.track_scalar_reads = ctx.snapshot.recording;
    } else if (ctx.snapshot.previous_len != 0) {
        ctx.snapshot.discard();
    }
    defer ctx.snapshot.recording = false;
    const root = parseInput(len, format) orelse return 1;
    ctx.snapshot.recording = ctx.tree.track_scalar_reads;
    ctx.gen.document = root;
    if (refs.requiresUriResolution(root)) return 3;
    if (mode == .modules and string(field(root, "openapi")) != null) {
        // Validate the same parsed tree without producing and transferring a
        // discarded TypeScript document. Fragment modules are checked when
        // the entry document traverses their references.
        ctx.render_mode = .check;
        defer ctx.render_mode = mode;
        declarations.generate(root) catch |err| {
            io.last_error_name = @errorName(err);
            return 2;
        };
        beginGeneration(inline_types);
        ctx.gen.document = root;
    }
    if (mode == .modules) modules.prepareModules(root) catch |err| {
        io.last_error_name = @errorName(err);
        return 2;
    };
    declarations.generate(root) catch |err| {
        io.last_error_name = @errorName(err);
        return 2;
    };
    if (ctx.snapshot.recording) ctx.snapshot.save(&ctx.tree, io.output.items, io.spans.items, io.span_roles.items, &ctx.gen.shared_types) catch {};
    return renderTypes(output_format);
}

fn renderTypes(output_format: OutputFormat) u32 {
    if (ctx.gen.inline_common_types) ctx.gen.shared_types.blocks.clearRetainingCapacity();
    if (output_format == .rpc_utf16) @import("wasm_io.zig").convertOffsets(false) catch return 2;
    var reply = std.ArrayList(u8).fromOwnedSlice(io.input);
    defer if (output_format != .typescript) {
        io.input = reply.items.ptr[0..reply.capacity];
        io.rpc_length = reply.items.len;
    };
    const scratch = if (output_format == .typescript) &io.shared_output else &reply;
    ctx.gen.shared_types.emit(output_format, &io.output, &io.spans, &io.span_roles, scratch, ctx.allocator) catch |err| {
        io.last_error_name = @errorName(err);
        return 2;
    };
    return 0;
}

fn beginDocument(len: usize, mode: ctx.RenderMode) void {
    io.begin(len);
    ctx.render_mode = mode;
    // Reuse ordinary documents without compacting a huge arena into a large
    // first chunk, which inflates every subsequent arena growth allocation.
    _ = ctx.arena.reset(if (ctx.arena.queryCapacity() <= retained_arena_limit) .retain_capacity else .free_all);
    ctx.tree = syntax.Document.init(ctx.arena.allocator(), ctx.allocator);
    ctx.tree.table_allocator = ctx.allocator;
}

fn beginGeneration(inline_types: bool) void {
    ctx.gen = .init(&ctx.tree, ctx.arena.allocator(), refs.lookupRef, refs.lookupNode, refs.patchedSchema, inline_types);
    refs.walk.reset();
}

fn writeJson(value: NodeId, depth: usize) anyerror!void {
    if (depth > 100) return error.Unsupported;
    switch (ctx.tree.value(value)) {
        .object => |object| {
            try write("{");
            var it = object.iterator();
            var first = true;
            while (it.next()) |entry| {
                if (!first) try write(",");
                first = false;
                try writer.quoted(entry.key_ptr.*);
                try write(":");
                try writeJson(entry.value_ptr.*, depth + 1);
            }
            try write("}");
        },
        .array => |array| {
            try write("[");
            for (array.items, 0..) |item, i| {
                if (i != 0) try write(",");
                try writeJson(item, depth + 1);
            }
            try write("]");
        },
        .string => |s| try writer.quoted(s),
        else => try write(try std.json.Stringify.valueAlloc(ctx.arena.allocator(), ctx.tree.materialize(value, ctx.arena.allocator()) catch return error.OutOfMemory, .{})),
    }
}

export fn parse_document(len: usize, format: u32) u32 {
    return serializeDocument(len, format, .document);
}

// Entry mode preserves key types and repeated keys during JSON serialization.
export fn parse_yaml_stream(len: usize, mapping_entries: u32) u32 {
    return if (mapping_entries == 0) serializeDocument(len, 1, .stream) else serializeDocument(len, 1, .entries);
}

const Serialization = enum { document, stream, entries };

fn parseYamlStream(len: usize, comptime preserve_entries: bool) ?NodeId {
    defer ctx.tree.releaseScratch();
    if (len > io.input.len) {
        io.last_error_name = "InputAllocationFailed";
        return null;
    }
    const root = yaml.parseStream(&ctx.tree, io.input[0..len], &io.last_error_offset, preserve_entries) catch |err| {
        io.last_error_name = @errorName(err);
        return null;
    };
    io.last_error_offset = 0;
    return root;
}

fn serializeDocument(len: usize, format: u32, comptime mode: Serialization) u32 {
    beginDocument(len, .json);
    defer ctx.tree.releaseTables();
    const root = (if (mode == .document) parseInput(len, format) else parseYamlStream(len, mode == .entries)) orelse return 1;
    writeJson(root, 0) catch {
        io.clearOutput();
        const serialized = std.json.Stringify.valueAlloc(ctx.arena.allocator(), ctx.tree.materialize(root, ctx.arena.allocator()) catch return 1, .{}) catch return 1;
        write(serialized) catch return 1;
    };
    return 0;
}
