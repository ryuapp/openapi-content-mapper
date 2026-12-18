import { assert, expect, test, vi } from "vite-plus/test";
import { createClient } from "./client.ts";
import { serializeBody } from "./body.ts";

test("JSON serialization preserves explicit JSON content types and caller headers", () => {
  for (const contentType of [
    "application/json",
    "application/json ; charset=utf-8",
    "application/problem+json; charset=utf-8",
    "Application/JSON",
  ]) {
    const headers = new Headers({ "content-type": contentType });
    assert.strictEqual(serializeBody({ count: 0 }, headers), '{"count":0}');
    assert.strictEqual(headers.get("content-type"), contentType);
  }
});

test.each([
  [null, "null"],
  [false, "false"],
  [0, "0"],
  ["", '""'],
] as const)("serializes the JSON body %j with its original value", (body, expected) => {
  const headers = new Headers();
  assert.strictEqual(serializeBody(body, headers), expected);
  assert.strictEqual(headers.get("content-type"), "application/json");
});

test.each(["application/json-seq", "application/vnd.example+json-seq"])(
  "preserves preformatted records sent as %s",
  (contentType) => {
    const headers = new Headers({ "content-type": contentType });
    const records = '\u001e{"count":1}\n\u001e{"count":2}\n';
    assert.strictEqual(serializeBody(records, headers), records);
    assert.strictEqual(headers.get("content-type"), contentType);
  },
);

test("native URL-encoded bodies reach fetch unchanged", async () => {
  const calls = [];
  const api = createClient({
    fetch: async (_url, init) => {
      calls.push(init);
      return new Response(null, { status: 204 });
    },
  });
  const body = new URLSearchParams({ name: "Demo & Alt" });
  await api.request("/form", { method: "POST", body });
  assert.strictEqual(calls[0].body, body);
  assert.strictEqual(calls[0].headers.has("content-type"), false);
  await api.request("/form", {
    method: "POST",
    body: body.toString(),
    headers: { "content-type": "application/x-www-form-urlencoded" },
  });
  assert.strictEqual(calls[1].body, "name=Demo+%26+Alt");
  assert.strictEqual(calls[1].headers.get("content-type"), "application/x-www-form-urlencoded");
});

test.each([
  ["ArrayBuffer", new ArrayBuffer(2)],
  ["Uint8Array", new Uint8Array([1, 2])],
  ["DataView", new DataView(new Uint8Array([0, 1, 2, 3]).buffer, 1, 2)],
  ["Blob", new Blob(["ok"])],
] as const)("preserves a %s body", (_name, body) => {
  const headers = new Headers();
  assert.strictEqual(serializeBody(body, headers), body);
  assert.strictEqual(headers.has("content-type"), false);
});

test("streaming uploads reach fetch unlocked and preserve their bytes", async () => {
  const bytes = new Uint8Array([0, 127, 255]);
  const body = new ReadableStream<Uint8Array>({
    start(controller) {
      controller.enqueue(bytes);
      controller.close();
    },
  });
  const fetcher = vi.fn<typeof fetch>(async (url, init) => {
    assert.strictEqual(init.body, body);
    assert.isFalse(body.locked);
    const request = new Request(url, init);
    assert.isFalse(request.headers.has("content-type"));
    assert.deepStrictEqual(new Uint8Array(await request.arrayBuffer()), bytes);
    return new Response();
  });
  const api = createClient({ baseUrl: "https://example.test", fetch: fetcher });
  await api.request("/upload", { method: "POST", body, duplex: "half" });
  assert.strictEqual(fetcher.mock.calls.length, 1);
});

