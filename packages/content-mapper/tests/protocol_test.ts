import { Buffer } from "node:buffer";
import { assert, expect, test, vi } from "vite-plus/test";
import { readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { createMapper, encodeFrames, readResponses, requestMapper } from "./protocol.ts";

for (const encoding of ["utf-8", "utf-16"]) {
  test(`navigation mappings are exact with ${encoding} protocol offsets`, async () => {
    const source = readFileSync(resolve("tests/fixtures/navigation.openapi.jsonc"), "utf8");
    const messages = [
      { id: 1, method: "initialize", params: { positionEncodings: [encoding] } },
      { id: 2, method: "openProject", params: { projectHandle: "navigation" } },
      {
        id: 3,
        method: "transform",
        params: { projectHandle: "navigation", fileName: "/api.openapi.jsonc", content: source },
      },
    ];
    const responses = await requestMapper(messages);
    const result = responses.find((response) => response.id === 3)?.result;
    assert.ok(result);
    assert.strictEqual(result.diagnostics, undefined);
    const sourceUnits = encoding === "utf-8" ? Buffer.from(source) : source;
    const generatedUnits = encoding === "utf-8" ? Buffer.from(result.text) : result.text;
    const editable = result.mappings.filter((mapping) => mapping[4] === 0);
    const names = new Set(
      editable.map(([start, length]) => generatedUnits.slice(start, start + length).toString()),
    );
    for (const name of [
      "Pet",
      "name",
      "kind",
      "city",
      "label",
      "bodyField",
      "queryField",
      "headerField",
      "inlineField",
      "nodeField",
    ]) {
      assert.ok(names.has(name), `editable mapping: ${name}`);
    }
    for (const [start, length, original, originalLength, , features] of editable) {
      assert.deepStrictEqual(
        generatedUnits.slice(start, start + length),
        sourceUnits.slice(original, original + originalLength),
      );
      assert.ok(features & 256);
    }
  });
}

test("queued transform responses retain independent escaped UTF-8 payloads", async () => {
  const descriptions = ["a".repeat(96 * 1024) + ' "\\\u0000\b\f\t 猫🐾', "second response"];
  const requests = [
    { id: 1, method: "initialize", params: { positionEncodings: ["utf-16"] } },
    { id: 2, method: "openProject", params: { projectHandle: "wire" } },
    ...descriptions.map((description, i) => ({
      id: `引用${i}`,
      method: "transform",
      params: {
        projectHandle: "wire",
        fileName: "/wire.openapi.json",
        content: JSON.stringify({
          openapi: "3.1.0",
          paths: {},
          components: { schemas: { Value: { description, type: "string" } } },
        }),
      },
    })),
  ];
  const send = await createMapper();
  const output = send(encodeFrames(requests));
  const responses = readResponses(output);
  assert.deepStrictEqual(Buffer.concat(output), encodeFrames(responses));
  assert.deepStrictEqual(
    responses.map((response) => response.id),
    [1, 2, "引用0", "引用1"],
  );
  for (const [i, description] of descriptions.entries()) {
    const { result } = responses[i + 2];
    assert.isUndefined(result.diagnostics);
    const lines = result.text.split("\n").map((line) => line.trimStart());
    assert.deepStrictEqual(
      lines.filter((line) => line.startsWith("* ")),
      ["* " + description],
    );
    assert.isNotEmpty(result.mappings);
  }
});

test("protocol handles fragmented UTF-8 frames and multiple messages after a parse error", async () => {
  const source = `\uFEFF# ${"🐾é猫".repeat(10000)}\nopenapi: 3.1.0\npaths:\n  /pets:\n    get:\n      responses: {200: {description: Found}}\n`;
  const requests = [
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { positionEncodings: ["utf-16"] },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "openProject",
      params: { projectHandle: "stream" },
    }),
    "{",
    JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: { projectHandle: "stream", fileName: "/stream.openapi.yaml", content: source },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 4,
      method: "closeProject",
      params: { projectHandle: "stream" },
    }),
  ];
  const input = encodeFrames(requests);
  const sizes = [1, 2, 5, 4093, 65537, 3, 257];
  const chunks = [];
  for (let index = 0, offset = 0; offset < input.length; index++) {
    const end = Math.min(offset + sizes[index % sizes.length], input.length);
    chunks.push(input.subarray(offset, end));
    offset = end;
  }
  const send = await createMapper();
  const responses = readResponses(send(...chunks));
  assert.deepStrictEqual(
    responses.map((response) => response.id),
    [1, 2, null, 3, 4],
  );
  assert.strictEqual(responses[2].error.code, -32700);
  assert.strictEqual(responses[3].result.diagnostics, undefined);
  expect(responses[3].result.text).toMatchSnapshot("responses[3].result");
  assert.ok(responses[3].result.mappings.some(([, , start]) => start === source.indexOf("/pets")));
});

