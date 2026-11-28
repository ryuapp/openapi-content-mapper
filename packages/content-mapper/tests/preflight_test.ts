import { assert, test } from "vite-plus/test";
import source coreModule from "../dist/core.wasm";

const wasm = (await WebAssembly.instantiate(coreModule)).exports;

test("URI preflight retains context exclusions and every scope trigger", () => {
  const local = { type: "string" };
  const cases = [
    [{ components: { schemas: { Value: { $id: "value", type: "string" } } } }, 3],
    [{ components: { schemas: { Value: { $id: null, type: "string" } } } }, 3],
    [{ $self: "root.yaml" }, 3],
    [{ components: { schemas: { Value: { $self: "nested.yaml", type: "string" } } } }, 0],
    [{ components: { schemas: { Value: { $ref: "other.yaml#/Value" } } } }, 3],
    [{ components: { schemas: { Value: { $ref: "" } } } }, 3],
    [
      {
        components: {
          schemas: {
            Value: { type: "object", properties: { $id: local, $self: local, $ref: local } },
          },
        },
      },
      0,
    ],
    [
      {
        components: {
          schemas: {
            Value: {
              ...local,
              example: { $id: "example", $ref: "remote" },
              "x-data": { $id: "ignored" },
            },
          },
        },
      },
      0,
    ],
    ...["mapping", "defaultMapping"].flatMap((key) =>
      ["Base", "other.yaml#/Base", "#/components/schemas/Base"].map((ref) => [
        {
          components: {
            schemas: {
              Base: local,
              Value: {
                type: "object",
                discriminator: {
                  propertyName: "kind",
                  [key]: key === "mapping" ? { base: ref } : ref,
                },
              },
            },
          },
        },
        ref === "other.yaml#/Base" ? 3 : 0,
      ]),
    ),
  ] as const;
  for (const [extra, expected] of cases) {
    const input = new TextEncoder().encode(
      JSON.stringify({ openapi: "3.1.0", paths: {}, ...extra }),
    );
    const ptr = wasm.input_ptr(input.length) >>> 0;
    new Uint8Array(wasm.memory.buffer, ptr, input.length).set(input);
    assert.strictEqual(wasm.transform(input.length, false), expected, JSON.stringify(extra));
  }
});

test("skipping scalar metadata retains the original depth-limit diagnostic", () => {
  for (const depth of [98, 99, 100, 101]) {
    let nested: unknown = "leaf";
    for (let i = 0; i < depth; i++) {
      nested = i % 2 ? [nested] : { child: nested };
    }
    const input = new TextEncoder().encode(
      JSON.stringify({ openapi: "3.1.0", paths: {}, metadata: nested }),
    );
    const ptr = wasm.input_ptr(input.length) >>> 0;
    new Uint8Array(wasm.memory.buffer, ptr, input.length).set(input);
    assert.strictEqual(wasm.transform(input.length, false), depth >= 100 ? 2 : 0, "depth " + depth);
  }
});
