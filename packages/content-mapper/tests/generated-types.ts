import { assert } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { checkSources } from "./compiler.ts";

export function fixtureTypes(file: string) {
  return readFileSync(`tests/snapshots/types/${file}.snap.ts`, "utf8").replaceAll("\r\n", "\n");
}

export function assertTypes(text: string, types: Record<string, string>) {
  const checks = Object.entries(types).map(
    ([actual, expected]) => `expectTypeOf<${actual}>().toEqualTypeOf<${expected}>();`,
  );
  const result = checkSources({
    "generated.ts": text,
    "consumer.ts": [
      'import { expectTypeOf } from "vite-plus/test";',
      'import type * as api from "./generated.js";',
      ...checks,
    ].join("\n"),
  });
  assert.strictEqual(result.diagnostics.length, 0, result.output);
}