test("a transform split inside its metadata shares the last chunk with the next request", async () => {
  const content =
    "openapi: 3.1.0\npaths:\n  /猫:\n    get:\n      responses: {'200': {description: ok}}\n# " +
    "🐾".repeat(20_000) +
    '\\"';
  const bytes = encodeFrames([
    { method: "openProject", params: { projectHandle: "p" } },
    { id: 1, method: "transform", params: { projectHandle: "p", fileName: "/a.yaml", content } },
    { id: 2, method: "closeProject", params: { projectHandle: "p" } },
  ]);
  const first = bytes.indexOf('"content":"') + 4;
  const last = bytes.lastIndexOf("Content-Length:") - 1;
  const send = await createMapper();
  const expected = Buffer.concat(send(bytes));
  assert.ok(expected.includes("/猫"), expected.toString());
  using concat = vi.spyOn(Buffer, "concat");
  const output = send(bytes.subarray(0, first), bytes.subarray(first, last), bytes.subarray(last));
  expect(concat).not.toHaveBeenCalled();
  assert.deepStrictEqual(Buffer.concat(output), expected);
});

test("protocol recovers from malformed requests and reports UTF-8 offsets", async () => {
  const source = '\uFEFF{"title":"🐈","bad": }';
  const yamlSource = "\uFEFFtitle: 🐈\nvalues: [\n  *missing\n]\nnext: value\n";
  const validSource =
    "\uFEFFopenapi: 3.1.0\ninfo: {title: 🐈, version: one}\npaths:\n  /pets:\n    get:\n      responses: {200: {description: ok}}\n";
  const requests = [
    "{",
    JSON.stringify({
      jsonrpc: "2.0",
      id: 1,
      method: "initialize",
      params: { positionEncodings: ["utf-8"] },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 2,
      method: "openProject",
      params: { projectHandle: "test" },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: { projectHandle: "test", fileName: "/invalid.openapi", content: source },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 31,
      method: "transform",
      params: { projectHandle: "test", fileName: "/invalid.openapi.yaml", content: yamlSource },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 32,
      method: "transform",
      params: { projectHandle: "test", fileName: "/valid.openapi.yaml", content: validSource },
    }),
    JSON.stringify({
      jsonrpc: "2.0",
      id: 4,
      method: "closeProject",
      params: { projectHandle: "test" },
    }),
  ];
  const responses = await requestMapper(requests);
  assert.strictEqual(responses.length, 7);
  assert.strictEqual(responses[0].error.code, -32700);
  assert.strictEqual(responses[1].result.positionEncoding, "utf-8");
  assert.strictEqual(
    responses[3].result.diagnostics[0].start,
    Buffer.byteLength(source.slice(0, source.indexOf("}"))),
  );
  assert.strictEqual(
    responses[4].result.diagnostics[0].start,
    Buffer.byteLength(yamlSource.slice(0, yamlSource.indexOf("values:"))),
  );
  const mapped = responses[5].result;
  const generatedBytes = Buffer.from(mapped.text);
  const originalBytes = Buffer.from(validSource);
  assert.ok(
    mapped.mappings.some(
      ([start, length, original, originalLength]) =>
        generatedBytes.subarray(start, start + length).toString() === '"/pets"' &&
        originalBytes.subarray(original, original + originalLength).toString() === "/pets",
    ),
  );
  for (const [start, length, original, originalLength] of mapped.mappings) {
    assert.deepStrictEqual(
      generatedBytes.subarray(start, start + length),
      Buffer.concat([
        Buffer.from('"'),
        originalBytes.subarray(original, original + originalLength),
        Buffer.from('"'),
      ]),
    );
  }
  assert.strictEqual(responses[6].id, 4);
});

