import { assert, expect, test } from "vite-plus/test";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { transform } from "../src/mapper.ts";
import { bundle, openProject } from "../src/references.ts";
import { fixtureProject } from "./fixture-projects.ts";
import { checkSources } from "./compiler.ts";

test("every fixture emits valid, non-overlapping UTF-16 span mappings", () => {
  const directory = resolve("tests/fixtures");
  for (const file of readdirSync(directory).filter((name) => name.endsWith(".yaml"))) {
    const path = join(directory, file);
    const source = readFileSync(path, "utf8");
    const result = transform(source, path, fixtureProject(file));
    assert.strictEqual(
      result.diagnostics,
      undefined,
      `${file}: ${JSON.stringify(result.diagnostics)}`,
    );
    const sorted = result.mappings.toSorted((a, b) => a[0] - b[0]);
    let previousEnd = 0;
    for (const [start, length, original, originalLength, kind, features] of sorted) {
      assert.ok(
        [start, length, original, originalLength, kind, features].every(Number.isSafeInteger),
        file,
      );
      assert.ok(start >= previousEnd && length > 0 && start + length <= result.text.length, file);
      assert.ok(
        original >= 0 && originalLength > 0 && original + originalLength <= source.length,
        file,
      );
      assert.strictEqual(kind, 1, file);
      assert.strictEqual(features, 249, file);
      previousEnd = start + length;
    }
  }
});

test("repeated external references retain each root source position", () => {
  const path = resolve("tests/fixtures/repeated-external.yaml");
  const source = readFileSync(path, "utf8");
  const result = transform(source, path, fixtureProject("repeated-external.yaml"));
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  for (const pathName of ["/alpha", "/beta"]) {
    const original = source.indexOf(pathName);
    assert.ok(
      result.mappings.some(
        ([start, length, position, sourceLength]) =>
          result.text.slice(start, start + length) === JSON.stringify(pathName) &&
          position === original &&
          sourceLength === pathName.length,
      ),
    );
  }
  const reference = "./references/user.yaml#category";
  const registryStart = result.text.indexOf("interface __externalSchemas");
  assert.notStrictEqual(registryStart, -1);
  const mappedReferences = result.mappings
    .filter(
      ([start, , position, length]) =>
        start < registryStart && source.slice(position, position + length) === reference,
    )
    .map(([, , position]) => position);
  assert.deepStrictEqual(mappedReferences, [
    source.indexOf(reference),
    source.lastIndexOf(reference),
  ]);
});

test("escaped external pointers map back to their original references", () => {
  const path = resolve("tests/fixtures/pointer-external.yaml");
  const source = readFileSync(path, "utf8");
  const result = transform(source, path, fixtureProject("pointer-external.yaml"));
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  for (const ref of [
    "./references/pointer.yaml#/definitions/name~1with~0tilde",
    "./references/pointer.yaml#/definitions/%E7%8C%AB%20name",
  ]) {
    const position = source.indexOf(ref);
    assert.notStrictEqual(position, -1);
    assert.ok(
      result.mappings.some(
        ([start, length, original, originalLength]) =>
          result.text.slice(start, start + length) ===
            JSON.stringify(
              ref.replace("./references/pointer.yaml#", "#/x-openapi-content-mapper-documents/0"),
            ) &&
          original === position &&
          originalLength === ref.length,
      ),
    );
  }
});

test("reused reference projections map to one original span without overlapping", () => {
  const path = resolve("tests/fixtures/external.yaml");
  const source = readFileSync(path, "utf8");
  const result = transform(source, path, fixtureProject("external.yaml"));
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  const reference = "./references/user.yaml#/ArrayOrObject";
  const sourcePosition = source.indexOf(reference);
  const registryStart = result.text.indexOf("interface __externalSchemas");
  const projections = result.mappings.filter(
    ([start, , original, length]) =>
      start < registryStart && original === sourcePosition && length === reference.length,
  );
  assert.ok(projections.length >= 2, JSON.stringify(projections));
  for (const [start, length] of projections) {
    assert.strictEqual(
      result.text.slice(start, start + length),
      '"#/x-openapi-content-mapper-documents/1/ArrayOrObject"',
    );
  }
  const sorted = result.mappings.toSorted((a, b) => a[0] - b[0]);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i - 1][0] + sorted[i - 1][1] <= sorted[i][0]);
  }
});

