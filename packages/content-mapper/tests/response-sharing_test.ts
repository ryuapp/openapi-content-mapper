import { fixtureTypes } from "./generated-types.ts";
import { assert, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { transform } from "../src/mapper.ts";

const source = readFileSync("tests/fixtures/response-sharing.yaml", "utf8");

test("internal response references share component types without expanding aliases", () => {
  const result = transform(source, "api.openapi.yaml");
  assert.strictEqual(result.diagnostics, undefined);
  assert.strictEqual(result.text, fixtureTypes("response-sharing.yaml"));
});

test("shared response references still diagnose missing targets and alias cycles, then recover", () => {
  for (const [target, message] of [
    ["Missing", "Invalid"],
    ["Alias", "CyclicReference"],
  ] as const) {
    const invalid = source.replace(
      "#/components/responses/Success",
      `#/components/responses/${target}`,
    );
    const result = transform(invalid, "api.openapi.yaml");
    assert.strictEqual(result.diagnostics?.[0].code, 1002);
    assert.strictEqual(
      result.diagnostics[0].messageText,
      `Invalid or unsupported OpenAPI construct (${message}).`,
    );
    assert.ok(invalid.slice(result.diagnostics[0].start).startsWith("#/components/responses/"));
    assert.strictEqual(transform(source, "api.openapi.yaml").diagnostics, undefined);
  }
});