test("missing local reference diagnostics use UTF-8 offsets", async () => {
  const ref = "#/components/schemas/Missing";
  const content = `openapi: 3.1.0\ninfo: {title: 🐈, version: '1'}\npaths: {}\ncomponents:\n  schemas:\n    Ref: {$ref: '${ref}'}\n`;
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: ["utf-8"] } },
    { jsonrpc: "2.0", id: 2, method: "openProject", params: { projectHandle: "test" } },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: { projectHandle: "test", fileName: "/api.openapi.yaml", content },
    },
  ];
  const [, , response] = await requestMapper(requests);
  assert.strictEqual(
    response.result.diagnostics[0].start,
    Buffer.byteLength(content.slice(0, content.indexOf(ref))),
  );
});

test("unregistered reference diagnostics use UTF-8 offsets", async () => {
  const ref = "./references/not-registered.yaml#/Value";
  const content = `openapi: 3.1.0\ninfo: {title: 🐈, version: '1'}\npaths: {}\ncomponents:\n  schemas:\n    Ref: {$ref: '${ref}'}\n`;
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: ["utf-8"] } },
    {
      jsonrpc: "2.0",
      id: 2,
      method: "openProject",
      params: {
        projectHandle: "test",
        configFileName: resolve("tests/fixtures/tsconfig.json"),
        options: { referenceFiles: ["references/user.yaml"] },
      },
    },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: {
        projectHandle: "test",
        fileName: resolve("tests/fixtures/api.openapi.yaml"),
        content,
      },
    },
  ];
  const [, , response] = await requestMapper(requests);
  assert.strictEqual(
    response.result.diagnostics[0].start,
    Buffer.byteLength(content.slice(0, content.indexOf(ref))),
  );
});

test("bundled missing root reference diagnostics use UTF-8 offsets", async () => {
  const ref = "#/components/schemas/Missing";
  const content = `openapi: 3.1.0\ninfo: {title: 🐈, version: '1'}\npaths: {}\ncomponents:\n  schemas:\n    Bad: {$ref: '${ref}'}\n    User: {$ref: './references/user.yaml#category'}\n`;
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: ["utf-8"] } },
    {
      jsonrpc: "2.0",
      id: 2,
      method: "openProject",
      params: {
        projectHandle: "test",
        configFileName: resolve("tests/fixtures/tsconfig.json"),
        options: { referenceFiles: ["references/user.yaml"] },
      },
    },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: {
        projectHandle: "test",
        fileName: resolve("tests/fixtures/api.openapi.yaml"),
        content,
      },
    },
  ];
  const [, , response] = await requestMapper(requests);
  assert.strictEqual(
    response.result.diagnostics[0].start,
    Buffer.byteLength(content.slice(0, content.indexOf(ref))),
  );
});

test("external reference source mappings use UTF-8 offsets in the root document", async () => {
  const fileName = resolve("tests/fixtures/external.yaml");
  const content = readFileSync(fileName, "utf8").replace(
    "External references",
    "External 🐈 references",
  );
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: ["utf-8"] } },
    {
      jsonrpc: "2.0",
      id: 2,
      method: "openProject",
      params: {
        projectHandle: "test",
        configFileName: resolve("tests/fixtures/tsconfig.json"),
        options: {
          referenceFiles: [
            "references/category.yaml",
            "references/user.yaml",
            "references/animal.yaml",
            "references/dog.yaml",
          ],
        },
      },
    },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: { projectHandle: "test", fileName, content },
    },
  ];
  const responses = await requestMapper(requests);
  const result = responses[2].result;
  const generated = Buffer.from(result.text);
  const source = Buffer.from(content);
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        generated.subarray(start, start + length).toString() === '"/categories"' &&
        source.subarray(original, original + originalLength).toString() === "/categories",
    ),
  );
  assert.ok(
    result.mappings.some(
      ([start, length, original, originalLength]) =>
        generated.subarray(start, start + length).toString() === "Category" &&
        source.subarray(original, original + originalLength).toString() ===
          "./references/category.yaml#category",
    ),
  );
  const projections = result.mappings.filter(
    ([start, length, original, originalLength, kind, features]) =>
      generated.subarray(start, start + length).toString() === "ArrayOrObject" &&
      source.subarray(original, original + originalLength).toString() === "ArrayOrObject" &&
      kind === 0 &&
      (features & 256) !== 0,
  );
  assert.ok(projections.length >= 1);
  const sorted = result.mappings.toSorted((a, b) => a[0] - b[0]);
  for (let i = 1; i < sorted.length; i++) {
    assert.ok(sorted[i - 1][0] + sorted[i - 1][1] <= sorted[i][0]);
  }
});

