const std = @import("std");

pub fn build(b: *std.Build) void {
    const core = b.addExecutable(.{
        .name = "core",
        .root_module = b.createModule(.{
            .root_source_file = b.path("src/core.zig"),
            .target = b.resolveTargetQuery(.{
                .cpu_arch = .wasm32,
                .os_tag = .freestanding,
                .cpu_model = .baseline,
                .cpu_features_add = std.Target.wasm.featureSet(&.{.simd128}),
            }),
            .optimize = .ReleaseFast,
            .strip = true,
        }),
    });
    core.root_module.addAnonymousImport("scanner", .{ .root_source_file = b.path("src/scan.zig") });
    core.entry = .disabled;
    core.rdynamic = true;
    b.installArtifact(core);
}
