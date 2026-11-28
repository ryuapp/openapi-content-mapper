import process from "node:process";
import { assert, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { basename, extname, resolve } from "node:path";
import { transform } from "../src/mapper.ts";
import { checkSources } from "./compiler.ts";
const generationDocuments = JSON.parse(process.env.OPENAPI_GENERATION_DOCUMENTS || "[]");
assert.ok(
  Array.isArray(generationDocuments) &&
    generationDocuments.every((file) => typeof file === "string" && file.length > 0),
  "OPENAPI_GENERATION_DOCUMENTS must be a JSON array of file paths",
);

function checkDocument(document) {
  const file = resolve(document);
  assert.strictEqual(extname(file).toLowerCase(), ".yaml", "supply a YAML OpenAPI document");
  const result = transform(readFileSync(file, "utf8"), file);
  assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
  const checked = checkSources({
    "schema.ts": result.text,
    "consumer.ts": `
      import { expectTypeOf } from 'vite-plus/test';
      import type { paths, components, webhooks } from './schema.js';
      expectTypeOf<paths>().not.toBeAny();
      expectTypeOf<components>().not.toBeAny();
      expectTypeOf<webhooks>().not.toBeAny();
      type AnyPaths = { [K in keyof paths]: 0 extends (1 & paths[K]) ? K : never }[keyof paths];
      expectTypeOf<AnyPaths>().toBeNever();
    `,
  });
  assert.strictEqual(checked.diagnostics.length, 0, checked.output);
}

if (generationDocuments.length === 0) {
  test.skip("supplied OpenAPI documents generate valid declarations", () => {});
}

for (const document of new Set(generationDocuments)) {
  test(
    `all paths in ${basename(document)} generate valid declarations independently`,
    {
      timeout: 60000,
    },
    () => {
      checkDocument(document);
    },
  );
}