test("bodySerializer can build multipart JSON parts with native boundaries", async () => {
  const headers = new Headers({ authorization: "Bearer token" });
  const payload = {
    metadata: { name: "Demo" },
    image: new File(["image"], "image.png", { type: "image/png" }),
  };
  let sent;
  const api = createClient({
    fetch: async (url, init) => {
      assert.strictEqual(init.headers.has("content-type"), false);
      sent = new Request(url, init);
      return new Response(null, { status: 204 });
    },
    baseUrl: "https://example.test",
  });
  await api.request("/upload", {
    method: "POST",
    headers,
    body: payload,
    bodySerializer: (body) => {
      assert.strictEqual(body, payload);
      const form = new FormData();
      form.set(
        "metadata",
        new Blob([JSON.stringify(body.metadata)], { type: "application/json" }),
        "metadata.json",
      );
      form.set("image", body.image);
      return form;
    },
  });
  const wire = (await sent.clone().text()).trimEnd().split("\r\n");
  const boundary = wire[0].slice(2);
  assert.isNotEmpty(boundary);
  assert.strictEqual(sent.headers.get("content-type"), `multipart/form-data; boundary=${boundary}`);
  assert.deepStrictEqual(
    wire.filter((line) => line.startsWith("--")),
    [`--${boundary}`, `--${boundary}`, `--${boundary}--`],
  );
  const form = await sent.formData();
  assert.strictEqual(form.get("metadata").type, "application/json");
  assert.strictEqual(await form.get("metadata").text(), '{"name":"Demo"}');
  assert.strictEqual(form.get("image").name, "image.png");
  assert.strictEqual(form.get("image").type, "image/png");
  assert.strictEqual(await form.get("image").text(), "image");
  assert.strictEqual(headers.has("content-type"), false);
});

test("bodySerializer outputs bypass JSON encoding and content type inference", async () => {
  const values = [
    '{"name":"Demo"}',
    new URLSearchParams({ name: "Demo & Alt" }),
    new Blob(["binary"]),
    new Uint8Array([1, 2]),
    new ArrayBuffer(2),
    new ReadableStream(),
    null,
    undefined,
  ];
  await Promise.all(
    values.map(async (value) => {
      let sent;
      const api = createClient({
        fetch: async (_url, init) => {
          sent = init;
          return new Response();
        },
      });
      await api.request("/body", {
        method: "POST",
        body: { name: "Demo" },
        bodySerializer: () => value,
      });
      assert.strictEqual(sent.body, value);
      assert.strictEqual(sent.headers.has("content-type"), false);
      await api.request("/body", {
        method: "POST",
        body: { name: "Demo" },
        bodySerializer: () => value,
        headers: { "content-type": "application/json" },
      });
      assert.strictEqual(sent.body, value);
      assert.strictEqual(sent.headers.get("content-type"), "application/json");
    }),
  );
});

test("bodySerializer skips absent bodies and serializes explicit null", async () => {
  let serialized = 0;
  const bodies = [];
  const api = createClient({
    fetch: async (_url, init) => {
      bodies.push(init.body);
      return new Response();
    },
  });
  const options = {
    bodySerializer: (body) => {
      serialized++;
      assert.strictEqual(body, null);
      return "null";
    },
  };
  await api.request("/body", { ...options, method: "POST" });
  await api.request("/body", { method: "POST", ...options, body: undefined });
  await api.request("/body", { method: "POST", ...options, body: null });
  assert.strictEqual(serialized, 1);
  assert.deepStrictEqual(bodies, [undefined, undefined, "null"]);
});

test("JSON conversion errors reject before fetch", async () => {
  const error = new Error("value cannot be serialized");
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const api = createClient({ fetch: fetcher });
  const body = {
    toJSON() {
      throw error;
    },
  };
  await expect(api.request("/records", { method: "POST", body })).rejects.toBe(error);
  assert.strictEqual(fetcher.mock.calls.length, 0);
});

test("the JSON request body comes from a single call to toJSON", () => {
  const toJSON = vi.fn(() => ({ count: 2 }));
  const body = serializeBody({ toJSON }, new Headers());
  assert.strictEqual(toJSON.mock.calls.length, 1);
  assert.strictEqual(body, '{"count":2}');
});
