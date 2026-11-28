import { assert, test, vi } from "vite-plus/test";
import source coreModule from "../dist/core.wasm";

test("input encoding preserves complete documents across capacity changes and Wasm memory growth", async () => {
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The locally built Wasm module defines this ABI; its exports are covered by runtime tests.
  const actual = (await WebAssembly.instantiate(coreModule)).exports as unknown as {
    memory: WebAssembly.Memory;
    input_ptr(length: number): number;
    input_reserve(length: number, written: number): number;
    input_utf16_ptr(units: number): number;
    encode_utf16(units: number, offset: number): number;
    transform(length: number, yaml: boolean): number;
    spans_utf16(): number;
  };
  let pointer = 0;
  const transferUnits: number[] = [];
  const preservedLengths: number[] = [];
  let received: Uint8Array = new Uint8Array();
  const instantiate = vi.spyOn(WebAssembly, "instantiate").mockImplementation(async () => ({
    exports: {
      ...actual,
      input_ptr(length: number) {
        pointer = actual.input_ptr(length) >>> 0;
        return pointer;
      },
      input_reserve(length: number, written: number) {
        preservedLengths.push(written);
        pointer = actual.input_reserve(length, written) >>> 0;
        return pointer;
      },
      input_utf16_ptr(units: number) {
        transferUnits.push(units);
        const source = actual.input_utf16_ptr(units) >>> 0;
        return source;
      },
      encode_utf16(units: number, offset: number) {
        const length = actual.encode_utf16(units, offset);
        actual.memory.grow(1);
        return length;
      },
      transform(length: number, yaml: boolean) {
        received = new Uint8Array(actual.memory.buffer, pointer, length).slice();
        const result = actual.transform(length, yaml);
        actual.memory.grow(1);
        return result;
      },
      spans_utf16() {
        const result = actual.spans_utf16();
        actual.memory.grow(1);
        return result;
      },
    },
  }));
  let transform: typeof import("../src/mapper.ts").transform;
  try {
    ({ transform } = await import(new URL("../src/mapper.ts?growing-input", import.meta.url).href));
  } finally {
    instantiate.mockRestore();
  }
  const encoder = new TextEncoder();
  for (const value of [
    "ASCII",
    "é猫🐾".repeat(5000),
    "short",
    "猫".repeat(40000),
    "🐾".repeat(65000),
    "a".repeat(65533) + "🐾猫" + "b".repeat(70000),
    "a".repeat(65533) + "\uD800x\uDC00" + "猫".repeat(70000),
    "\uD800a\uDC00",
    "done",
  ]) {
    const source =
      "# " +
      value +
      '\nopenapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {type: string, const: "ok"}\n';
    const result = transform(source, "/input.openapi.yaml");
    assert.deepStrictEqual(received, encoder.encode(source));
    assert.strictEqual(result.diagnostics, undefined);
    assert.deepStrictEqual(
      result.text.split("\n").filter((line) => line.trimStart().startsWith('"Value":')),
      ['    "Value": "ok";'],
    );
    assert.ok(result.mappings?.length);
    for (const [generated, length, original, originalLength] of result.mappings) {
      const generatedName = result.text.slice(generated, generated + length);
      assert.ok(
        generatedName === source.slice(original, original + originalLength) ||
          generatedName === '"' + source.slice(original, original + originalLength) + '"',
      );
    }
  }
  const invalid = "# 猫🐾\nopenapi: [\n";
  assert.ok(transform(invalid, "/invalid.openapi.yaml").diagnostics?.length);
  assert.deepStrictEqual(received, encoder.encode(invalid));
  assert.strictEqual(
    transform("openapi: 3.1.0\npaths: {}\n", "/input.openapi.yaml").diagnostics,
    undefined,
  );
  assert.ok(transferUnits.length > 4);
  assert.ok(transferUnits.every((units) => units > 0 && units <= 64 * 1024));
  assert.ok(preservedLengths.some((length) => length > 0));
});
