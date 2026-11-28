import { assert, test } from "vite-plus/test";
import { copyFileSync, mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { API } from "typescript/async";

test(
  "TypeScript project service checks YAML imports and completes response properties",
  {
    timeout: 30000,
  },
  async () => {
    const dir = mkdtempSync(resolve("tests", ".project-service-"));
    let api;
    let snapshot;
    try {
      mkdirSync(join(dir, "node_modules"));
      const packageDir = join(dir, "node_modules", "openapi-content-mapper");
      symlinkSync(resolve("."), packageDir, "junction");
      copyFileSync(resolve("tests/fixtures/pets.yaml"), join(dir, "api.openapi.yaml"));
      writeFileSync(
        join(dir, "tsconfig.json"),
        JSON.stringify({
          compilerOptions: {
            strict: true,
            noEmit: true,
            module: "nodenext",
            moduleResolution: "nodenext",
            target: "es2022",
            skipLibCheck: true,
          },
          contentMappers: [{ package: "openapi-content-mapper", extensions: [".openapi.yaml"] }],
          include: ["consumer.ts"],
        }),
      );
      const file = join(dir, "consumer.ts");
      const content = `import type { paths } from './api.openapi.yaml';
declare const pet: paths['/pets/{id}']['get']['responses'][200]['content']['application/json'];
const name: string = pet.name;
// @ts-expect-error id is a string
const invalid: number = pet.id;
`;
      writeFileSync(file, content);
      api = new API({
        cwd: dir,
        runExternalCode: true,
      });
      snapshot = await api.createSnapshot({ openFiles: [file] });
      const project = await snapshot.getDefaultProjectForFile(file);
      assert.ok(project, "consumer must belong to a project");
      assert.ok(
        project.configFileName?.endsWith("tsconfig.json"),
        "consumer must load its configured project",
      );
      assert.deepStrictEqual(await project.program.getConfigFileParsingDiagnostics(), []);
      assert.deepStrictEqual(await project.program.getSyntacticDiagnostics(file), []);
      assert.deepStrictEqual(await project.program.getSemanticDiagnostics(file), []);
      const completions = await project.languageService.getCompletionsAtPosition(
        file,
        content.indexOf("pet.name") + "pet.".length,
      );
      const names =
        completions?.entries.map((entry) => entry.insertText ?? entry.filterText ?? entry.name) ??
        [];
      for (const property of ["id", "name", "age", "active", "species"]) {
        assert.ok(names.includes(property), `Missing completion ${property}: ${names.join(", ")}`);
      }
    } finally {
      await snapshot?.dispose();
      await api?.close();
      rmSync(dir, { recursive: true, force: true });
    }
  },
);
