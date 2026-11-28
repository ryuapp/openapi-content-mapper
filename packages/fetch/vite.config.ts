import { defineConfig } from "vite-plus";

export default defineConfig({
  run: {
    tasks: {
      build: ["tsc -p tsconfig.build.json", "vp pm pack --pack-destination dist"],
      test: {
        command: "vp test --coverage",
        dependsOn: ["test:types"],
      },
      "test:types": {
        command: "tsc -p tsconfig.test.json --runExternalCode",
        dependsOn: ["build", "openapi-content-mapper#build"],
      },
      "test:coverage": { command: "vp test --coverage", dependsOn: ["build"] },
      typecheck: {
        command: [
          "tsc -p tsconfig.build.json --noEmit",
          "tsc -p tsconfig.json",
          "vp lint --type-check src/client.ts src/client-type.ts src/path.ts src/query.ts src/body.ts src/headers.ts src/cookie.ts src/scalar.ts vite.config.ts",
        ],
        dependsOn: ["test:types"],
      },
      check: { command: "vp check --no-fmt", dependsOn: ["test", "typecheck"] },
      lint: "vp lint --deny-warnings",
      format: "vp format",
      "format:check": "vp format --check",
    },
  },
  test: {
    include: ["src/*_test.ts"],
    exclude: ["src/*_type_test.ts"],
    pool: "forks",
    isolate: false,
    experimental: { viteModuleRunner: false, nodeLoader: false },
    coverage: {
      provider: "v8",
      include: ["src/**/*.ts"],
      exclude: ["src/**/*_test.ts"],
      reportsDirectory: ".generated/coverage",
      reporter: ["text", "html", "json-summary"],
      thresholds: { 100: true },
    },
  },
});