test("JSON numeric literals outside the signed 64-bit range can be generated", () => {
  const source =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Huge":{"const":123456789012345678901234567890},"Values":{"enum":[-123456789012345678901234567890,123456789012345678901234567890]}}}}';
  const result = transform(source, "large-number.json");
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});

test("missing local references point to their YAML and JSON source strings", () => {
  const ref = "#/components/schemas/Missing";
  const yaml = `openapi: 3.1.0\ninfo: {title: 🐈, version: '1'}\npaths: {}\ncomponents:\n  schemas:\n    Ref: {$ref: '${ref}'}\n`;
  const json = JSON.stringify({
    openapi: "3.1.0",
    info: { title: "🐈", version: "1" },
    paths: {},
    components: { schemas: { Ref: { $ref: ref } } },
  });
  for (const [file, source] of [
    ["api.yaml", yaml],
    ["api.json", json],
  ]) {
    const result = transform(source, file);
    assert.strictEqual(result.diagnostics?.[0].code, 1002);
    assert.strictEqual(result.diagnostics[0].start, source.indexOf(ref));
  }
});

test("cyclic reference-only chains report the reference instead of exhausting the depth limit", () => {
  const schemaSource = `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    A: {$ref: '#/components/schemas/B'}\n    B: {$ref: '#/components/schemas/A'}\n`;
  const pathSource = `openapi: 3.1.0\npaths:\n  /test: {$ref: '#/components/pathItems/A'}\ncomponents:\n  pathItems:\n    A: {$ref: '#/components/pathItems/B'}\n    B: {$ref: '#/components/pathItems/A'}\n`;
  for (const source of [schemaSource, pathSource]) {
    const result = transform(source, "api.yaml");
    assert.strictEqual(
      result.diagnostics[0].messageText,
      "Invalid or unsupported OpenAPI construct (CyclicReference).",
    );
    assert.ok(source.slice(result.diagnostics[0].start).startsWith("#/components/"));
  }
});

test("long acyclic schema reference chains resolve without an arbitrary 100-reference limit", () => {
  const schemas = {};
  for (let i = 0; i < 120; i++) {
    schemas[`S${i}`] = { $ref: `#/components/schemas/S${i + 1}` };
  }
  schemas.S120 = { type: "string" };
  const source = JSON.stringify({ openapi: "3.1.0", paths: {}, components: { schemas } });
  const result = transform(source, "api.json");
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  const aliases = result.text
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => /^"S\d+":/.test(line));
  assert.deepStrictEqual(aliases, [
    ...Array.from({ length: 120 }, (_, i) => `"S${i}": components["schemas"]["S${i + 1}"];`),
    '"S120": string;',
  ]);
});

const operation = (type) => ({
  responses: {
    200: { description: "OK", content: { "application/json": { schema: { type } } } },
  },
});
test("long path item reference chains retain overrides and inherited operations", () => {
  const pathItems = {};

  for (let i = 0; i < 120; i++) {
    pathItems[`S${i}`] = { $ref: `#/components/pathItems/S${i + 1}` };
  }
  pathItems.S0.get = operation("boolean");
  pathItems.S60.post = operation("integer");
  pathItems.S120 = { get: operation("string") };
  const source = JSON.stringify({
    openapi: "3.1.0",
    paths: { "/long": { $ref: "#/components/pathItems/S0" } },
    components: { pathItems },
  });
  const result = transform(source, "api.json");
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  const checked = checkSources({
    "types.ts":
      result.text +
      `
type Get = paths['/long']['get']['responses'][200]['content']['application/json'];
type Post = paths['/long']['post']['responses'][200]['content']['application/json'];
const get: Get = true;
const post: Post = 1;
// @ts-expect-error The first path item overrides the inherited string response.
const invalidGet: Get = 'wrong';
// @ts-expect-error The intermediate path item's numeric response remains intact.
const invalidPost: Post = 'wrong';
`,
  });
  assert.strictEqual(checked.diagnostics.length, 0, checked.output);
});

