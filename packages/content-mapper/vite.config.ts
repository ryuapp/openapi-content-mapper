import { defineConfig } from "vite-plus";
import { $ } from "dax";
import { mkdirSync } from "node:fs";
import { join, parse } from "node:path";
import { API, formatDiagnostics } from "typescript/sync";

export default defineConfig({
  pack: {
    entry: ["src/mapper.ts"],
    format: "esm",
    platform: "node",
    fixedExtension: false,
    target: "esnext",
    tsconfig: "tsconfig.build.json",
    dts: false,
    deps: { neverBundle: ["../dist/core.wasm"] },
    plugins: [
      {
        name: "wasm-source-import",
        // Rolldown currently emits external source-phase imports as ordinary imports.
        renderChunk(code) {
          return code.replace(
            /import (?:source )?([\w$]+) from ['"]\.\.\/dist\/core\.wasm['"]/g,
            'import source $1 from "./core.wasm"',
          );
        },
      },
    ],
    hooks: {
      "build:before": async () => {
        mkdirSync("dist", { recursive: true });
        using api = new API();
        const config = api.parseConfigFile("tsconfig.build.json");
        if (config.errors.length) {
          throw new Error(formatDiagnostics(config.errors, api));
        }
        using program = api.createProgram(config.fileNames, {
          ...config.options,
          emitDeclarationOnly: true,
        });
        const result = program.emit();
        if (result.diagnostics.length) {
          throw new Error(formatDiagnostics(result.diagnostics, api));
        }
        await $`vp run build:wasm`;
      },
    },
    async onSuccess() {
      await $`vp pm pack --pack-destination dist`;
    },
  },
  run: {
    tasks: {
      build: "vp pack",
      "build:wasm": "mise exec -- zig build --prefix dist --prefix-exe-dir .",
      test: {
        command: ["vp run test:zig", "vp test", "vp test --typecheck.only"],
        dependsOn: ["build", "@openapi-content-mapper/fetch#build"],
      },
      "test:types": {
        command: "vp test --typecheck.only",
        dependsOn: ["build", "@openapi-content-mapper/fetch#build"],
      },
      "test:zig": [
        "mise exec -- zig test --dep scanner -Mroot=src/root_test.zig -Mscanner=src/scan.zig --cache-dir .zig-cache",
        "mise exec -- zig test src/scan.zig --cache-dir .zig-cache",
      ],
      typecheck: {
        command: [
          "tsc -p tsconfig.build.json --noEmit",
          "tsc -p tsconfig.json",
          "vp lint --type-check src vite.config.ts tests/types",
        ],
        dependsOn: ["build", "@openapi-content-mapper/fetch#build"],
      },
      check: {
        command: "vp check --no-fmt",
        dependsOn: ["test", "typecheck"],
      },
      lint: "vp lint --deny-warnings",
      format: ["vp format", "mise exec -- zig fmt build.zig src"],
      "format:check": ["vp format --check", "mise exec -- zig fmt --check build.zig src"],
    },
  },
  test: {
    include: ["tests/*_test.ts"],
    resolveSnapshotPath(testPath, extension) {
      const { dir, base } = parse(testPath);
      return join(dir, "snapshots", `${base}${extension}`);
    },
    pool: "forks",
    isolate: false,
    maxWorkers: 4,
    testTimeout: 20000,
    experimental: { viteModuleRunner: false, nodeLoader: false },
    typecheck: { include: ["tests/types/**/*_test.ts"], build: true },
  },
});
