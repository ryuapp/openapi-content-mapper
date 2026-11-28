import { assertTypes } from "./generated-types.ts";
import process from "node:process";
import { assert, expect, test } from "vite-plus/test";
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { openProject } from "../src/references.ts";
import { transform } from "../src/mapper.ts";

const source = `openapi: 3.1.0
paths: {}
components:
  schemas:
    Pet: {$ref: './models/pet.yaml#/Pet'}
`;

test("projects without external references require no options or filesystem writes", () => {
  const dir = resolve("tests/fixtures/reference-project");
  const configFileName = join(dir, "project/tsconfig.json");
  const before = readdirSync(dir, { recursive: true });
  const first = openProject({ configFileName });
  const second = openProject({ configFileName, options: { referenceFiles: [] } });
  assert.deepStrictEqual(first.result, second.result);
  assert.deepStrictEqual(first.result.watchedFiles, []);
  assert.deepStrictEqual(first.result.optionDiagnostics, []);
  assert.strictEqual(first.project.documents.size, 0);
  assert.strictEqual(
    transform("openapi: 3.1.0\npaths: {}\n", join(dir, "api.openapi.yaml"), first.project)
      .diagnostics,
    undefined,
  );
  assert.deepStrictEqual(readdirSync(dir, { recursive: true }), before);
});

test("registered local references resolve transitively and are watched directly", () => {
  const dir = resolve("tests/fixtures/reference-project");
  const files = ["models/pet.yaml", "id.yaml"];
  const before = readdirSync(dir, { recursive: true });
  const { project, result } = openProject({
    configFileName: join(dir, "tsconfig.json"),
    options: { referenceFiles: files },
  });
  const generated = transform(source, join(dir, "api.openapi.yaml"), project);
  assert.strictEqual(generated.diagnostics, undefined, JSON.stringify(generated.diagnostics));
  expect(generated.text).toMatchSnapshot("generated");
  assert.deepStrictEqual(
    result.watchedFiles,
    files.map((file) => join(dir, file)),
  );
  assert.strictEqual(project.documents.size, 2);
  assert.deepStrictEqual(readdirSync(dir, { recursive: true }), before);
});

test("existing external files must be explicitly registered", () => {
  const dir = resolve("tests/fixtures/reference-project");
  const { project } = openProject({ configFileName: join(dir, "tsconfig.json") });
  const generated = transform(source, join(dir, "api.openapi.yaml"), project);
  assert.strictEqual(
    generated.diagnostics[0].messageText,
    `In ${join(dir, "api.openapi.yaml")}, reference "./models/pet.yaml#/Pet": External reference is not registered in referenceFiles: ${join(dir, "models/pet.yaml")}`,
  );
  assert.strictEqual(project.documents.size, 0);
});

test("shared reference parsing follows snapshots and unsaved source contents", () => {
  const path = resolve("tests/models.openapi.yaml");
  const key = process.platform === "win32" ? path.toLowerCase() : path;
  const document = { path, content: "Model: {type: string}\n" };
  const project = { invalid: false, documents: new Map([[key, document]]) };
  const entry =
    "openapi: 3.1.0\ncomponents:\n  schemas:\n    Model: {$ref: './models.openapi.yaml#/Model'}\n";
  const generate = () => transform(entry, resolve("tests/api.openapi.yaml"), project);
  assertTypes(generate().text, { 'api.components["schemas"]["Model"]': "string" });
  const modelType = 'api.__rootModels.Model["required"]';
  assertTypes(transform(document.content, path, project, true, true).text, {
    [modelType]: "string",
  });
  document.content = "Model: {type: integer}\n";
  assertTypes(generate().text, { 'api.components["schemas"]["Model"]': "number" });
  assertTypes(transform("Model: {type: boolean}\n", path, project, true, true).text, {
    [modelType]: "boolean",
  });
  assertTypes(generate().text, { 'api.components["schemas"]["Model"]': "number" });
  project.documents.set(key, { path, content: "Model: {type: boolean}\n" });
  assertTypes(generate().text, { 'api.components["schemas"]["Model"]': "boolean" });
});

test("module validation retains referenced errors and recovers on the next request", () => {
  const path = resolve("tests/models.openapi.yaml");
  const key = process.platform === "win32" ? path.toLowerCase() : path;
  const document = { path, content: "Model: {type: invalid}\n" };
  const project = { invalid: false, documents: new Map([[key, document]]) };
  const entry =
    "openapi: 3.1.0\ncomponents:\n  schemas:\n    Model: {$ref: './models.openapi.yaml#/Model'}\n";
  const generate = () => transform(entry, resolve("tests/api.openapi.yaml"), project, true, true);
  assert.strictEqual(generate().diagnostics?.[0].code, 1002);
  document.content = "Model: {type: string}\n";
  const result = generate();
  assert.strictEqual(result.diagnostics, undefined);
  expect(result.text).toMatchSnapshot("result");
  const module = transform(document.content, path, project, true, true);
  assert.strictEqual(module.diagnostics, undefined);
  expect(module.text).toMatchSnapshot("module");
});

test("bundled mappings preserve reordered numeric keys and removed URI identifiers", () => {
  const document = `openapi: 3.1.0
components:
  schemas:
    Record:
      $id: record.openapi.yaml
      type: object
      properties:
        '20': {type: string}
        '10': {type: integer}
        first: {type: string}
    Other:
      type: object
      properties:
        first: {type: boolean}
paths:
  /records:
    get:
      responses:
        default:
          description: fallback
          content:
            application/json:
              schema: {type: object, properties: {atDefault: {type: string}}}
        '200':
          description: success
          content:
            application/json:
              schema: {type: object, properties: {atSuccess: {type: integer}}}
`;
  const result = transform(document, resolve("tests/api.openapi.yaml"), undefined, true);
  assert.strictEqual(result.diagnostics, undefined);
  for (const token of ["Record", "Other", "20", "10", "default", "atDefault", "atSuccess"]) {
    assert.ok(
      result.mappings?.some(
        ([start, length, original, originalLength]) =>
          document.slice(original, original + originalLength) === token &&
          result.text.slice(start, start + length).replaceAll('"', "") === token,
      ),
      token,
    );
  }
  const originals = result.mappings
    ?.filter(([start, length]) => result.text.slice(start, start + length) === "first")
    .map(([, , original]) => original);
  assert.ok(originals?.includes(document.indexOf("first:")));
  assert.ok(originals?.includes(document.lastIndexOf("first:")));
});
