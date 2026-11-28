test {
    _ = @import("yaml.zig");
    _ = @import("json.zig");
    _ = @import("json_pointer.zig");
    _ = @import("jsonc.zig");
    _ = @import("document.zig");
    _ = @import("equal.zig");
    _ = @import("hash.zig");
    _ = @import("projection.zig");
    _ = @import("reachability.zig");
    _ = @import("type_sharing.zig");
    _ = @import("rpc_wire.zig");
    _ = @import("incremental.zig");
    _ = @import("utf16_positions.zig");
}

test "JSON and YAML frontends retain the same document values" {
    const std = @import("std");
    const syntax = @import("document.zig");
    const json_source =
        \\{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Data":{"type":"object","required":["type","Type"],"properties":{"type":{"type":"string","const":"猫🐾"},"Type":{"type":"integer","default":42},"properties":{"type":["string","null"]}}},"Alias":{"$ref":"#/components/schemas/Data"}}}}
    ;
    const yaml_source =
        \\openapi: 3.1.0
        \\paths: {}
        \\components:
        \\  schemas:
        \\    Data: &data
        \\      type: object
        \\      required: [type, Type]
        \\      properties:
        \\        type: {type: string, const: '猫🐾'}
        \\        Type: {type: integer, default: 42}
        \\        properties: {type: [string, 'null']}
        \\    Alias: {$ref: '#/components/schemas/Data'}
    ;
    for ([_]bool{ false, true }) |is_yaml| {
        var arena = std.heap.ArenaAllocator.init(std.testing.allocator);
        defer arena.deinit();
        var tree = syntax.Document.init(arena.allocator(), std.testing.allocator);
        defer tree.releaseScratch();
        var offset: usize = 0;
        const root = if (is_yaml)
            try @import("yaml.zig").parseDocument(&tree, yaml_source, &offset)
        else
            try @import("json.zig").parse(&tree, json_source, &offset);
        const value = try tree.materialize(root, arena.allocator());
        const actual = try std.json.Stringify.valueAlloc(arena.allocator(), value, .{});
        try std.testing.expectEqualStrings(json_source, actual);
    }
}
