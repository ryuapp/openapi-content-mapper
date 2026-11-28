import { assert, expect, test } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import source coreModule from "../dist/core.wasm";
import { transform } from "../src/mapper.ts";

const wasm = (await WebAssembly.instantiate(coreModule)).exports;
const encoder = new TextEncoder();
const decoder = new TextDecoder("utf-8", { ignoreBOM: true });
const file = resolve("tests/fixtures/unicode-mappings.yaml");
const fixture = readFileSync(file, "utf8");

for (const [name, text, prefix] of [
  ["sparse Unicode", "ASCII before é 猫 🐾 é 𠮷 and after", ""],
  ["BOM and Unicode comments", "é 猫 🐾", "\uFEFF# é 猫 🐾\n"],
  ["adjacent surrogate pairs", "🐾𠮷😀\u{10000}\u{10FFFF}", ""],
  ["unpaired surrogates in source comments", "é猫🐾", "# \uD800a\uDC00b\uD800\uD800\uDC00c\n"],
  ["4095 repeated Unicode characters", "猫".repeat(4095), ""],
  ["4096 repeated Unicode characters", "猫".repeat(4096), ""],
  ["4097 repeated Unicode characters", "猫".repeat(4097), ""],
  ["dense two-byte characters", "é".repeat(4200), ""],
  ["dense surrogate pairs", "🐾".repeat(4200), ""],
  ["dense mixed Unicode", "é猫🐾".repeat(1500), "\uFEFF# 🐾\n"],
]) {
  test(`UTF-16 mappings match independently decoded byte spans for ${name}`, () => {
    const source =
      prefix +
      fixture.replace("description: Unicode mappings", `description: ${JSON.stringify(text)}`);
    const actual = transform(source, file);
    assert.strictEqual(actual.diagnostics, undefined);
    const input = encoder.encode(source);
    const pointer = wasm.input_ptr(input.length) >>> 0;
    new Uint8Array(wasm.memory.buffer, pointer, input.length).set(input);
    assert.strictEqual(wasm.transform(input.length, true), 0);
    const output = new Uint8Array(
      wasm.memory.buffer,
      wasm.output_ptr() >>> 0,
      wasm.output_len() >>> 0,
    );
    assert.strictEqual(actual.text, decoder.decode(output));
    const spans = new DataView(
      wasm.memory.buffer,
      wasm.spans_ptr() >>> 0,
      (wasm.spans_len() >>> 0) * 16,
    );
    const expected = [];
    const utf16 = (bytes, offset) => decoder.decode(bytes.subarray(0, offset)).length;
    for (let offset = 0; offset < spans.byteLength; offset += 16) {
      const start = spans.getUint32(offset, true),
        length = spans.getUint32(offset + 4, true);
      const original = spans.getUint32(offset + 8, true),
        originalLength = spans.getUint32(offset + 12, true);
      expected.push([
        utf16(output, start),
        utf16(output, start + length) - utf16(output, start),
        utf16(input, original),
        utf16(input, original + originalLength) - utf16(input, original),
        1,
        249,
      ]);
    }
    assert.deepStrictEqual(actual.mappings, expected);
    assert.ok(
      actual.mappings.some(
        ([start, length]) => actual.text.slice(start, start + length) === '"/é猫🐾"',
      ),
    );
  });
}

test("native UTF-16 conversion is repeatable for both sparse and dense input", () => {
  for (const count of [0, 1, 4095, 4096, 4097]) {
    const source =
      'openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Data:\n      type: string\n      description: "' +
      "猫".repeat(count) +
      '"\n';
    const input = encoder.encode(source);
    const pointer = wasm.input_ptr(input.length) >>> 0;
    new Uint8Array(wasm.memory.buffer, pointer, input.length).set(input);
    assert.strictEqual(wasm.transform(input.length, true), 0);
    const output = new Uint8Array(
      wasm.memory.buffer,
      wasm.output_ptr() >>> 0,
      wasm.output_len() >>> 0,
    ).slice();
    const spanBytes = () =>
      new Uint8Array(wasm.memory.buffer, wasm.spans_ptr() >>> 0, (wasm.spans_len() >>> 0) * 16);
    const before = spanBytes().slice();
    const expected = new DataView(before.buffer.slice(0));
    for (let offset = 0; offset < expected.byteLength; offset += 16) {
      for (const [column, bytes] of [
        [0, output],
        [8, input],
      ]) {
        const start = expected.getUint32(offset + column, true);
        const end = start + expected.getUint32(offset + column + 4, true);
        const converted = decoder.decode(bytes.subarray(0, start)).length;
        expected.setUint32(offset + column, converted, true);
        expected.setUint32(
          offset + column + 4,
          decoder.decode(bytes.subarray(0, end)).length - converted,
          true,
        );
      }
    }
    const status = wasm.spans_utf16();
    assert.strictEqual(status, 0);
    assert.deepStrictEqual(spanBytes(), new Uint8Array(expected.buffer));
    assert.strictEqual(wasm.spans_utf16(), status);
    assert.deepStrictEqual(spanBytes(), new Uint8Array(expected.buffer));
  }
});

test("ASCII YAML can still need UTF-16 conversion for generated positions", () => {
  const source = [
    "openapi: 3.1.0",
    "paths: {}",
    "components:",
    "  schemas:",
    "    Data:",
    '      description: "\\U0001F43E"',
    "      properties:",
    "        after: {type: string}",
  ].join("\n");
  const result = transform(source, file);
  assert.isUndefined(result.diagnostics);
  expect(result.text).toMatchSnapshot("result");
  const generated = result.text.indexOf('"after"');
  assert.includeDeepMembers(result.mappings, [[generated, 7, source.indexOf("after:"), 5, 1, 249]]);
});
