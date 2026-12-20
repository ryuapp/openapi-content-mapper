import { expect, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { transform } from "../src/mapper.ts";
import { openProject } from "../src/references.ts";
import { checkSources } from "./compiler.ts";

const path = resolve("tests/fixtures/type-sharing.yaml");
const source = readFileSync(path, "utf8");

test.each([false, true])("repeated operation types are shared with navigation %s", (navigation) => {
  const result = transform(source, path, undefined, navigation, true);
  expect(result.diagnostics).toBeUndefined();
  expect(result.text).toMatch(/type __Type\d+ = /);
  expect(result.text).toMatch(/"\/pets\/23": \{\s*parameters: __EmptyParameters;\s*get: __Type\d+/);
  const spans = result.mappings.toSorted((a, b) => a[0] - b[0]);
  let end = 0;
  for (const [start, length, original, originalLength] of spans) {
    expect(start).toBeGreaterThanOrEqual(end);
    expect(start + length).toBeLessThanOrEqual(result.text.length);
    expect(original + originalLength).toBeLessThanOrEqual(source.length);
    end = start + length;
  }
});

test("sharing state resets after both successful and failed generation", () => {
  const first = transform(source, path, undefined, true, true);
  const invalid = source + "\n  /invalid:\n    get:\n      parameters: invalid\n";
  expect(transform(invalid, path).diagnostics).toBeDefined();
  const next = transform(source, path, undefined, true, true);
  expect(next).toEqual(first);
});

test("incremental navigation keeps shared and inline output separate", () => {
  const large = source + "\n#" + " ".repeat(1024 * 1024);
  const { project } = openProject({ options: { experimentalInlineCommonTypes: true } });
  const shared = transform(source, path, undefined, true);
  const inline = transform(source, path, project, true);
  expect(inline.text).not.toEqual(shared.text);
  for (let i = 0; i < 4; i++) {
    expect(transform(large, path, undefined, true)).toEqual(shared);
  }
  for (let i = 0; i < 4; i++) {
    expect(transform(large, path, project, true)).toEqual(inline);
  }
  expect(transform(large, path, undefined, true)).toEqual(shared);
});

test("inline projects keep repeated operations at each path with equivalent public types", () => {
  const shared = openProject({});
  const inlined = openProject({ options: { experimentalInlineCommonTypes: true } });
  expect(inlined.result.optionDiagnostics).toEqual([]);
  expect(inlined.result.configIdentity).not.toBe(shared.result.configIdentity);
  expect(openProject({ options: { experimentalInlineCommonTypes: false } }).result).toEqual(
    shared.result,
  );
  const before = transform(source, path, shared.project, true);
  const result = transform(source, path, inlined.project, true);
  expect(result.diagnostics).toBeUndefined();
  expect(result.text).not.toMatch(/\b__Type\d+\b/);
  expect(result.text.startsWith("export interface paths {\n")).toBe(true);
  expect(result.text).toContain('"/pets/23": {\n    parameters: {\n      path?: never;');
  expect(result.text).toContain("headers: {\n            [name: string]: unknown;");
  expect(result.text).toContain("labels?: string[];");
  expect(result.text).not.toMatch(/\b__(EmptyParameters|ResponseHeaders)\b/);
  const plain = transform(source, path, inlined.project);
  expect(plain.text).toContain("schemas: {\n    Pet: {");
  expect(plain.text).toContain('"名前🐾"?: string;');
  for (const [start, length, original, originalLength, kind] of result.mappings ?? []) {
    if (kind === 0) {
      expect(result.text.slice(start, start + length)).toBe(
        source.slice(original, original + originalLength),
      );
    }
  }
  expect(transform(source, path, shared.project, true)).toEqual(before);
  const checked = checkSources({
    "shared.ts": before.text,
    "inline.ts": result.text,
    "consumer.ts": `import { expectTypeOf } from "vite-plus/test";
      import type * as shared from "./shared.js";
      import type * as inline from "./inline.js";
      expectTypeOf<inline.paths>().toEqualTypeOf<shared.paths>();
      expectTypeOf<inline.components>().toEqualTypeOf<shared.components>();
      expectTypeOf<inline.webhooks>().toEqualTypeOf<shared.webhooks>();`,
  });
  expect(checked.output).toBe("");
});

test("experimentalInlineCommonTypes must be a boolean mapper option", () => {
  const { project, result } = openProject({ options: { experimentalInlineCommonTypes: "true" } });
  expect(project.invalid).toBe(true);
  expect(result.optionDiagnostics).toEqual([
    {
      path: ["experimentalInlineCommonTypes"],
      messageText: "experimentalInlineCommonTypes must be a boolean.",
      code: 1010,
    },
  ]);
});

test.each([false, true])(
  "tuple element mappings point to the emitted properties with inline sharing set to %s",
  (experimentalInlineCommonTypes) => {
    const file = resolve("tests/fixtures/array-lengths.yaml");
    const schema = readFileSync(file, "utf8");
    const { project } = openProject({ options: { experimentalInlineCommonTypes } });
    const result = transform(schema, file, project, true, true);
    expect(result.diagnostics).toBeUndefined();
    const alias = result.text.match(/RecordsWithCursor: \(\[(__ArrayItem\d+)\]/)?.[1];
    expect(alias).toBeDefined();
    const definition = result.text.indexOf(`type ${alias} = {`);
    expect(definition).toBeGreaterThan(0);
    for (const key of ["startOffset", "continuationToken"]) {
      const generated = result.text.indexOf(`${key}: `);
      const original = schema.indexOf(`${key}: {type:`);
      expect(generated > definition).toBe(key === "startOffset");
      const ranges = result.mappings
        .filter(([start]) => start === generated)
        .map((mapping) => mapping.slice(0, 4));
      expect(ranges).toEqual([[generated, key.length, original, key.length]]);
    }
  },
);
