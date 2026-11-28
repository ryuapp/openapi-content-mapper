import { assertTypes, fixtureTypes } from "./generated-types.ts";
import { assert, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { transform } from "../src/mapper.ts";
import { fixtureProject } from "./fixture-projects.ts";

const file = resolve("tests/fixtures/inheritance.openapi");
const base = {
  type: "object",
  required: ["kind", "id"],
  properties: { kind: { type: "string" }, id: { type: "string" } },
  discriminator: { propertyName: "kind" },
};
const doc = (schemas) => ({ openapi: "3.1.0", paths: {}, components: { schemas } });

function generated(schemas) {
  const result = transform(JSON.stringify(doc(schemas)), file);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  return result.text;
}

for (const name of ["discriminator-inheritance.yaml", "discriminator-external-inheritance.yaml"]) {
  test(`${name} generates inherited discriminator types`, () => {
    const path = resolve("tests/fixtures", name);
    const result = transform(readFileSync(path, "utf8"), path, fixtureProject(name));
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.strictEqual(result.text, fixtureTypes(name));
  });
}

test("inheritance discovery does not depend on component declaration order", () => {
  const text = generated({
    Grandchild: {
      allOf: [
        { $ref: "#/components/schemas/Child" },
        { type: "object", properties: { nested: { type: "boolean" } } },
      ],
    },
    Child: { allOf: [{ $ref: "#/components/schemas/Base" }] },
    Base: base,
  });
  assertTypes(text, {
    'api.components["schemas"]["Grandchild"]["kind"]': '"Grandchild"',
    'api.components["schemas"]["Child"]["kind"]': '"Child"',
  });
});

test("a non-discriminated first parent does not hide another parent discriminator", () => {
  const text = generated({
    Common: { type: "object", required: ["stamp"], properties: { stamp: { type: "integer" } } },
    Base: base,
    Child: {
      allOf: [{ $ref: "#/components/schemas/Common" }, { $ref: "#/components/schemas/Base" }],
    },
  });
  assertTypes(text, {
    'api.components["schemas"]["Child"]["kind"]': '"Child"',
    'api.components["schemas"]["Child"]["stamp"]': "number",
  });
});

test("internally constructed references escape component names as URI fragments", () => {
  for (const name of ["A/B", "A~B", "A%2FB", "A#B", "A B", "日本", "A?B"]) {
    const text = generated({
      Base: base,
      [name]: { allOf: [{ $ref: "#/components/schemas/Base" }] },
    });
    assertTypes(text, {
      [`api.components["schemas"][${JSON.stringify(name)}]["kind"]`]: JSON.stringify(name),
    });
  }
});

test("long allOf inheritance chains do not impose a 100-reference limit", () => {
  const schemas = Object.fromEntries(
    Array.from({ length: 150 }, (_, i) => [
      `Child${i}`,
      {
        allOf: [
          { $ref: i === 149 ? "#/components/schemas/Base" : `#/components/schemas/Child${i + 1}` },
        ],
      },
    ]),
  );
  schemas.Base = base;
  const tags = generated(schemas)
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.startsWith('"kind": "Child'));
  assert.deepStrictEqual(
    tags,
    Array.from({ length: 150 }, (_, i) => `"kind": "Child${i}";`),
  );
});

test("inheritance scanning ignores example data and specification extensions", () => {
  const fake = { allOf: [{ $ref: "#/components/schemas/Missing" }] };
  const value = doc({ Base: base, Example: { type: "object", example: fake, "x-example": fake } });
  value.paths = {
    "x-note": fake,
    "/ok": { get: { responses: { "x-note": fake, 200: { description: "OK" } } } },
  };
  const result = transform(JSON.stringify(value), file);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
});

test("required ref siblings retain a discriminator instead of treating it as inheritance", () => {
  const text = generated({
    Base: base,
    Ref: { $ref: "#/components/schemas/Base", required: ["id"] },
  });
  assertTypes(text, {
    'api.components["schemas"]["Ref"]["kind"]': "string",
    'api.components["schemas"]["Ref"]["id"]': "string",
  });
});
