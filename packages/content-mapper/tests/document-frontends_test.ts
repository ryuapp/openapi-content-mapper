import { assert, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";

const model = {
  openapi: "3.1.0",
  paths: {},
  components: {
    schemas: {
      Data: {
        type: "object",
        required: ["type", "Type"],
        properties: {
          type: { type: "string", const: "猫🐾" },
          Type: { type: "integer", default: 42 },
          properties: { type: ["string", "null"] },
        },
      },
      Alias: { $ref: "#/components/schemas/Data" },
    },
  },
};
const yaml = `openapi: 3.1.0
paths: {}
components:
  schemas:
    Data: &data
      type: object
      required: [type, Type]
      properties:
        type: {type: string, const: '猫🐾'}
        Type: {type: integer, default: 42}
        properties: {type: [string, 'null']}
    Alias: {$ref: '#/components/schemas/Data'}
`;

test("JSON and YAML frontends generate equivalent types", () => {
  const fromYaml = transform(yaml, "api.openapi.yaml");
  const fromJson = transform(JSON.stringify(model), "api.json");
  assert.strictEqual(fromYaml.diagnostics, undefined);
  assert.strictEqual(fromJson.diagnostics, undefined);
  assert.strictEqual(fromYaml.text, fromJson.text);
});

test("YAML aliases keep their parsed values after temporary parser storage is released", () => {
  const source = yaml.replace("Alias: {$ref: '#/components/schemas/Data'}", "Alias: *data");
  const result = transform(source, "api.openapi.yaml");
  const expected = transform(
    JSON.stringify({
      ...model,
      components: {
        schemas: { Data: model.components.schemas.Data, Alias: model.components.schemas.Data },
      },
    }),
    "api.json",
  );
  assert.strictEqual(result.diagnostics, undefined);
  assert.strictEqual(result.text, expected.text);
});
