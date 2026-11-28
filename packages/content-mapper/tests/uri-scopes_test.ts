import { fixtureTypes } from "./generated-types.ts";
import process from "node:process";
import { assert, expect, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { bundle, bundleKey } from "../src/references.ts";
import { transform } from "../src/mapper.ts";
import { fixtureProject } from "./fixture-projects.ts";

const file = resolve("tests/fixtures/scopes.openapi");
const document = (schemas) => ({ openapi: "3.1.0", paths: {}, components: { schemas } });
const normalize = (value) => bundle(value, file, new Map(), JSON.parse);
const registered = (entries) =>
  new Map(
    entries.map(([name, value]) => {
      const path = resolve("tests/fixtures", name);
      return [
        process.platform === "win32" ? path.toLowerCase() : path,
        { path, content: typeof value === "string" ? value : JSON.stringify(value) },
      ];
    }),
  );

for (const name of ["uri-scopes.yaml", "uri-self.yaml"]) {
  test(`${name} transforms using its registered URI resources`, () => {
    const path = resolve("tests/fixtures", name);
    const result = transform(readFileSync(path, "utf8"), path, fixtureProject(name));
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.strictEqual(result.text, fixtureTypes(name));
  });
}

test("relative identifiers establish virtual resource roots without reading files", () => {
  const normalized = normalize(
    document({
      Box: {
        $id: "virtual/box",
        $defs: { Value: { type: "integer" } },
        properties: { value: { $ref: "#/$defs/Value" }, child: { $ref: "child#value" } },
      },
      Child: { $id: "virtual/child", $anchor: "value", type: "string" },
      Ref: { $ref: "virtual/box" },
    }),
  );
  assert.strictEqual(
    normalized.components.schemas.Box.properties.value.$ref,
    "#/components/schemas/Box/$defs/Value",
  );
  assert.strictEqual(
    normalized.components.schemas.Box.properties.child.$ref,
    "#/components/schemas/Child",
  );
  assert.strictEqual(normalized.components.schemas.Ref.$ref, "#/components/schemas/Box");
  assert.strictEqual(Object.hasOwn(normalized.components.schemas.Box, "$id"), false);
});

test("URI fragments are pointers relative to the nearest resource root", () => {
  const normalized = normalize(
    document({
      Parent: {
        $id: "https://example.test/parent",
        $defs: {
          Child: {
            $id: "child",
            $defs: { "a/b~日本": { type: "boolean" } },
            properties: { flag: { $ref: "#/$defs/a~1b~0%E6%97%A5%E6%9C%AC" } },
          },
        },
      },
      Ref: { $ref: "https://example.test/child#/$defs/a~1b~0%E6%97%A5%E6%9C%AC" },
    }),
  );
  const target = "#/components/schemas/Parent/%24defs/Child/$defs/a~1b~0%E6%97%A5%E6%9C%AC";
  assert.strictEqual(normalized.components.schemas.Parent.$defs.Child.properties.flag.$ref, target);
  assert.strictEqual(normalized.components.schemas.Ref.$ref, target);
});

test("fragment-only anchors work with URN schema identifiers", () => {
  const normalized = normalize(
    document({
      Model: {
        $id: "urn:example:model",
        $defs: { Value: { $anchor: "value", type: "string" } },
        properties: { value: { $ref: "#value" } },
      },
    }),
  );
  assert.strictEqual(
    normalized.components.schemas.Model.properties.value.$ref,
    "#/components/schemas/Model/%24defs/Value",
  );
});

test("anchors cannot leak from another resource with a different identifier", () => {
  const doc = document({
    Outer: {
      $id: "https://example.test/outer",
      properties: { value: { $ref: "#onlyChild" } },
      $defs: { Child: { $id: "child", $anchor: "onlyChild", type: "string" } },
    },
  });
  assert.throws(() => normalize(doc), /Anchor not found: onlyChild/);
  doc.components.schemas.Outer.properties.value.$ref = "child#onlyChild";
  assert.doesNotThrow(() => normalize(doc));
});

test("duplicate anchors are errors only within the referenced resource", () => {
  const doc = document({
    Outer: {
      $id: "https://example.test/outer",
      $defs: { A: { $anchor: "same", type: "string" }, B: { $anchor: "same", type: "integer" } },
    },
    Ref: { $ref: "https://example.test/outer#same" },
  });
  assert.throws(() => normalize(doc), /Duplicate anchor: same/);
});

test("canonical resources may have a query without enabling network access", () => {
  const doc = document({
    Model: { $id: "https://example.test/model?version=2", type: "string" },
    Ref: { $ref: "https://example.test/model?version=2" },
  });
  assert.strictEqual(normalize(doc).components.schemas.Ref.$ref, "#/components/schemas/Model");
  doc.components.schemas.Ref.$ref = "https://example.test/model?version=3";
  assert.throws(() => normalize(doc), /Only registered local file references/);
});

for (const keyword of ["$id", "$self"]) {
  for (const value of [123, null, {}, "https://example.test/model#fragment"]) {
    test(`${keyword} rejects invalid identifier ${JSON.stringify(value)}`, () => {
      const doc =
        keyword === "$self"
          ? { ...document({}), $self: value }
          : document({ Model: { $id: value, type: "string" } });
      const result = transform(JSON.stringify(doc), file);
      assert.strictEqual(result.diagnostics?.[0]?.code, 1012);
      assert.strictEqual(
        result.diagnostics[0].messageText,
        typeof value === "string"
          ? `${keyword} must not contain a non-empty fragment.`
          : `${keyword} must be a URI reference string.`,
      );
    });
  }
}

test("duplicate canonical identifiers cannot silently select another schema", () => {
  assert.throws(
    () =>
      normalize(
        document({
          A: { $id: "https://example.test/same", type: "string" },
          B: { $id: "https://example.test/same", type: "number" },
        }),
      ),
    /Duplicate schema resource URI/,
  );
  const documents = registered([["other.yaml", { $id: pathToFileURL(file).href, type: "number" }]]);
  assert.throws(
    () => bundle(document({ Ref: { $ref: "./other.yaml" } }), file, documents, JSON.parse),
    /Duplicate schema resource URI/,
  );
});

test("a relative self identifier controls references throughout a registered document", () => {
  const documents = registered([
    [
      "shared.yaml",
      {
        openapi: "3.2.0",
        $self: "./virtual/shared",
        components: { schemas: { Value: { $ref: "value" } } },
      },
    ],
    ["value.yaml", { $id: "./virtual/value", type: "string" }],
  ]);
  const normalized = bundle(
    document({ Ref: { $ref: "./virtual/shared#/components/schemas/Value" } }),
    file,
    documents,
    JSON.parse,
  );
  const referenced = normalized[bundleKey]["0"].components.schemas.Value.$ref;
  assert.strictEqual(referenced, `#/${bundleKey}/1`);
  assert.strictEqual(normalized[bundleKey]["1"].type, "string");
});

const parse = (content, path) => {
  try {
    return JSON.parse(content);
  } catch (error) {
    error.sourceFile = path;
    throw error;
  }
};
test("unused invalid registered documents do not break canonical URI discovery", () => {
  const documents = registered([
    ["invalid.yaml", "{not json"],
    ["valid.yaml", { $id: "https://example.test/valid", type: "boolean" }],
  ]);

  const normalized = bundle(
    document({ Ref: { $ref: "https://example.test/valid" } }),
    file,
    documents,
    parse,
  );
  assert.strictEqual(normalized[bundleKey]["0"].type, "boolean");
  assert.throws(
    () => bundle(document({ Ref: { $ref: "./invalid.yaml" } }), file, documents, parse),
    /JSON/,
  );
});

test("scope normalization retains root mappings and reports the original failing reference", () => {
  const source =
    'openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Root:\n      $id: https://example.test/root\n      type: object\n      properties:\n        name: {type: string}\n        bad: {$ref: "missing"}\n';
  const failed = transform(source, resolve("tests/fixtures/scopes.openapi.yaml"));
  assert.strictEqual(failed.diagnostics[0].start, source.indexOf('"missing"') + 1);
  const valid = source.replace("missing", "#/properties/name");
  const result = transform(valid, resolve("tests/fixtures/scopes.openapi.yaml"));
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        result.text.slice(start, start + length) === '"name"' &&
        valid.slice(original, original + originalLength) === "name",
    ),
  );
});

