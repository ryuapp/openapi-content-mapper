import { assert, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";

function source(key: string, ref: string): string {
  return JSON.stringify({
    openapi: "3.2.0",
    info: { title: "References", version: "1" },
    paths: {},
    components: { schemas: { [key]: { const: "resolved" }, Alias: { $ref: ref } } },
  });
}

test("reference decoding handles ordinary runs, escapes and Unicode at every alignment", () => {
  for (let padding = 0; padding < 48; padding++) {
    for (const suffix of ["plain", "/slash~tilde", "%percent", "日本語😀", "\0", ""]) {
      const key = "x".repeat(padding) + suffix;
      const token = encodeURIComponent(key.replaceAll("~", "~0").replaceAll("/", "~1"));
      for (const prefix of ["#/components/schemas/", "#%2Fcomponents%2Fschemas%2F"]) {
        const result = transform(source(key, prefix + token), "references.openapi.yaml");
        assert.strictEqual(result.diagnostics, undefined, key);
        const aliases = result.text
          .split("\n")
          .map((line) => line.trim())
          .filter((line) => line.startsWith('"Alias":'));
        assert.deepStrictEqual(aliases, [
          `"Alias": components["schemas"][${JSON.stringify(key)}];`,
        ]);
      }
    }
  }
});

test("malformed URI escapes and invalid UTF-8 keep the original reference position", () => {
  for (let padding = 0; padding < 48; padding++) {
    for (const suffix of [
      "%",
      "%2",
      "%GG",
      "%80",
      "%C0%AF",
      "%E2%82",
      "%ED%A0%80",
      "%F4%90%80%80",
      "~2",
    ]) {
      const ref = "#/components/schemas/" + "x".repeat(padding) + suffix;
      const input = source("Target", ref);
      const result = transform(input, "invalid.openapi.yaml");
      assert.ok(result.diagnostics?.length, suffix);
      assert.strictEqual(result.diagnostics[0].start, input.indexOf(ref));
    }
  }
  assert.strictEqual(
    transform(source("Target", "#/components/schemas/Target"), "valid.openapi.yaml").diagnostics,
    undefined,
  );
});

test("borrowed and decoded reference names retain each occurrence and UTF-16 source range", () => {
  const prefix = "#/components/schemas/";
  for (const [key, ref, token] of [
    ["Name", prefix + "Name", "Name"],
    ["猫😀", prefix + "猫😀", "猫😀"],
    ["a/b~c", prefix + "a~1b~0c", "a~1b~0c"],
    ["猫😀", prefix + "%E7%8C%AB%F0%9F%98%80", "%E7%8C%AB%F0%9F%98%80"],
    ['q"x', prefix + "q%22x", "q%22x"],
    ["Name", "#%2Fcomponents%2Fschemas%2FName", "Name"],
  ]) {
    const json = JSON.stringify({
      openapi: "3.1.0",
      paths: {},
      components: {
        schemas: {
          [key]: { type: "string" },
          First: { $ref: ref },
          Second: { $ref: ref },
        },
      },
    });
    const yaml =
      "# 猫😀\nopenapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    " +
      JSON.stringify(key) +
      ": {type: string}\n    First: {$ref: " +
      JSON.stringify(ref) +
      "}\n    Second: {$ref: " +
      JSON.stringify(ref) +
      "}\n";
    for (const input of [json, yaml]) {
      const result = transform(input, "reference-names.openapi.yaml");
      assert.strictEqual(result.diagnostics, undefined);
      const names = result.mappings.filter(
        ([start, length]) => result.text.slice(start, start + length) === JSON.stringify(key),
      );
      let cursor = 0;
      for (let occurrence = 0; occurrence < 2; occurrence++) {
        const start = input.indexOf(ref, cursor);
        assert.ok(start >= 0, ref);
        const tokenStart = start + ref.length - token.length;
        assert.ok(
          names.some(
            ([, , original, length]) => original === tokenStart && length === token.length,
          ),
          JSON.stringify({ key, ref, tokenStart, names }),
        );
        cursor = start + ref.length;
      }
    }
  }
});
