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
    if (b.option(bool, "wasm-opt", "Optimize the packaged Wasm with Binaryen") orelse false) {
        const opt = b.addSystemCommand(&.{"wasm-opt"});
        opt.addFileArg(core.getEmittedBin());
        opt.addArgs(&.{
            "-O3",
            "--enable-simd",
            "--enable-sign-ext",
            "--enable-bulk-memory",
            "--enable-nontrapping-float-to-int",
            "-o",
        });
        const wasm = opt.addOutputFileArg("core.wasm");
        b.getInstallStep().dependOn(&b.addInstallBinFile(wasm, "core.wasm").step);
    } else {
        b.installArtifact(core);
    }
}
