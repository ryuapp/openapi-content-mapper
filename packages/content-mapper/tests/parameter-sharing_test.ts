import { fixtureTypes } from "./generated-types.ts";
import { assert, expect, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { transform } from "../src/mapper.ts";

const source = readFileSync("tests/fixtures/parameter-sharing.yaml", "utf8");

test("inherited parameter types reference the current path item in every generation mode", () => {
  for (const navigation of [false, true]) {
    const result = transform(source, "api.openapi.yaml", undefined, navigation, true);
    assert.strictEqual(result.diagnostics, undefined);
    const lines = result.text.split("\n");
    const owners = lines.flatMap((line, index) =>
      /^\s*parameters: (paths|components|webhooks)\[/.test(line)
        ? [[lines[index - 1].trim(), line.trim()]]
        : [],
    );
    expect(owners).toMatchSnapshot();
  }
});

test("invalid inherited parameters still fail and do not leak their owner into the next transform", () => {
  const invalid = source.replace("in: path", "in: invalid");
  const failed = transform(invalid, "invalid.openapi.yaml");
  assert.strictEqual(failed.diagnostics?.[0].code, 1002);
  const next = transform(source, "valid.openapi.yaml");
  assert.strictEqual(next.diagnostics, undefined);
  assert.strictEqual(next.text, fixtureTypes("parameter-sharing.yaml"));
});
