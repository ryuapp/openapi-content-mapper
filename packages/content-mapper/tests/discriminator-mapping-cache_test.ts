import { assertTypes } from "./generated-types.ts";
import { assert, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { transform } from "../src/mapper.ts";

const source = readFileSync("tests/fixtures/discriminator-mapping-cache.yaml", "utf8");
const file = "mapping.openapi.yaml";

test("mapping values belong to each document when node IDs are reused", () => {
  const legacy = source.replace("openapi: 3.2.0", "openapi: 3.1.0");
  const expected = transform(legacy, file);
  assert.strictEqual(expected.diagnostics, undefined);
  const changed = transform(legacy.replace("alpha:", "changed:"), file);
  assert.strictEqual(changed.diagnostics, undefined);
  assertTypes(changed.text, {
    'api.components["schemas"]["Alpha"]["kind"]': '"changed" | "also-alpha"',
  });
  assert.deepStrictEqual(transform(legacy, file), expected);
});

test("a missing destination later in the mapping retains its source error position", () => {
  const invalid = source.replace(
    "beta: '#/components/schemas/Beta'",
    "beta: '#/components/schemas/Missing'",
  );
  const result = transform(invalid, file);
  assert.ok(result.diagnostics?.length);
  assert.strictEqual(result.diagnostics[0].start, invalid.indexOf("#/components/schemas/Missing"));
  assert.strictEqual(transform(source, file).diagnostics, undefined);
});
