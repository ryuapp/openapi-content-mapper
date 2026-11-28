import { defineConfig } from "vite-plus";

export default defineConfig({
  lint: {
    ignorePatterns: [
      "**/dist/**",
      "**/tests/.generated/**",
      "**/tests/snapshots/**",
      "**/thirdparty/snapshots/**",
      "website/**",
    ],
    options: { typeAware: true, denyWarnings: true },
    plugins: ["typescript", "unicorn", "oxc", "import", "promise"],
    categories: {
      correctness: "error",
      suspicious: "error",
      perf: "error",
    },
    rules: {
      curly: "error",
      eqeqeq: ["error", "smart"],
      "no-restricted-imports": [
        "error",
        {
          paths: [{ name: "node:test", message: "Use Vitest for TypeScript tests." }],
          patterns: [
            {
              regex: "^\\.{1,2}/.*\\.js$",
              message: "Use the .ts extension for relative TypeScript imports.",
            },
          ],
        },
      ],
      "no-restricted-globals": [
        "error",
        {
          globals: [
            { name: "process", message: "Import process from node:process." },
            { name: "Buffer", message: "Import Buffer from node:buffer." },
          ],
          checkGlobalObject: true,
          globalObjects: ["global"],
        },
      ],
      "typescript/no-explicit-any": "error",
      "typescript/no-floating-promises": "error",
      "typescript/no-misused-promises": "error",
    },
    overrides: [
      {
        files: ["**/tests/types/**/*_test.ts"],
        rules: { "no-loss-of-precision": "off" },
      },
    ],
  },
  fmt: {
    ignorePatterns: [
      "**/dist/**",
      "**/tests/.generated/**",
      "**/tests/snapshots/**",
      "**/tests/fixtures/**",
      "pnpm-lock.yaml",
      "**/thirdparty/**",
      "website/**",
    ],
  },
  run: {
    cache: false,
    tasks: {
      build: "vp run -r build",
      "build:wasm": "vp run openapi-content-mapper#build:wasm",
      test: "vp run -r test",
      "test:types": "vp run -r test:types",
      "test:zig": "vp run openapi-content-mapper#test:zig",
      "test:coverage": "vp run @openapi-content-mapper/fetch#test:coverage",
      typecheck: {
        command: "tsc -p tsconfig.json",
        dependsOn: ["openapi-content-mapper#typecheck", "@openapi-content-mapper/fetch#typecheck"],
      },
      check: {
        command: "tsc -p tsconfig.json",
        dependsOn: ["openapi-content-mapper#check", "@openapi-content-mapper/fetch#check"],
      },
      format: "vp run -r format",
      "format:check": "vp run -r format:check",
      lint: "vp run -r lint",
    },
  },
});
