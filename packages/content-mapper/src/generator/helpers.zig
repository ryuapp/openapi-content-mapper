const syntax = @import("../document.zig");
const Generation = @import("../Generation.zig");
const ctx = @import("context.zig");
const writer = @import("writer.zig");

const NodeId = syntax.NodeId;
const TypeHelper = Generation.TypeHelper;
const DeferredContainer = Generation.DeferredContainer;

const gen = &ctx.gen;
const write = writer.write;

pub fn useTypeHelper(comptime helper: TypeHelper) !void {
    gen.used_type_helpers.insert(helper);
    try write(@tagName(helper) ++ "<");
}

pub fn writeTypeHelpers() !void {
    if (!gen.inline_common_types) try write(
        \\type __EmptyParameters = {
        \\  path?: never;
        \\  query?: never;
        \\  header?: never;
        \\  cookie?: never;
        \\};
        \\type __ResponseHeaders = {
        \\  [name: string]: unknown;
        \\};
        \\
    );
    if (!gen.inline_common_types or gen.used_type_helpers.contains(.__RequiredOnObjects)) try write(
        \\type __RequiredOnObjects<T, K extends PropertyKey> =
        \\  T extends readonly unknown[]
        \\    ? T
        \\    : T extends object
        \\      ? T & { [P in keyof T as P extends K ? P : never]-?: Exclude<T[P], undefined> }
        \\      : T;
        \\
    );
    if (!gen.inline_common_types or gen.used_type_helpers.contains(.__Discriminated)) try write(
        \\type __DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
        \\
    );
    if (!gen.inline_common_types or gen.used_type_helpers.contains(.__OmitDiscriminator)) try write(
        \\type __OmitDiscriminator<T, K extends PropertyKey> =
        \\  T extends readonly unknown[]
        \\    ? T
        \\    : T extends object
        \\      ? Omit<T, K>
        \\      : T;
        \\
    );
    if (!gen.inline_common_types or gen.used_type_helpers.contains(.__Discriminated)) try write(
        \\type __Discriminated<T, K extends PropertyKey, V> =
        \\  T extends readonly unknown[]
        \\    ? T
        \\    : T extends object
        \\      ? __DistributiveOmit<T, K> & { [P in K]: V }
        \\      : T;
        \\
        \\
    );
}

pub fn writeObjectHelpers() !void {
    if (gen.uses_at_least_one_key) try write("type __AtLeastOneKey<K extends string> = { [P in K]: Record<P, NonNullable<unknown> | null> }[K];\n");
    if (gen.uses_only_object_keys) try write(
        "type __OnlyObjectKeys<T, K extends string> = T extends readonly unknown[] ? T : T extends object ? " ++
            "Pick<T, Extract<K, keyof T>> & Record<Exclude<K, keyof T>, unknown> & Partial<Record<string extends keyof T ? never : Exclude<keyof T, K>, never>> : T;\n",
    );
    if (gen.uses_nonempty_object) try write(
        "declare const __nonEmptyObject: unique symbol;\n" ++
            "type NonEmptyObject<T extends object> = keyof T extends never ? never : T & { readonly [__nonEmptyObject]: never };\n",
    );
}

pub fn containerName(value: NodeId, kind: @FieldType(DeferredContainer, "kind")) ![]const u8 {
    // Indexed-access recursion inside Array/Record/tuple properties is eager
    // in TypeScript. A separate declaration keeps these containers lazy.
    const defaults = (kind != .bounded_array and kind != .array_item) or gen.defaults_required;
    for (gen.deferred_containers.items) |existing| {
        if (existing.kind == kind and existing.schema == value and existing.defaults == defaults) return existing.name;
    }
    const prefix = if (kind == .array_item) "__ArrayItem" else "__Container";
    const name = try ctx.arena.allocator().print("{s}{d}", .{ prefix, gen.deferred_containers.items.len });
    try gen.deferred_containers.append(ctx.arena.allocator(), .{ .name = name, .schema = value, .kind = kind, .defaults = defaults });
    return name;
}

pub fn deferredContainer(value: NodeId, kind: @FieldType(DeferredContainer, "kind")) !void {
    try write(try containerName(value, kind));
}