test("example values and fields named $id do not require URI normalization", () => {
  const doc = document({
    Model: {
      type: "object",
      properties: { $id: { type: "string" } },
      example: { $id: {}, $self: false, $ref: "https://example.test/missing" },
      "x-extra": { $id: null },
    },
  });
  const result = transform(JSON.stringify(doc), file);
  assert.strictEqual(result.diagnostics, undefined);
  expect(result.text).toMatchSnapshot("result");
});

test("escaped identifier keys still request URI normalization", () => {
  const source =
    '{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Model":{"\\u0024id":"https://example.test/model","type":"string"},"Ref":{"$ref":"https://example.test/model"}}}}';
  const result = transform(source, file);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});

test("discriminator values named $id or $anchor are ordinary mapping keys", () => {
  const doc = document({
    Model: { type: "object", required: ["value"], properties: { value: { type: "string" } } },
    Union: {
      oneOf: [{ $ref: "#/components/schemas/Model" }],
      discriminator: {
        propertyName: "kind",
        mapping: { $id: "#/components/schemas/Model", $anchor: "#/components/schemas/Model" },
      },
    },
  });
  for (const withSelf of [false, true]) {
    if (withSelf) {
      doc.$self = "https://example.test/api";
    }
    const result = transform(JSON.stringify(doc), file);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    expect(result.text).toMatchSnapshot("result");
  }
});

test("Paths and Responses extensions retain identifier-like example data", () => {
  const doc = document({ Model: { type: "string" } });
  doc.paths = {
    "x-note": { $id: null, $self: false, $ref: "./missing.yaml" },
    "/ok": {
      get: {
        responses: { "x-note": { $id: {}, $ref: "./missing.yaml" }, 200: { description: "OK" } },
      },
    },
  };
  for (const withSelf of [false, true]) {
    if (withSelf) {
      doc.$self = "https://example.test/api";
    }
    const result = transform(JSON.stringify(doc), file);
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  }
});

test("discriminator mappings resolve extensionless relative resource identifiers", () => {
  const doc = document({
    Union: {
      $id: "https://example.test/union",
      oneOf: [{ $ref: "child" }],
      discriminator: { propertyName: "kind", mapping: { child: "child" } },
    },
    Child: {
      $id: "https://example.test/child",
      type: "object",
      required: ["value"],
      properties: { value: { type: "string" } },
    },
  });
  const normalized = normalize(doc);
  assert.strictEqual(
    normalized.components.schemas.Union.discriminator.mapping.child,
    "#/components/schemas/Child",
  );
  const result = transform(JSON.stringify(doc), file);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  expect(result.text).toMatchSnapshot("result");
});
