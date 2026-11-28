import { assertTypes } from "./generated-types.ts";
import { assert, test } from "vite-plus/test";
import { resolve } from "node:path";
import { transform } from "../src/mapper.ts";

const cases: [{ type: string; items?: { type: string } }, string][] = [
  [{ type: "string" }, "string"],
  [{ type: "integer" }, "number"],
  [{ type: "boolean" }, "boolean"],
  [{ type: "array", items: { type: "string" } }, "Array<string>"],
];

for (const location of ["path", "query", "header", "cookie"]) {
  for (const required of [false, true]) {
    for (const [schema, expected] of cases) {
      test(`${location} ${required ? "required" : "optional"} ${schema.type} parameter`, () => {
        const document = {
          openapi: "3.1.0",
          info: { title: "Parameter matrix", version: "1" },
          paths: {
            "/example/{value}": {
              get: {
                parameters: [{ name: "value", in: location, required, schema }],
                responses: { 204: { description: "No content" } },
              },
            },
          },
        };
        const result = transform(
          JSON.stringify(document),
          resolve("tests/fixtures/parameter-matrix.openapi"),
        );
        assert.strictEqual(result.diagnostics, undefined, JSON.stringify(result.diagnostics));
        const isRequired = required || location === "path";
        const fields = ["path", "query", "header", "cookie"].map((key) => {
          if (key !== location) {
            return `${key}?: never`;
          }
          const optional = isRequired ? "" : "?";
          return `${key}${optional}: { value${optional}: ${expected} }`;
        });
        assertTypes(result.text, {
          'api.paths["/example/{value}"]["get"]["parameters"]': `{ ${fields.join("; ")} }`,
        });
      });
    }
  }
}
