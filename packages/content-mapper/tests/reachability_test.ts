import { assert, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { transform } from "../src/mapper.ts";

test("speculative graph failures preserve ordered reference diagnostics and recover for the next document", () => {
  const file = "component.openapi.yaml";
  const valid = readFileSync("tests/fixtures/component-recursion.yaml", "utf8");
  const expected = transform(valid, file);
  assert.strictEqual(expected.diagnostics, undefined);
  const shared: string[] = [];
  for (let i = 0; i < 129; i++) {
    shared.push("    Warm" + i + ": {type: array, items: {$ref: '#/components/schemas/Chain0'}}\n");
  }
  for (let i = 0; i < 512; i++) {
    shared.push(
      "    Chain" +
        i +
        ": {type: object, properties: {next: {$ref: '#/components/schemas/Chain" +
        (i + 1) +
        "'}}}\n",
    );
  }
  shared.push("    Chain512: {type: string}\n");
  for (const targets of [
    ["MissingFirst", "MissingSecond"],
    ["MissingSecond", "MissingFirst"],
  ]) {
    const source =
      "# 猫🐾\nopenapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n" +
      shared.join("") +
      "    Root:\n      type: array\n      items:\n        anyOf:\n" +
      targets.map((name) => "          - {$ref: '#/components/schemas/" + name + "'}\n").join("");
    const result = transform(source, file);
    assert.strictEqual(result.diagnostics?.[0]?.code, 1002);
    assert.strictEqual(
      result.diagnostics?.[0]?.start,
      source.indexOf("#/components/schemas/" + targets[1]),
    );
    assert.deepStrictEqual(transform(valid, file), expected);
  }
});