test("reference-only cycles across external files report the original reference", () => {
  const dir = resolve("tests/fixtures/reference-project/cycle");
  const first = join(dir, "first.yaml");
  const second = join(dir, "second.yaml");
  const { project } = openProject({
    configFileName: join(dir, "tsconfig.json"),
    options: { referenceFiles: ["first.yaml", "second.yaml"] },
  });
  const source =
    "openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {$ref: './first.yaml#/Value'}\n";
  const result = transform(source, join(dir, "api.openapi.yaml"), project);
  assert.include(
    [
      `Invalid or unsupported OpenAPI construct (CyclicReference). In ${first}, reference "./second.yaml#/Value".`,
      `Invalid or unsupported OpenAPI construct (CyclicReference). In ${second}, reference "./first.yaml#/Value".`,
    ],
    result.diagnostics[0].messageText,
  );
});

test("malformed and unregistered references point to their source when unambiguous", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.yaml");
  for (const ref of ["#/components/schemas/%ZZ", "./references/missing.yaml#/Value"]) {
    const source = `openapi: 3.1.0\ninfo: {title: 🐈, version: '1'}\npaths: {}\ncomponents:\n  schemas:\n    Ref: {$ref: '${ref}'}\n`;
    const result = transform(source, file, project);
    assert.ok(result.diagnostics);
    assert.strictEqual(result.diagnostics[0].start, source.indexOf(ref));
    if (ref.startsWith("#")) {
      const direct = transform(source, file);
      assert.strictEqual(direct.diagnostics[0].start, source.indexOf(ref));
    }
  }
  const repeated =
    "openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    A: {$ref: './missing.yaml'}\n    B: {$ref: './missing.yaml'}\n";
  assert.strictEqual(transform(repeated, file, project).diagnostics[0].start, 0);
});

test("missing root references retain their positions when external files are bundled", () => {
  const project = fixtureProject("external.yaml");
  const ref = "#/components/schemas/Missing";
  const yaml = `openapi: 3.1.0\ninfo: {title: 🐈, version: '1'}\npaths: {}\ncomponents:\n  schemas:\n    Bad: {$ref: '${ref}'}\n    User: {$ref: './references/user.yaml#category'}\n`;
  const json = JSON.stringify({
    openapi: "3.1.0",
    info: { title: "🐈", version: "1" },
    paths: {},
    components: {
      schemas: { Bad: { $ref: ref }, User: { $ref: "./references/user.yaml#category" } },
    },
  });
  for (const [file, source] of [
    ["external.yaml", yaml],
    ["external.json", json],
  ]) {
    const result = transform(source, resolve("tests/fixtures", file), project);
    assert.strictEqual(result.diagnostics?.[0].code, 1002);
    assert.strictEqual(result.diagnostics[0].start, source.indexOf(ref));
  }
});

test("source mappings include quoted TypeScript names and disable edits", () => {
  const source =
    "openapi: 3.1.0\ninfo: {title: 🐈, version: one}\npaths:\n  /pets:\n    get:\n      responses:\n        200:\n          description: ok\n          content:\n            application/json:\n              schema:\n                type: object\n                properties:\n                  猫🐈: {type: string}\n";
  const result = transform(source, "test.openapi.yaml");
  assert.strictEqual(result.diagnostics, undefined);
  assert.ok(result.mappings.length > 0);
  let previousEnd = 0;
  let mappedName = false;
  for (const [start, length, original, originalLength, kind, features] of result.mappings) {
    assert.ok(start >= previousEnd);
    previousEnd = start + length;
    assert.strictEqual(kind, 1);
    assert.strictEqual(features & (1 << 8), 0);
    assert.strictEqual(
      result.text.slice(start, start + length),
      `"${source.slice(original, original + originalLength)}"`,
    );
    if (source.slice(original, original + originalLength) === "猫🐈") {
      mappedName = true;
    }
  }
  assert.ok(mappedName);
});

