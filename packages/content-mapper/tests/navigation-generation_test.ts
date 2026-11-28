import { assertTypes } from "./generated-types.ts";
import { Buffer } from "node:buffer";
import { readFileSync, readdirSync } from "node:fs";
import { resolve } from "node:path";
import { assert, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";
import { checkSources } from "./compiler.ts";
import { fixtureProject } from "./fixture-projects.ts";

const generateEdited = (source: string) => transform(source, "edited.yaml", undefined, true);

test("editing large YAML produces the same types, diagnostics, and mappings as a full transform", () => {
  const schemas = Array.from({ length: 700 }, (_, i) => `    Field${i}: {type: string}`).join("\n");
  const original = `openapi: 3.1.0
paths: {}
components:
  schemas:
${schemas}
    Data:
      type: object
      properties:
        value:
          description: Original
          type: integer
        sample:
          type: string
          const: alpha
    Other:
      $ref: '#/components/schemas/Data'
`;
  const shared = original.slice(original.indexOf("    Data:"), original.indexOf("    Other:"));
  const document = original + shared.replace("    Data:", "    Copy:");
  const edits = [
    document,
    document,
    document.replace("Original", "編集済み🐾").replace("integer", "boolean"),
    document.replace("alpha", "bravo"),
    document.replace("integer", "array"),
    document.replace("integer", "[number, 'null']"),
    document.replace("integer", "false"),
    document.replace("Original", '"comment */"'),
    document.replace("Original", "label # comment"),
    document.replace("integer", "integer\n          type: string"),
    document.replace("alpha", "&example value").replace("Original", "*example"),
    document.replace("    Data:", "    Renamed:"),
    document.replace("Original", "Final"),
  ];
  const expected = edits.map(generateEdited);
  assert.include(
    expected[2].text.split("\n").map((line) => line.trim()),
    "* 編集済み🐾",
  );
  assertTypes(expected[2].text, {
    'api.components["schemas"]["Data"]["value"]': "boolean | undefined",
  });
  const padding = "#" + " ".repeat(1024 * 1024) + "\n";
  for (const [i, source] of edits.entries()) {
    assert.deepEqual(generateEdited(source + padding), expected[i], `edit ${i}`);
  }
});

test("replacing a warm YAML document preserves diagnostics and navigation through recovery", () => {
  const prefix = "#" + "x".repeat(64) + "\nopenapi: 3.1.0\n";
  const first = prefix + "paths: {}\ncomponents:\n  schemas:\n    Before: {type: string}\n";
  const second =
    prefix +
    "paths:\n  /after:\n    get:\n      summary: New operation\n      responses: {}\n" +
    "components:\n  schemas:\n    After: {type: integer}\n";
  const broken = second + "paths: {}\n";
  const recovered = second.replace("New operation", "復旧済み");
  const versions = [
    first,
    first,
    first,
    first,
    second,
    broken,
    broken,
    first,
    second,
    broken,
    second,
    second,
    second,
    recovered,
    first,
  ];
  const expected = versions.map(generateEdited);
  assertTypes(expected[0].text, { 'keyof api.components["schemas"]': '"Before"' });
  assertTypes(expected[4].text, {
    "keyof api.paths": '"/after"',
    'keyof api.components["schemas"]': '"After"',
  });
  assert.isNotEmpty(expected[5].diagnostics);
  assert.include(
    expected[13].text.split("\n").map((line) => line.trim()),
    "* 復旧済み",
  );
  for (const [i, source] of versions.entries()) {
    const padding = "#" + " ".repeat(1024 * 1024 - Buffer.byteLength(source)) + "\n";
    assert.deepEqual(generateEdited(source + padding), expected[i], `replacement ${i}`);
  }
});

test("navigation output for every fixture has exact editable mappings and valid types", () => {
  const sources: Record<string, string> = {};
  const fixtures = readdirSync(resolve("tests/fixtures")).filter((file) =>
    /\.(?:yaml|jsonc)$/.test(file),
  );
  for (const file of fixtures) {
    const path = resolve("tests/fixtures", file);
    const source = readFileSync(path, "utf8");
    const result = transform(source, path, fixtureProject(file), true);
    assert.strictEqual(
      result.diagnostics,
      undefined,
      `${file}: ${JSON.stringify(result.diagnostics)}`,
    );
    assert.notMatch(result.text, /\b__Schema(?:At|Object|Item|Navigation\d+)\b/);
    let previousEnd = 0;
    for (const [
      start,
      length,
      original,
      originalLength,
      kind,
      features,
    ] of result.mappings.toSorted((a, b) => a[0] - b[0])) {
      assert.ok(start >= previousEnd, `${file}: overlapping mappings`);
      assert.ok(start + length <= result.text.length);
      assert.ok(original + originalLength <= source.length);
      previousEnd = start + length;
      if (kind === 0) {
        assert.strictEqual(
          result.text.slice(start, start + length),
          source.slice(original, original + originalLength),
          `${file}: exact mapping`,
        );
        assert.ok(features & 256, `${file}: editable mapping supports rename`);
      } else {
        assert.strictEqual(features & 256, 0, `${file}: transformed mapping cannot rename`);
      }
    }
    sources[`${file}.ts`] = result.text;
  }
  const checked = checkSources(sources);
  assert.strictEqual(checked.diagnostics.length, 0, checked.output);
});
