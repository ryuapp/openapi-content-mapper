import { fixtureTypes } from "./generated-types.ts";
import { requestMapper } from "./protocol.ts";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { assert, expect, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";
import { openProject } from "../src/references.ts";

const encoder = new TextEncoder();
const empty = '{"openapi":"3.1.0","paths":{}}';
const model = (schema: string) =>
  `{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Value":${schema}}}}`;

test("JSONC fixture produces types and exact mappings without interpreting comment contents", () => {
  const content = readFileSync("tests/fixtures/pets.openapi.jsonc", "utf8");
  const result = transform(content, "pets.openapi.jsonc");
  assert.strictEqual(result.diagnostics, undefined);
  assert.strictEqual(result.text, fixtureTypes("pets.openapi.jsonc"));
  for (const name of ["Pet", "id", "name", "link", "age", "/pets/{id}"]) {
    assert.ok(
      result.mappings.some(
        ([generated, length, original, originalLength]) =>
          result.text.slice(generated, generated + length) === JSON.stringify(name) &&
          content.slice(original, original + originalLength) === name,
      ),
      `Missing source mapping for ${name}`,
    );
  }
});

test("mapper forwards JSONC parser diagnostics and recovers after failure", () => {
  for (const invalid of ["/*", '{"a":NaN}']) {
    const result = transform(invalid, "invalid.openapi.jsonc");
    assert.strictEqual(result.diagnostics?.[0].code, 1001);
    assert.ok(result.diagnostics[0].start >= 0 && result.diagnostics[0].start <= invalid.length);
    assert.strictEqual(transform(empty, "valid.openapi.jsonc").diagnostics, undefined);
  }
});

test("JSONC syntax is enabled by the document filename, while strict JSON stays strict", () => {
  const source = `// comment\n${empty.slice(0, -1)},}`;
  assert.strictEqual(transform(source, "api.OPENAPI.JSONC").diagnostics, undefined);
  assert.strictEqual(transform(source, "api.json").diagnostics?.[0].code, 1001);
  assert.strictEqual(transform(empty, "api.openapi.jsonc").diagnostics, undefined);
  assert.strictEqual(
    transform("openapi: 3.1.0\npaths: {}", "api.openapi.jsonc").diagnostics?.[0].code,
    1001,
  );
});

test("JSONC supports OpenAPI 3.0, 3.1 and 3.2", () => {
  for (const version of [
    "3.0.0",
    "3.0.1",
    "3.0.2",
    "3.0.3",
    "3.0.4",
    "3.1.0",
    "3.1.1",
    "3.1.2",
    "3.2.0",
    "3.2.1",
  ]) {
    const source = `// OpenAPI ${version}\n${model('{"type":"string"}').replace("3.1.0", version)}`;
    const result = transform(source, "api.openapi.jsonc");
    assert.strictEqual(result.diagnostics, undefined);
    expect(result.text).toMatchSnapshot("result");
  }
});

test("JSONC preserves BOM, Unicode comment offsets and large UTF-16 input mappings", () => {
  for (const comment of ["猫🐾", "猫🐾".repeat(20000)]) {
    const source = `\uFEFF/* ${comment} */\r\n${model('{"type":"string","const":"猫🐾"}')}`;
    const result = transform(source, "unicode.openapi.jsonc");
    assert.strictEqual(result.diagnostics, undefined);
    assert.ok(
      result.mappings.some(
        ([generated, length, original, originalLength]) =>
          result.text.slice(generated, generated + length) === '"Value"' &&
          source.slice(original, original + originalLength) === "Value",
      ),
    );
  }
  const invalid = `\uFEFF/* 猫🐾 */\r\n${empty}\n/* missing`;
  assert.strictEqual(
    transform(invalid, "invalid.openapi.jsonc").diagnostics[0].start,
    invalid.lastIndexOf("/*"),
  );
});

test("JSONC escaped names retain their original source ranges", () => {
  const source =
    '\uFEFF/* 猫🐾 */ {"openapi":"3.1.0","paths":{},"components":{"schemas":{"na\\u006de":{"type":"string"},"Alias":{"$ref":"#/components/schemas/na\\u006de"}}}}';
  const result = transform(source, "escaped.openapi.jsonc");
  assert.strictEqual(result.diagnostics, undefined);
  assert.ok(
    result.mappings.some(
      ([generated, length, original, originalLength]) =>
        result.text.slice(generated, generated + length) === '"name"' &&
        source.slice(original, original + originalLength) === "na\\u006de",
    ),
  );
});

test("local references resolve across JSONC, YAML and strict JSON documents", () => {
  const dir = resolve("tests/fixtures/reference-project/mixed");
  const options = {
    configFileName: join(dir, "tsconfig.json"),
    options: { referenceFiles: ["model.jsonc", "id.yaml", "value.json"] },
  };
  const opened = openProject(options);
  const source = `// root\n${model('{"$ref":"./model.jsonc#/Pet"}')}`;
  const result = transform(source, join(dir, "api.openapi.jsonc"), opened.project);
  assert.strictEqual(result.diagnostics, undefined);
  expect(result.text).toMatchSnapshot("result");
  const fromYaml = transform(
    "openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {$ref: './model.jsonc#/Pet'}\n",
    join(dir, "api.openapi.yaml"),
    opened.project,
  );
  assert.strictEqual(fromYaml.diagnostics, undefined);
  assert.strictEqual(fromYaml.text, result.text);
  const broken = openProject({
    ...options,
    options: { referenceFiles: ["broken.jsonc"] },
  });
  const invalid = transform(
    source.replace("model.jsonc", "broken.jsonc"),
    join(dir, "api.openapi.jsonc"),
    broken.project,
  );
  assert.strictEqual(
    invalid.diagnostics[0].messageText,
    `Invalid or unsupported JSON/JSONC/YAML in ${join(dir, "broken.jsonc")} at line 1, column 1 (UnterminatedComment).`,
  );
});

for (const encoding of ["utf-8", "utf-16"]) {
  test(`JSONC protocol retains ${encoding} mapping and diagnostic positions`, async () => {
    const source = `\uFEFF/* 猫🐾 */ ${model('{"type":"string"}')}`;
    const invalid = `${source}\n/* missing`;
    const requests = [
      { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: [encoding] } },
      { jsonrpc: "2.0", id: 2, method: "openProject", params: { projectHandle: "jsonc" } },
      {
        jsonrpc: "2.0",
        id: 3,
        method: "transform",
        params: { projectHandle: "jsonc", fileName: "api.openapi.jsonc", content: source },
      },
      {
        jsonrpc: "2.0",
        id: 4,
        method: "transform",
        params: { projectHandle: "jsonc", fileName: "api.openapi.jsonc", content: invalid },
      },
    ];
    const responses = await requestMapper(requests);
    const offset = source.indexOf("Value");
    const expected = encoding === "utf-8" ? encoder.encode(source.slice(0, offset)).length : offset;
    assert.strictEqual(responses[2].result.diagnostics, undefined);
    assert.ok(responses[2].result.mappings.some(([, , original]) => original === expected));
    const errorOffset = invalid.lastIndexOf("/*");
    assert.strictEqual(
      responses[3].result.diagnostics[0].start,
      encoding === "utf-8" ? encoder.encode(invalid.slice(0, errorOffset)).length : errorOffset,
    );
  });
}
