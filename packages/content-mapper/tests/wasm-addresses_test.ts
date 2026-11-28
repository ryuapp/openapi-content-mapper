import { Buffer } from "node:buffer";
import { assert, test, vi } from "vite-plus/test";

test("the mapper reads input, output, mappings and errors above the signed i32 boundary", async () => {
  // Reserve virtual memory above 2 GiB, but touch only a few bytes. Wasm i32
  // exports report these valid unsigned addresses as negative JS numbers.
  const memory = new WebAssembly.Memory({ initial: 32769 });
  const address = 0x80000000;
  const encoder = new TextEncoder();
  const decoder = new TextDecoder();
  const source = "openapi: 3.1.0\ninfo: {title: 🐾, version: one}\npaths: {}\n";
  const output = 'export type Title = "🐾";';
  const outputBytes = encoder.encode(output);
  const errorBytes = encoder.encode("Invalid");
  const original = source.indexOf("🐾");
  const generated = output.indexOf("🐾");
  let received = "";
  new Uint8Array(memory.buffer, address + 1024, outputBytes.length).set(outputBytes);
  new Uint8Array(memory.buffer, address + 2048, errorBytes.length).set(errorBytes);
  const spans = new DataView(memory.buffer, address + 4096, 16);
  for (const [index, value] of [
    Buffer.byteLength(output.slice(0, generated)),
    4,
    Buffer.byteLength(source.slice(0, original)),
    4,
  ].entries()) {
    spans.setUint32(index * 4, value, true);
  }
  const instantiate = vi.spyOn(WebAssembly, "instantiate").mockImplementation(async () => ({
    exports: {
      memory,
      input_ptr: () => address | 0,
      output_ptr: () => (address + 1024) | 0,
      output_len: () => outputBytes.length,
      spans_ptr: () => (address + 4096) | 0,
      spans_len: () => 1,
      spans_utf16: () => 1,
      error_offset: () => 1,
      error_name_ptr: () => (address + 2048) | 0,
      error_name_len: () => errorBytes.length,
      transform(length: number) {
        received = decoder.decode(new Uint8Array(memory.buffer, address, length));
        return received === "bad" ? 1 : 0;
      },
    },
  }));
  let transform;
  try {
    ({ transform } = await import("../src/mapper.ts?unsigned-addresses"));
  } finally {
    instantiate.mockRestore();
  }
  const result = transform(source, "/api.openapi.yaml");
  assert.strictEqual(received, source);
  assert.strictEqual(result.text, output);
  assert.deepStrictEqual(result.mappings, [[generated, 2, original, 2, 1, 249]]);
  assert.strictEqual(result.diagnostics, undefined);
  const invalid = transform("bad", "/invalid.openapi.yaml");
  assert.strictEqual(
    invalid.diagnostics[0].messageText,
    "Invalid or unsupported JSON/JSONC/YAML (Invalid).",
  );
  assert.strictEqual(invalid.diagnostics[0].start, 1);
});