test("source mappings include unescaped quoted YAML and JSON keys", () => {
  const yaml = `openapi: 3.1.0\npaths:\n  '/single': {get: {responses: {}}}\n  "/double": {get: {responses: {}}}\n`;
  const json = '{"openapi":"3.1.0","paths":{"/json":{"get":{"responses":{}}}}}';
  for (const [source, file, names] of [
    [yaml, "api.yaml", ["/single", "/double"]],
    [json, "api.json", ["/json"]],
  ]) {
    const result = transform(source, file);
    assert.strictEqual(result.diagnostics, undefined);
    for (const name of names) {
      assert.ok(
        result.mappings.some(
          ([start, length, original, originalLength]) =>
            result.text.slice(start, start + length) === `"${name}"` &&
            source.slice(original, original + originalLength) === name,
        ),
        name,
      );
    }
  }
});

test("UTF-8 BOM documents preserve parsed content and UTF-16 mapping positions", () => {
  const yaml = "\uFEFFopenapi: 3.1.0\npaths:\n  /pets: {get: {responses: {}}}\n";
  const json = '\uFEFF{"openapi":"3.1.0","paths":{"/\\u0070ets":{"get":{"responses":{}}}}}';
  for (const [source, file, raw] of [
    [yaml, "api.yaml", "/pets"],
    [json, "api.json", "/\\u0070ets"],
  ]) {
    const result = transform(source, file);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.ok(
      result.mappings.some(
        ([start, length, original, originalLength]) =>
          result.text.slice(start, start + length) === '"/pets"' &&
          original === source.indexOf(raw) &&
          source.slice(original, original + originalLength) === raw,
      ),
    );
  }
  const invalid = '\uFEFF{"openapi": }';
  assert.strictEqual(transform(invalid, "api.json").diagnostics[0].start, invalid.indexOf("}"));
});

test("source mappings retain escaped YAML key ranges", () => {
  const source = `openapi: 3.1.0\npaths:\n  '/a''b': {get: {responses: {}}}\n  "/c\\u0061t": {get: {responses: {}}}\n`;
  const result = transform(source, "api.yaml");
  assert.strictEqual(result.diagnostics, undefined);
  for (const [name, raw] of [
    ["/a'b", "/a''b"],
    ["/cat", "/c\\u0061t"],
  ]) {
    assert.ok(
      result.mappings.some(
        ([start, length, original, originalLength]) =>
          JSON.parse(result.text.slice(start, start + length)) === name &&
          source.slice(original, original + originalLength) === raw,
      ),
      name,
    );
  }
});

test("source mappings include unescaped schema names inside YAML references", () => {
  const source = `openapi: 3.1.0\npaths:\n  /pets:\n    get:\n      responses:\n        200:\n          description: ok\n          content: {application/json: {schema: {$ref: '#/components/schemas/Pet'}}}\ncomponents:\n  schemas:\n    Pet: {type: string}\n`;
  const result = transform(source, "api.yaml");
  assert.strictEqual(result.diagnostics, undefined);
  const referenceName = source.indexOf("#/components/schemas/Pet") + "#/components/schemas/".length;
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"Pet"' &&
        original === referenceName &&
        originalLength === 3,
    ),
  );
});

test("schema reference mappings cover JSON and escaped JSON Pointer tokens", () => {
  const json =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Pet":{"type":"string"},"Ref":{"$ref":"#/components/schemas/Pet"}}}}';
  const yaml = `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    'Cat/Name': {type: string}\n    Ref: {$ref: '#/components/schemas/Cat~1Name'}\n`;
  for (const [source, file, name, raw] of [
    [json, "api.json", "Pet", "Pet"],
    [yaml, "api.yaml", "Cat/Name", "Cat~1Name"],
  ]) {
    const result = transform(source, file);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    const referenceName =
      source.indexOf(`#/components/schemas/${raw}`) + "#/components/schemas/".length;
    assert.ok(
      result.mappings.some(
        ([start, length, original, originalLength]) =>
          JSON.parse(result.text.slice(start, start + length)) === name &&
          original === referenceName &&
          source.slice(original, original + originalLength) === raw,
      ),
      name,
    );
  }
});

