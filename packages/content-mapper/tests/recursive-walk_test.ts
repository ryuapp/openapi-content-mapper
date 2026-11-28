import { fixtureTypes } from "./generated-types.ts";
import { assert, expect, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { transform } from "../src/mapper.ts";

const source = readFileSync("tests/fixtures/shared-recursion.yaml", "utf8");
const file = "shared.openapi.yaml";

test("a shared reference can be non-recursive before and after a recursive use", () => {
  const result = transform(source, file);
  assert.strictEqual(result.diagnostics, undefined);
  assert.strictEqual(result.text, fixtureTypes("shared-recursion.yaml"));
});

test("recursion state belongs to each document even when node IDs are reused", () => {
  const expected = transform(source, file);
  const unrelated = JSON.stringify({
    openapi: "3.1.0",
    paths: {},
    components: {
      schemas: {
        Root: { type: "number" },
        Other: { type: "array", items: { $ref: "#/components/schemas/Root" } },
      },
    },
  });
  const intermediate = transform(unrelated, "unrelated.json");
  assert.strictEqual(intermediate.diagnostics, undefined);
  expect(intermediate.text).toMatchSnapshot("intermediate");
  assert.deepStrictEqual(transform(source, file), expected);
});

test("a failed reference walk does not leave active schemas in later requests", () => {
  const expected = transform(source, file);
  const invalid = source.replaceAll("#/components/schemas/Root", "#/components/schemas/Missing");
  assert.ok(transform(invalid, file).diagnostics?.length);
  assert.deepStrictEqual(transform(source, file), expected);
});
