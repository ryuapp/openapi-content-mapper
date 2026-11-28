import { assertTypes, fixtureTypes } from "./generated-types.ts";
import { assert, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { transform } from "../src/mapper.ts";
import { fixtureProject } from "./fixture-projects.ts";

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
  test(`OpenAPI ${version} emits referenced request/response types`, () => {
    const source = readFileSync(resolve("tests/fixtures/openapi-31.yaml"), "utf8").replace(
      "openapi: 3.1.0",
      `openapi: ${version}`,
    );
    const result = transform(source, "/versions.openapi.yaml");
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assertTypes(result.text, {
      'api.components["schemas"]["NullableString"]': "string | null",
      'api.components["schemas"]["NullableArray"]': "number[] | null",
      'api.paths["/entries/{id}"]["get"]["parameters"]["path"]["id"]': "number",
    });
  });
}

test.each(["3.1.0", "3.2.0"])(
  "OpenAPI %s keeps nullable literals within their declared values",
  (version) => {
    const result = transform(
      `openapi: ${version}
info: {title: Nullable dialect, version: '1'}
paths: {}
components:
  schemas:
    RefundReason: {type: string, enum: [FRAUD, CUSTOMER REQUEST], nullable: true}
    NullableReason: {type: [string, 'null'], enum: [FRAUD, null]}
    FixedReason: {type: string, const: FRAUD, nullable: true}
`,
      "/nullable-dialect.openapi.yaml",
    );
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assertTypes(result.text, {
      'api.components["schemas"]["RefundReason"]': '"FRAUD" | "CUSTOMER REQUEST"',
      'api.components["schemas"]["NullableReason"]': '"FRAUD" | null',
      'api.components["schemas"]["FixedReason"]': '"FRAUD"',
    });
  },
);

test("discriminator generation follows the declared specification version", () => {
  const path = resolve("tests/fixtures/schema-discriminator-dialect.yaml");
  const source = readFileSync(path, "utf8");
  for (const version of ["3.0.3", "3.0.4", "3.1.0", "3.1.1", "3.1.2", "3.2.0"]) {
    const versioned = source.replace("3.1.1", version);
    const result = transform(
      version.startsWith("3.0.")
        ? versioned.replaceAll(/\{const: ([\w.]+)\}/g, "{enum: [$1]}")
        : versioned,
      path,
    );
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    const requiresTag = version === "3.0.3" || version === "3.1.0";
    assertTypes(result.text, {
      'api.components["schemas"]["Input"]["type"]': requiresTag
        ? '"message"'
        : '"message" | undefined',
      'api.components["schemas"]["Message"]["type"]': '"message" | undefined',
      'api.components["schemas"]["Event"]["type"]': '"response.created"',
    });
  }
});

test("OpenAPI 3.0 requires a local type for nullable", () => {
  for (const version of ["3.0.3", "3.1.0", "3.2.0"]) {
    const source = JSON.stringify({
      openapi: version,
      components: {
        schemas: {
          Value: { type: "string", nullable: true },
          Base: { type: "string" },
          Alias: { $ref: "#/components/schemas/Base", nullable: true },
          Annotation: { type: "number", nullable: "metadata" },
        },
      },
    });
    const result = transform(source, "/annotations.openapi.jsonc");
    assert.strictEqual(result.diagnostics, undefined);
    assertTypes(result.text, {
      'api.components["schemas"]["Value"]': "string | null",
      'api.components["schemas"]["Alias"]': version === "3.0.3" ? "string" : "string | null",
      'api.components["schemas"]["Annotation"]': "number",
    });
  }
});

for (const file of ["openapi-32.yaml", "openapi-32-external.yaml"]) {
  test(`${file} emits version-specific types`, () => {
    const path = resolve("tests/fixtures", file);
    const result = transform(readFileSync(path, "utf8"), path, fixtureProject(file));
    assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
    assert.strictEqual(result.text, fixtureTypes(file));
  });
}

test("3.2 defaultMapping enforces registered local reference rules", () => {
  const file = resolve("tests/fixtures/openapi-32-external.yaml");
  const jsonFile = file.replace(/\.yaml$/, ".json");
  const project = fixtureProject("openapi-32-external.yaml");
  const doc = {
    openapi: "3.2.0",
    components: {
      schemas: {
        Event: {
          oneOf: [{ type: "string" }],
          discriminator: { propertyName: "kind", defaultMapping: "./unregistered.yaml#/Other" },
        },
      },
    },
  };
  assert.strictEqual(
    transform(JSON.stringify(doc), jsonFile, project).diagnostics[0].messageText,
    `In ${jsonFile}, reference "./unregistered.yaml#/Other": External reference is not registered in referenceFiles: ${resolve("tests/fixtures/unregistered.yaml")}`,
  );
  doc.components.schemas.Event.discriminator.defaultMapping = "https://example.test/schema.json";
  assert.strictEqual(
    transform(JSON.stringify(doc), jsonFile, project).diagnostics[0].messageText,
    `In ${jsonFile}, reference "https://example.test/schema.json": Only registered local file references are supported; no registered document defines this URI.`,
  );
});