test("schema reference mappings preserve URI-encoded token ranges", () => {
  const source =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Pet Name":{"type":"string"},"%2F":{"type":"number"},"Ref":{"$ref":"#/components%2Fschemas%2FPet%20Name"},"Percent":{"$ref":"#/components/schemas/%252F"}}}}';
  const result = transform(source, "api.json");
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  for (const [name, raw] of [
    ["Pet Name", "Pet%20Name"],
    ["%2F", "%252F"],
  ]) {
    const referenceName = source.indexOf(raw);
    assert.ok(
      result.mappings.some(
        ([start, length, original, originalLength]) =>
          JSON.parse(result.text.slice(start, start + length)) === name &&
          original === referenceName &&
          source.slice(original, original + originalLength) === raw,
      ),
      name,
    );
  }
});

test("JSON source mappings distinguish repeated keys and map escaped keys", () => {
  const schema = '{"type":"object","properties":{"id":{"type":"string"}}}';
  const source = `{"openapi":"3.1.0","paths":{"/\\u0061":{"get":{"responses":{}}}},"components":{"schemas":{"First":${schema},"Second":${schema},"Third":${schema}}}}`;
  const result = transform(source, "api.json");
  assert.strictEqual(result.diagnostics, undefined);
  const idMappings = result.mappings.filter(
    ([, , original, length]) => source.slice(original, original + length) === "id",
  );
  assert.strictEqual(new Set(idMappings.map(([, , original]) => original)).size, 3);
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"/a"' &&
        source.slice(original, original + originalLength) === "/\\u0061",
    ),
  );
  for (const [start, length, original, originalLength] of result.mappings) {
    assert.strictEqual(
      JSON.parse(result.text.slice(start, start + length)),
      JSON.parse(`"${source.slice(original, original + originalLength)}"`),
    );
  }
  const quoteSource = '{"openapi":"3.1.0","paths":{"/a\\\"b":{"get":{"responses":{}}}}}';
  const quoteResult = transform(quoteSource, "api.json");
  assert.ok(
    quoteResult.mappings.some(
      ([start, length, original, originalLength]) =>
        JSON.parse(quoteResult.text.slice(start, start + length)) === '/a"b' &&
        quoteSource.slice(original, original + originalLength) === '/a\\"b',
    ),
  );
});

test("diagnostics identify an invalid external reference file and line", () => {
  const path = resolve("tests/fixtures/external.yaml");
  const source = readFileSync(path, "utf8").replace(
    "./references/category.yaml#category",
    "./references/broken.yaml#/Category",
  );
  const { project, result } = openProject({
    configFileName: resolve("tests/fixtures/tsconfig.json"),
    options: { referenceFiles: ["references/broken.yaml"] },
  });
  assert.deepStrictEqual(result.optionDiagnostics, []);
  const transformed = transform(source, path, project);
  assert.strictEqual(
    transformed.diagnostics[0].messageText,
    `Invalid or unsupported JSON/JSONC/YAML in ${resolve("tests/fixtures/references/broken.yaml")} at line 2, column 3 (InvalidYaml).`,
  );
  assert.strictEqual(transformed.diagnostics[0].start, 0);
});

test("a failing transitive reference identifies the file that contains it", () => {
  const dir = resolve("tests/fixtures/reference-project");
  const external = join(dir, "missing-file.yaml");
  const { project, result } = openProject({
    configFileName: join(dir, "tsconfig.json"),
    options: { referenceFiles: ["missing-file.yaml"] },
  });
  assert.deepStrictEqual(result.optionDiagnostics, []);
  const source =
    "openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {$ref: './missing-file.yaml#/Value'}\n";
  const transformed = transform(source, join(dir, "api.openapi.yaml"), project);
  const message = transformed.diagnostics[0].messageText;
  assert.strictEqual(
    message,
    `In ${external}, reference "./missing.yaml#/Value": External reference is not registered in referenceFiles: ${join(dir, "missing.yaml")}`,
  );
  assert.strictEqual(transformed.diagnostics[0].start, 0);
});

test("a missing pointer inside an external file identifies its original reference", () => {
  const dir = resolve("tests/fixtures/reference-project");
  const external = join(dir, "missing-pointer.yaml");
  const { project } = openProject({
    configFileName: join(dir, "tsconfig.json"),
    options: { referenceFiles: ["missing-pointer.yaml"] },
  });
  const source =
    "openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {$ref: './missing-pointer.yaml#/Value'}\n";
  const transformed = transform(source, join(dir, "api.openapi.yaml"), project);
  const message = transformed.diagnostics[0].messageText;
  assert.strictEqual(transformed.diagnostics[0].code, 1002);
  assert.ok(message.includes(external), message);
  assert.ok(message.includes("#/missing"), message);
  assert.strictEqual(transformed.diagnostics[0].start, 0);
});