const open = (id, handle, root) => ({
  jsonrpc: "2.0",
  id,
  method: "openProject",
  params: {
    projectHandle: handle,
    configFileName: join(root, "tsconfig.json"),
    options: { referenceFiles: ["types.yaml"] },
  },
});
test("project handles isolate reference snapshots and close independently", async () => {
  const dir = resolve("tests/fixtures/reference-project");
  const a = join(dir, "a");
  const b = join(dir, "b");
  const content = `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Value: {$ref: './types.yaml#/Value'}\n`;

  const transform = (id, handle, root) => ({
    jsonrpc: "2.0",
    id,
    method: "transform",
    params: { projectHandle: handle, fileName: join(root, "api.yaml"), content },
  });
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: ["utf-16"] } },
    open(2, "a", a),
    open(3, "b", b),
    transform(4, "a", a),
    transform(5, "b", b),
    {
      jsonrpc: "2.0",
      id: 51,
      method: "transform",
      params: {
        projectHandle: "a",
        fileName: join(a, "types.yaml"),
        content: readFileSync(join(a, "types.yaml"), "utf8"),
      },
    },
    {
      jsonrpc: "2.0",
      id: 52,
      method: "transform",
      params: {
        projectHandle: "b",
        fileName: join(b, "types.yaml"),
        content: readFileSync(join(b, "types.yaml"), "utf8"),
      },
    },
    { jsonrpc: "2.0", id: 6, method: "closeProject", params: { projectHandle: "a" } },
    transform(7, "b", b),
    { jsonrpc: "2.0", method: "closeProject", params: { projectHandle: "b" } },
    { jsonrpc: "2.0", method: "unknownNotification" },
    transform(8, "a", a),
    transform(9, "b", b),
  ];
  const responses = await requestMapper(requests);
  assert.strictEqual(responses.length, requests.length - 2);
  assert.deepStrictEqual(responses[1].result.watchedFiles, [join(a, "types.yaml")]);
  assert.deepStrictEqual(responses[2].result.watchedFiles, [join(b, "types.yaml")]);
  assert.notStrictEqual(responses[1].result.configIdentity, responses[2].result.configIdentity);
  expect(responses[3].result.text).toMatchSnapshot("responses[3].result");
  expect(responses[4].result.text).toMatchSnapshot("responses[4].result");
  expect(responses[5].result.text).toMatchSnapshot("responses[5].result");
  expect(responses[6].result.text).toMatchSnapshot("responses[6].result");
  assert.strictEqual(responses[8].result.text, responses[4].result.text);
  assert.strictEqual(responses[9].error.code, -32602);
  assert.strictEqual(responses[10].error.code, -32602);
});

test("reopening a project after correcting referenceFiles clears the option diagnostic", async () => {
  const fileName = resolve("tests/fixtures/api.openapi.yaml");
  const configFileName = resolve("tests/fixtures/tsconfig.json");
  const content =
    "openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    User: {$ref: './references/user.yaml#category'}\n";
  const requests = [
    { jsonrpc: "2.0", id: 1, method: "initialize", params: { positionEncodings: ["utf-16"] } },
    {
      jsonrpc: "2.0",
      id: 2,
      method: "openProject",
      params: { projectHandle: "test", configFileName, options: { referenceFiles: null } },
    },
    {
      jsonrpc: "2.0",
      id: 3,
      method: "transform",
      params: { projectHandle: "test", fileName, content },
    },
    {
      jsonrpc: "2.0",
      id: 4,
      method: "openProject",
      params: {
        projectHandle: "test",
        configFileName,
        options: { referenceFiles: ["references/user.yaml"] },
      },
    },
    {
      jsonrpc: "2.0",
      id: 5,
      method: "transform",
      params: { projectHandle: "test", fileName, content },
    },
  ];
  const responses = await requestMapper(requests);
  assert.deepStrictEqual(responses[1].result.optionDiagnostics[0].path, ["referenceFiles"]);
  assert.strictEqual(responses[2].result.diagnostics[0].code, 1010);
  assert.deepStrictEqual(responses[3].result.optionDiagnostics, []);
  assert.strictEqual(responses[4].result.diagnostics, undefined);
  expect(responses[4].result.text).toMatchSnapshot("responses[4].result");
});
