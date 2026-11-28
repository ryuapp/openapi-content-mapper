import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { assert, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";
import { assertTypes } from "./generated-types.ts";

function generate(schemas: Record<string, unknown>) {
  return transform(
    JSON.stringify({
      openapi: "3.1.0",
      components: { schemas },
      paths: {
        "/test": {
          post: {
            requestBody: {
              required: true,
              content: { "application/json": { schema: { $ref: "#/components/schemas/Root" } } },
            },
            responses: {
              200: {
                content: { "application/json": { schema: { $ref: "#/components/schemas/Root" } } },
              },
            },
          },
        },
      },
    }),
    "tests/.generated/cycles.openapi.jsonc",
  );
}

function testCycles(name: string, check: () => void) {
  test(name, () => {
    runInNewContext("check()", { check }, { timeout: 15_000 });
  });
}

testCycles("directional self and mutual references terminate and reset between documents", () => {
  const schemas = {
    Root: {
      type: "object",
      required: ["id", "secret"],
      properties: {
        id: { type: "string", readOnly: true },
        secret: { type: "string", writeOnly: true },
        next: { $ref: "#/components/schemas/Other" },
        list: { type: "array", items: { $ref: "#/components/schemas/Root" } },
        dict: { type: "object", additionalProperties: { $ref: "#/components/schemas/Root" } },
      },
    },
    Other: { type: "object", properties: { parent: { $ref: "#/components/schemas/Root" } } },
  };
  for (let i = 0; i < 20; i++) {
    const result = generate(schemas);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.ok(result.text.length < 20000);
  }
});

testCycles("annotated reference chains use bounded shared projections", () => {
  const schemas: Record<string, unknown> = { Root: { $ref: "#/components/schemas/Node0" } };
  for (let i = 0; i < 512; i++) {
    schemas["Node" + i] = { $ref: "#/components/schemas/Node" + (i + 1) };
  }
  schemas.Node512 = {
    type: "object",
    properties: { id: { type: "string", readOnly: true }, name: { type: "string" } },
  };
  const result = generate(schemas);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  assert.ok(result.text.length < 500000);
});

testCycles(
  "default projections and cross-branch required walks terminate on recursive schemas",
  () => {
    const schemas = {
      Root: {
        allOf: [
          {
            type: "object",
            properties: {
              name: { type: "string" },
              enabled: { type: "boolean", default: false },
              next: { $ref: "#/components/schemas/Root" },
            },
          },
          { required: ["name"] },
        ],
      },
    };
    for (let i = 0; i < 10; i++) {
      const result = generate(schemas);
      assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
      assert.ok(result.text.length < 20000);
      if (i === 0) {
        const operation = 'api.paths["/test"]["post"]';
        for (const body of ['["requestBody"]', '["responses"][200]']) {
          const json = operation + body + '["content"]["application/json"]';
          assertTypes(result.text, {
            [json + '["enabled"]']: "boolean | undefined",
            [json + '["name"]']: "string",
          });
        }
      }
    }
    const cycle = generate({
      Root: { allOf: [{ $ref: "#/components/schemas/Other" }, { required: ["name"] }] },
      Other: {
        allOf: [
          { $ref: "#/components/schemas/Root" },
          { type: "object", properties: { name: { type: "string" } } },
        ],
      },
    });
    assert.ok(cycle.text.length < 20000);
    assert.strictEqual(generate({ Root: { type: "string" } }).diagnostics, undefined);
  },
);

testCycles("explicit mapping cycles terminate and reset between documents", () => {
  const schemas = {
    Root: {
      type: "object",
      properties: { kind: { type: "string" }, next: { $ref: "#/components/schemas/Other" } },
      discriminator: { propertyName: "kind", mapping: { "#other": "#/components/schemas/Other" } },
    },
    Other: {
      type: "object",
      properties: { kind: { type: "string" }, next: { $ref: "#/components/schemas/Root" } },
      discriminator: { propertyName: "kind", mapping: { "#root": "#/components/schemas/Root" } },
    },
  };
  let previous;
  for (let i = 0; i < 10; i++) {
    const result = generate(schemas);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.ok(result.text.length < 20000);
    if (previous) {
      assert.strictEqual(result.text, previous);
    }
    previous = result.text;
    assert.strictEqual(generate({ Root: { type: "string" } }).diagnostics, undefined);
  }
});

testCycles("dynamic recursion and independent overriding scopes terminate", () => {
  const source = readFileSync("tests/fixtures/dynamic-references.yaml", "utf8");
  let previous;
  for (let i = 0; i < 10; i++) {
    const result = transform(source, "tests/fixtures/dynamic-references.yaml");
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.ok(result.text.length < 100000);
    if (previous) {
      assert.strictEqual(result.text, previous);
    }
    previous = result.text;
  }
});

testCycles("unproductive static and dynamic reference cycles report errors and recover", () => {
  for (const schemas of [
    { Root: { $ref: "#/components/schemas/Other" }, Other: { $ref: "#/components/schemas/Root" } },
    { Root: { $id: "https://example.test/loop", $dynamicAnchor: "node", $dynamicRef: "#node" } },
  ]) {
    const result = generate(schemas);
    assert.ok(result.diagnostics?.length);
    assert.strictEqual(
      result.diagnostics[0].messageText,
      "Invalid or unsupported OpenAPI construct (CyclicReference).",
    );
    const recovered = generate({ Root: { type: "string" } });
    assert.strictEqual(recovered.diagnostics, undefined);
  }
});