test("missing registered files are watched only once", () => {
  const { result } = openProject({
    configFileName: resolve("tests/fixtures/tsconfig.json"),
    options: { referenceFiles: ["missing.yaml", "./missing.yaml"] },
  });
  assert.strictEqual(result.watchedFiles.length, 1);
  assert.strictEqual(result.optionDiagnostics.length, 1);
});

test("invalid referenceFiles options identify the offending configuration value", () => {
  const configFileName = resolve("tests/fixtures/tsconfig.json");
  for (const referenceFiles of [null, "references/user.yaml", {}]) {
    const { project, result } = openProject({ configFileName, options: { referenceFiles } });
    assert.deepStrictEqual(
      result.optionDiagnostics.map((item) => item.path),
      [["referenceFiles"]],
    );
    assert.strictEqual(project.invalid, true);
    assert.deepStrictEqual(result.watchedFiles, []);
  }
  const { project, result } = openProject({
    configFileName,
    options: { referenceFiles: ["references/user.yaml", "", null] },
  });
  assert.deepStrictEqual(
    result.optionDiagnostics.map((item) => item.path),
    [
      ["referenceFiles", 1],
      ["referenceFiles", 2],
    ],
  );
  assert.deepStrictEqual(result.watchedFiles, [resolve("tests/fixtures/references/user.yaml")]);
  assert.strictEqual(project.invalid, true);
  assert.strictEqual(
    transform("openapi: 3.1.0\npaths: {}\n", "api.yaml", project).diagnostics[0].code,
    1010,
  );
});

test("registered but unused references preserve original source mappings and integer literals", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/local-only.yaml");
  const yaml =
    'openapi: 3.1.0\npaths:\n  /local:\n    get:\n      responses:\n        200:\n          description: ok\n          content: {application/json: {schema: {$ref: "#/components/schemas/Value"}}}\ncomponents:\n  schemas:\n    Value: {type: string}\n';
  const result = transform(yaml, file, project);
  assert.strictEqual(result.diagnostics, undefined);
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"/local"' &&
        yaml.slice(original, original + originalLength) === "/local",
    ),
  );
  const json =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Large":{"enum":[9007199254740993]}}}}';
  const integerResult = transform(json, file.replace(/\.yaml$/, ".json"), project);
  assert.strictEqual(integerResult.diagnostics, undefined);
  expect(integerResult.text).toMatchSnapshot("integerResult");
});

test("external reference bundling preserves large integer literals in every document", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.json");
  const source =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Root":{"enum":[9007199254740995]},"User":{"$ref":"./references/user.yaml#category"}}}}';
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});

test("external reference bundling preserves oversized YAML integers", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.yaml");
  const source = `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Huge: {const: +000123456789012345678901234567890}\n    User: {$ref: './references/user.yaml#category'}\n`;
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});

test("YAML floating point literals retain precision with and without external references", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.yaml");
  const source = `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Precise: {enum: [+0001.0000000000000001, -.5, 2., 1e400]}\n    User: {$ref: './references/user.yaml#category'}\n`;
  for (const currentProject of [undefined, project]) {
    const content = currentProject
      ? source
      : source.replace("    User: {$ref: './references/user.yaml#category'}\n", "");
    const result = transform(content, file, currentProject);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    expect(result.text).toMatchSnapshot("result");
  }
});

test("external reference bundling preserves very large JSON exponent values", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.json");
  const source =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Huge":{"const":1e400},"Precise":{"const":1.0000000000000001},"User":{"$ref":"./references/user.yaml#category"}}}}';
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});

test("external reference bundling maps root source without mapping external text", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.yaml");
  const source = readFileSync(file, "utf8");
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"/categories"' &&
        source.slice(original, original + originalLength) === "/categories",
    ),
  );
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length).includes("x-openapi-content-mapper-documents") &&
        source.slice(original, original + originalLength) === "./references/category.yaml#category",
    ),
  );
  assert.ok(
    !result.mappings.some(
      ([start, length]) => result.text.slice(start, start + length) === '"children"',
    ),
  );
});

