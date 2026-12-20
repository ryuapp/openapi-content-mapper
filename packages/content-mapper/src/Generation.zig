const std = @import("std");
const syntax = @import("document.zig");
const hashes = @import("hash.zig");
const projection = @import("projection.zig");
const unevaluated = @import("unevaluated.zig");
const Sharing = @import("type_sharing.zig").Sharing;
const NodeId = syntax.NodeId;
const Generation = @This();

pub const TypeHelper = enum { __RequiredOnObjects, __OmitDiscriminator, __Discriminated };
pub const PathItemOwner = struct { category: enum { paths, webhooks, pathItems }, name: []const u8 };
pub const DeferredContainer = struct {
    name: []const u8,
    schema: NodeId,
    kind: enum { array, tuple, bounded_array, dictionary, array_item },
    defaults: bool,
};
pub const ModuleKind = enum { schemas, optionalSchemas, responses, parameters, headers, requestBodies, pathItems, mediaTypes, optionalMediaTypes };
pub const ModuleNode = struct { node: NodeId, pointer: []const u8, owner: ?[]const u8, origin: ?syntax.Origin };
pub const DiscriminatorMappings = hashes.IntMap(NodeId, std.ArrayList([]const u8));
const DiscriminatorTarget = struct { schema: NodeId, properties: hashes.StringMap(void) };

document: NodeId = .null_value,
inline_common_types: bool,
openapi_30: bool = false,
legacy_discriminator: bool = false,
defaults_required: bool = true,
schema_direction: ?projection.Mode = null,
path_item_owner: ?PathItemOwner = null,

shared_types: Sharing,
used_type_helpers: std.EnumSet(TypeHelper) = .empty,
uses_nonempty_object: bool = false,
uses_at_least_one_key: bool = false,
uses_only_object_keys: bool = false,
deferred_containers: std.ArrayList(DeferredContainer) = .empty,

projections: projection.Projection,
unevaluated_properties: unevaluated.Unevaluated,
reference_targets: hashes.ArrayStringMap(NodeId) = .empty,
external_schemas: std.ArrayList(NodeId) = .empty,
external_schema_indices: hashes.StringMap(usize),
discriminator_targets: hashes.IntMap(NodeId, DiscriminatorTarget),
discriminator_mapping_values: hashes.IntMap(NodeId, DiscriminatorMappings),
inherited_discriminators: hashes.IntMap(NodeId, ?NodeId),
intersection_required: hashes.IntMap(NodeId, ?NodeId),
literal_exclusions: hashes.IntMap(NodeId, []const NodeId),
has_literal_exclusions: bool = false,

module_nodes: std.ArrayList(ModuleNode) = .empty,
module_locations: hashes.IntMap(NodeId, usize),
module_exports: bool = false,
module_fragment: bool = false,
emitting_module_schema: ?NodeId = null,
emitting_module_kind: ?ModuleKind = null,
module_defaults: hashes.IntMap(NodeId, bool),
module_imports: NodeId = .empty_object,
module_import_usage: hashes.StringMap(void),

pub fn init(
    tree: *syntax.Document,
    allocator: std.mem.Allocator,
    lookup: *const fn ([]const u8) anyerror!NodeId,
    lookup_node: *const fn (NodeId) anyerror!NodeId,
    patched: *const fn (NodeId) NodeId,
    inline_types: bool,
) Generation {
    return .{
        .inline_common_types = inline_types,
        .shared_types = .init(allocator),
        .projections = .init(tree, allocator, lookup, patched),
        .unevaluated_properties = .init(tree, allocator, lookup_node),
        .external_schema_indices = .init(allocator),
        .discriminator_targets = .init(allocator),
        .discriminator_mapping_values = .init(allocator),
        .inherited_discriminators = .init(allocator),
        .intersection_required = .init(allocator),
        .literal_exclusions = .init(allocator),
        .module_locations = .init(allocator),
        .module_defaults = .init(allocator),
        .module_import_usage = .init(allocator),
    };
}
