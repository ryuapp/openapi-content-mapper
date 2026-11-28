import { Buffer } from "node:buffer";
import { assert, test } from "vite-plus/test";
import source coreModule from "../dist/core.wasm";
import { transform } from "../src/mapper.ts";

const wasm = (await WebAssembly.instantiate(coreModule)).exports;

function check(text: string) {
  const output = wasm.input_ptr(Buffer.byteLength(text, "utf8")) >>> 0;
  const ptr = wasm.input_utf16_ptr(text.length) >>> 0;
  assert.notStrictEqual(ptr, 0);
  const source = Buffer.from(wasm.memory.buffer, ptr, text.length * 2);
  assert.strictEqual(source.write(text, "utf16le"), text.length * 2);
  const length = wasm.encode_utf16(text.length, 0) >>> 0;
  const actual = new Uint8Array(wasm.memory.buffer, output, length);
  assert.deepStrictEqual(
    actual,
    new Uint8Array(Buffer.from(text, "utf8")),
    "UTF-16 length " + text.length,
  );
}

test("Wasm UTF-16 transfer matches native UTF-8 encoding for every code unit", () => {
  const units = Array.from({ length: 65536 }, (_, i) => i);
  const text = units.map((unit) => String.fromCharCode(unit)).join("");
  check(text);
  // Worst-case expansion consumes the entire shared buffer without touching
  // unread UTF-16 units; all-ASCII input takes the vector path instead.
  check("\uFFFF".repeat(65537));
  check("A".repeat(65537));
});

test("UTF-16 transfer retains vector tails, alignment and surrogate replacement", () => {
  for (let padding = 0; padding < 33; padding++) {
    for (const middle of [
      "\0\x7F\u0080\u07FF\u0800\uFFFF",
      "猫😀",
      "\uD800",
      "\uDC00",
      "\uD800\uD800\uDC00",
      "\uDBFF\uDFFF",
      "\uDFFF\uDBFF",
    ]) {
      for (const tail of [0, 1, 15, 16, 17]) {
        check("x".repeat(padding) + middle + "y".repeat(tail));
      }
    }
  }
  check("");
});

test("UTF-16 chunks write at the requested offset and reject out-of-range writes", async () => {
  const core = (await WebAssembly.instantiate(coreModule)).exports;
  const ptr = core.input_ptr(1024) >>> 0;
  const memory = new Uint8Array(core.memory.buffer, ptr, 1024);
  memory.fill(0x78);
  const text = "猫😀\uD800";
  const source = core.input_utf16_ptr(text.length) >>> 0;
  Buffer.from(core.memory.buffer, source, text.length * 2).write(text, "utf16le");
  const length = core.encode_utf16(text.length, 17) >>> 0;
  const actual = new Uint8Array(core.memory.buffer, ptr, 1024);
  assert.deepStrictEqual(actual.subarray(17, 17 + length), new Uint8Array(Buffer.from(text)));
  assert.ok(actual.subarray(0, 17).every((byte) => byte === 0x78));
  assert.ok(actual.subarray(17 + length).every((byte) => byte === 0x78));
  const before = actual.slice();
  for (const [units, offset] of [
    [0xffffffff, 0],
    [text.length, 0xffffffff],
    [text.length, 1023],
  ]) {
    assert.strictEqual(core.encode_utf16(units, offset), 0);
    assert.deepStrictEqual(actual, before);
  }
});

test("large-input transfer preserves mappings, diagnostics and subsequent small documents", () => {
  const base =
    'openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {type: string}\n    Alias: {$ref: "#/components/schemas/Value"}\n';
  const expected = transform(base, "input.openapi.yaml");
  assert.strictEqual(expected.diagnostics, undefined);
  for (const text of ["A", "é猫😀", "\uD800x\uDC00", "\uFFFF"]) {
    const prefix = "\uFEFF# " + text.repeat(70000) + "\n";
    const result = transform(prefix + base, "input.openapi.yaml");
    assert.strictEqual(result.diagnostics, undefined);
    assert.strictEqual(result.text, expected.text);
    assert.deepStrictEqual(
      result.mappings,
      expected.mappings.map(([start, length, source, ...rest]) => [
        start,
        length,
        source + prefix.length,
        ...rest,
      ]),
    );
    const invalid = base.replace("schemas/Value", "schemas/Missing");
    const error = transform(prefix + invalid, "input.openapi.yaml");
    assert.strictEqual(
      error.diagnostics?.[0].start,
      prefix.length + invalid.indexOf("#/components/schemas/Missing"),
    );
    assert.deepStrictEqual(transform(base, "input.openapi.yaml"), expected);
  }
});

test("chunked Unicode JSONC transfer preserves comment offsets and schema mappings", () => {
  const base = JSON.stringify({
    openapi: "3.1.0",
    paths: {},
    components: {
      schemas: { Value: { type: "string" }, Alias: { $ref: "#/components/schemas/Value" } },
    },
  });
  const expected = transform(base, "input.openapi.jsonc");
  assert.strictEqual(expected.diagnostics, undefined);
  const prefix = "/* " + "a".repeat(65532) + "😀猫".repeat(70000) + " */\n";
  const result = transform(prefix + base, "input.openapi.jsonc");
  assert.strictEqual(result.diagnostics, undefined);
  assert.strictEqual(result.text, expected.text);
  assert.deepStrictEqual(
    result.mappings,
    expected.mappings.map(
      ([start, length, source, sourceLength, generatedFeatures, sourceFeatures]) => [
        start,
        length,
        source + prefix.length,
        sourceLength,
        generatedFeatures,
        sourceFeatures,
      ],
    ),
  );
});