test("external reference mappings preserve a root BOM", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.yaml");
  const source = `\uFEFF${readFileSync(file, "utf8")}`;
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"/categories"' &&
        original === source.indexOf("/categories") &&
        source.slice(original, original + originalLength) === "/categories",
    ),
  );
});

test("bundled mappings preserve local reference name positions", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/local-and-external.yaml");
  const source = `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Local: {type: string}\n    LocalRef: {$ref: '#/components/schemas/Local'}\n    ExternalRef: {$ref: './references/user.yaml#category'}\n`;
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  const reference = source.indexOf("#/components/schemas/Local") + "#/components/schemas/".length;
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"Local"' &&
        original === reference &&
        originalLength === 5,
    ),
  );
});

test("bundled JSON mappings distinguish escaped root paths from external properties", () => {
  const project = fixtureProject("external.yaml");
  const file = resolve("tests/fixtures/external.json");
  const source =
    '{"openapi":"3.1.0","info":{"title":"🐈","version":"1"},"paths":{"/a\\u0062":{"get":{"responses":{"200":{"description":"ok","content":{"application/json":{"schema":{"type":"object","properties":{"id":{"type":"string"}}}}}}}}}},"components":{"schemas":{"User":{"$ref":"./references/user.yaml#category"}}}}';
  const result = transform(source, file, project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"/ab"' &&
        source.slice(original, original + originalLength) === "/a\\u0062",
    ),
  );
  const ids = result.mappings.filter(
    ([start, length]) => result.text.slice(start, start + length) === '"id"',
  );
  assert.strictEqual(ids.length, 1);
  assert.strictEqual(ids[0][2], source.indexOf('"id"') + 1);
});

test("local anchors reject missing or duplicate declarations and ignore example data", () => {
  const file = resolve("tests/fixtures/anchors.openapi");
  const doc = {
    openapi: "3.1.0",
    paths: {},
    components: {
      schemas: {
        Target: { $anchor: "target", type: "string", example: { $anchor: "target" } },
        Ref: { $ref: "#target" },
      },
    },
  };
  assert.strictEqual(transform(JSON.stringify(doc), file).diagnostics, undefined);
  doc.components.schemas.Other = { $anchor: "target", type: "number" };
  assert.strictEqual(transform(JSON.stringify(doc), file).diagnostics[0].code, 1002);
  delete doc.components.schemas.Other;
  doc.components.schemas.Ref.$ref = "#missing";
  assert.strictEqual(transform(JSON.stringify(doc), file).diagnostics[0].code, 1002);
  doc.components.schemas.Ref.$ref = "#invalid:name";
  assert.strictEqual(transform(JSON.stringify(doc), file).diagnostics[0].code, 1002);
});

test("JSON Pointer array indices use canonical decimal notation", () => {
  const doc = {
    openapi: "3.1.0",
    paths: {},
    components: {
      schemas: {
        Union: { oneOf: [{ type: "string" }, { type: "integer" }] },
        Ref: { $ref: "#/components/schemas/Union/oneOf/0" },
      },
    },
  };
  const file = resolve("tests/fixtures/pointers.openapi");
  const valid = transform(JSON.stringify(doc), file);
  assert.strictEqual(valid.diagnostics, undefined);
  expect(valid.text).toMatchSnapshot("valid");
  for (const index of ["00", "01", "+0", "-0", "1_0"]) {
    doc.components.schemas.Ref.$ref = `#/components/schemas/Union/oneOf/${index}`;
    assert.strictEqual(transform(JSON.stringify(doc), file).diagnostics[0].code, 1002, index);
  }
});

test("registered documents report missing and duplicate anchors", () => {
  const file = resolve("tests/fixtures/external.openapi");
  const project = fixtureProject("external.yaml");
  const doc = {
    openapi: "3.1.0",
    paths: {},
    components: { schemas: { Ref: { $ref: "./references/user.yaml#missing" } } },
  };
  assert.strictEqual(
    transform(JSON.stringify(doc), file, project).diagnostics[0].messageText,
    `In ${file}, reference "./references/user.yaml#missing": Anchor not found: missing`,
  );
  doc.components.schemas.Ref.$ref = "./references/user.yaml#invalid:name";
  assert.strictEqual(
    transform(JSON.stringify(doc), file, project).diagnostics[0].messageText,
    `In ${file}, reference "./references/user.yaml#invalid:name": Invalid anchor name: invalid:name`,
  );
  doc.components.schemas.Ref.$ref = "./references/user.yaml#duplicate";
  assert.throws(
    () =>
      bundle(doc, file, project.documents, () => ({
        a: { $anchor: "duplicate" },
        b: { $anchor: "duplicate" },
      })),
    /Duplicate anchor: duplicate/,
  );
});

test("external reference bundling preserves extension data and resolves x-prefixed properties", () => {
  const file = resolve("tests/fixtures/external.yaml");
  const project = fixtureProject("external.yaml");
  const doc = {
    openapi: "3.1.0",
    "x-example": { $id: "https://example.test/metadata", $ref: "./unregistered.yaml" },
    paths: {},
    components: {
      schemas: {
        Container: {
          type: "object",
          "x-metadata": { $ref: "./also-unregistered.yaml" },
          properties: {
            "x-value": { $ref: "./references/user.yaml#/User" },
            properties: {
              type: "object",
              "x-metadata": { $ref: "./unregistered-in-nested-extension.yaml" },
              properties: { nested: { $ref: "./references/user.yaml#/User" } },
            },
          },
        },
      },
    },
  };
  const result = transform(JSON.stringify(doc), file.replace(/\.yaml$/, ".json"), project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
  const bundled = bundle(doc, file, project.documents, () => ({ User: { type: "object" } }));
  assert.deepStrictEqual(bundled["x-example"], doc["x-example"]);
  assert.deepStrictEqual(
    bundled.components.schemas.Container["x-metadata"],
    doc.components.schemas.Container["x-metadata"],
  );
  assert.deepStrictEqual(
    bundled.components.schemas.Container.properties.properties["x-metadata"],
    doc.components.schemas.Container.properties.properties["x-metadata"],
  );
});

test("paths extensions do not hide x-prefixed response component names", () => {
  const file = resolve("tests/fixtures/external.yaml");
  const project = fixtureProject("external.yaml");
  const doc = {
    openapi: "3.1.0",
    paths: { "x-note": { $ref: "./unregistered.yaml" } },
    components: {
      responses: {
        "x-response": {
          description: "OK",
          content: { "application/json": { schema: { $ref: "./references/user.yaml#/User" } } },
        },
      },
    },
  };
  const result = transform(JSON.stringify(doc), file.replace(/\.yaml$/, ".json"), project);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});

test("discriminator mappings enforce registered local references", () => {
  const file = resolve("tests/fixtures/external.yaml");
  const jsonFile = file.replace(/\.yaml$/, ".json");
  const project = fixtureProject("external.yaml");
  const doc = {
    openapi: "3.1.0",
    paths: {},
    components: {
      schemas: {
        Animal: {
          oneOf: [{ $ref: "#/components/schemas/Cat" }],
          discriminator: {
            propertyName: "kind",
            mapping: { cat: "./references/missing.yaml#/Cat" },
          },
        },
        Cat: { type: "object" },
      },
    },
  };
  assert.strictEqual(
    transform(JSON.stringify(doc), jsonFile, project).diagnostics[0].messageText,
    `In ${jsonFile}, reference "./references/missing.yaml#/Cat": External reference is not registered in referenceFiles: ${resolve("tests/fixtures/references/missing.yaml")}`,
  );
  doc.components.schemas.Animal.discriminator.mapping.cat = "https://example.test/pet.yaml#/Cat";
  assert.strictEqual(
    transform(JSON.stringify(doc), jsonFile, project).diagnostics[0].messageText,
    `In ${jsonFile}, reference "https://example.test/pet.yaml#/Cat": Only registered local file references are supported; no registered document defines this URI.`,
  );
});

// Importing the mapper attaches its protocol reader; this test only uses its
// transform function and should not wait for stdin to close.
