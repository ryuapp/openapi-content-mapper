import { assert, expect, test, vi } from "vite-plus/test";
import { createClient } from "./client.ts";

test("a missing method rejects before dispatch", async () => {
  const fetcher = vi.fn<typeof fetch>();
  const api = createClient({ fetch: fetcher });
  await expect(api.request("/health", {})).rejects.toThrow(
    new TypeError("A request method is required."),
  );
  assert.strictEqual(fetcher.mock.calls.length, 0);
});

test("all standard methods use the default fetch and forward their method", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response(null, { status: 204 }));
  const globalFetch = vi.spyOn(globalThis, "fetch").mockImplementation(fetcher);
  try {
    const client = createClient();
    assert.deepStrictEqual(Object.keys(client), ["request"]);
    for (const method of [
      "GET",
      "POST",
      "PUT",
      "PATCH",
      "DELETE",
      "HEAD",
      "OPTIONS",
      "TRACE",
      "QUERY",
    ]) {
      // oxlint-disable-next-line no-await-in-loop -- Check the recorded request before the next method runs.
      await client.request("/health", { method });
      const [url, init] = fetcher.mock.lastCall;
      assert.strictEqual(url, "/health");
      assert.strictEqual(init.method, method);
      assert.strictEqual(init.body, undefined);
      assert.strictEqual(init.headers.has("content-type"), false);
    }
    assert.strictEqual(fetcher.mock.calls.length, 9);
  } finally {
    globalFetch.mockRestore();
  }
});

test("client returns the exact native response without consuming success or error bodies", async () => {
  const calls = [];
  let supplied;
  const client = createClient({
    baseUrl: "https://example.test",
    fetch: async (url, init) => {
      calls.push([
        typeof url === "string" ? url : url instanceof URL ? url.href : url.url,
        init.method,
      ]);
      return (supplied = Response.json(
        { ok: calls.length === 1 },
        { status: calls.length === 1 ? 200 : 400 },
      ));
    },
  });
  const ok = await client.request("/pets", { method: "GET", params: { query: { limit: 2 } } });
  assert.strictEqual(ok, supplied);
  assert.ok(ok instanceof Response);
  assert.strictEqual(ok.ok, true);
  assert.strictEqual(ok.bodyUsed, false);
  const clone = ok.clone();
  assert.deepStrictEqual(await clone.json(), { ok: true });
  assert.strictEqual(ok.bodyUsed, false);
  assert.deepStrictEqual(await ok.json(), { ok: true });
  await expect(ok.json()).rejects.toThrow(TypeError);
  const failure = await client.request("/pets", { method: "GET" });
  assert.strictEqual(failure, supplied);
  assert.strictEqual(failure.status, 400);
  assert.strictEqual(failure.ok, false);
  assert.strictEqual(failure.bodyUsed, false);
  assert.deepStrictEqual(await failure.json(), { ok: false });
  assert.deepStrictEqual(calls[0], ["https://example.test/pets?limit=2", "GET"]);
});

test("streaming responses are returned before the stream closes", { timeout: 1000 }, async () => {
  let cancelled = false;
  const stream = new ReadableStream({
    start(controller) {
      controller.enqueue(new TextEncoder().encode("first"));
    },
    cancel() {
      cancelled = true;
    },
  });
  const supplied = new Response(stream);
  const client = createClient({ fetch: async () => supplied });
  const response = await client.request("/stream", { method: "GET" });
  assert.strictEqual(response, supplied);
  assert.strictEqual(response.body, stream);
  assert.strictEqual(response.bodyUsed, false);
  const reader = response.body.getReader();
  assert.strictEqual(new TextDecoder().decode((await reader.read()).value), "first");
  await reader.cancel();
  assert.strictEqual(cancelled, true);
});

test.each([
  ["GET", "rejects"],
  ["POST", "rejects"],
  ["POST", "throws"],
] as const)("%s is sent once when fetch %s", async (method, failure) => {
  const error = new TypeError("connection refused");
  const fetcher = vi.fn<typeof fetch>(() => {
    if (failure === "throws") {
      throw error;
    }
    return Promise.reject(error);
  });
  const client = createClient({ fetch: fetcher });
  const result =
    method === "GET"
      ? client.request("/pets", { method: "GET" })
      : client.request("/pets", { method: "POST", body: { name: "Demo" } });
  await expect(result).rejects.toBe(error);
  assert.strictEqual(fetcher.mock.calls.length, 1);
});

test("client expands paths, encodes query, and serializes JSON bodies", async () => {
  let call;
  const api = createClient({
    baseUrl: "/api/",
    fetch: async (url, init) => {
      call = { url, init };
      return new Response(null, { status: 204 });
    },
  });
  const result = await api.request("/pets/{id}", {
    method: "POST",
    headers: { authorization: "Bearer x" },
    params: { path: { id: "a/b" }, query: { tag: ["one", "two words"] } },
    body: { name: "Demo" },
  });
  assert.strictEqual(call.url, "/api/pets/a%2Fb?tag=one&tag=two%20words");
  assert.strictEqual(call.init.method, "POST");
  assert.strictEqual(call.init.headers.get("authorization"), "Bearer x");
  assert.strictEqual(call.init.headers.get("content-type"), "application/json");
  assert.strictEqual(call.init.body, '{"name":"Demo"}');
  assert.strictEqual(result.status, 204);
  assert.strictEqual(result.body, null);
  await expect(api.request("/pets/{id}", { method: "GET" })).rejects.toThrow(
    /Missing path parameter/,
  );
});

test("custom fetch applies current authentication while preserving request headers", async () => {
  let token = "first";
  const calls: Headers[] = [];
  const api = createClient({
    fetch: async (_url, init) => {
      const headers = new Headers(init?.headers);
      headers.set("authorization", `Bearer ${token}`);
      calls.push(headers);
      return new Response(null, { status: 204 });
    },
  });
  await api.request("/pets", {
    method: "GET",
    headers: { "x-request": "kept", "x-parameter": "present" },
  });
  token = "second";
  await api.request("/pets", { method: "GET" });
  assert.strictEqual(calls[0].get("authorization"), "Bearer first");
  assert.strictEqual(calls[0].get("x-request"), "kept");
  assert.strictEqual(calls[0].get("x-parameter"), "present");
  assert.strictEqual(calls[1].get("authorization"), "Bearer second");
});

test("invalid header names and multiline values reject before custom fetch", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const api = createClient({ fetch: fetcher });
  await expect(
    api.request("/pets", { method: "GET", headers: { "invalid name": "value" } }),
  ).rejects.toThrow(TypeError);
  await expect(
    api.request("/pets", { method: "GET", headers: { "x-note": "one\r\ntwo" } }),
  ).rejects.toThrow(TypeError);
  expect(fetcher).not.toHaveBeenCalled();
});

test("concurrent requests keep credentials and bodies scoped to each call", async () => {
  const fetcher = vi.fn<typeof fetch>(async (input, init) => {
    await Promise.resolve();
    const req = new Request(input, init);
    return Response.json({
      authorization: req.headers.get("authorization"),
      cookie: req.headers.get("cookie"),
      body: await req.text(),
    });
  });
  const api = createClient({ baseUrl: "https://example.test", fetch: fetcher });
  const [first, second, anonymous] = await Promise.all([
    api.request("/pets", {
      method: "POST",
      headers: { authorization: "Bearer first", cookie: "session=first" },
      body: { name: "first" },
    }),
    api.request("/pets", {
      method: "POST",
      headers: { authorization: "Bearer second" },
      body: { name: "second" },
    }),
    api.request("/pets", { method: "GET" }),
  ]);
  assert.deepStrictEqual(await first.json(), {
    authorization: "Bearer first",
    cookie: "session=first",
    body: '{"name":"first"}',
  });
  assert.deepStrictEqual(await second.json(), {
    authorization: "Bearer second",
    cookie: null,
    body: '{"name":"second"}',
  });
  assert.deepStrictEqual(await anonymous.json(), { authorization: null, cookie: null, body: "" });
});

test("native headers, credentials and request controls reach fetch", async () => {
  let sent;
  const controller = new AbortController();
  const headers = new Headers({ authorization: "Bearer token", Cookie: "session=existing" });
  const client = createClient({
    fetch: async (_url, init) => {
      sent = init;
      return new Response(null);
    },
  });
  await client.request("/items", {
    method: "POST",
    headers,
    credentials: "include",
    redirect: "error",
    cache: "no-store",
    signal: controller.signal,
    body: { active: true },
  });
  assert.strictEqual(sent.credentials, "include");
  assert.strictEqual(sent.redirect, "error");
  assert.strictEqual(sent.cache, "no-store");
  assert.strictEqual(sent.signal, controller.signal);
  assert.strictEqual(sent.headers.get("authorization"), "Bearer token");
  assert.strictEqual(sent.headers.get("cookie"), "session=existing");
  assert.strictEqual(sent.headers.get("content-type"), "application/json");
  assert.strictEqual(headers.has("content-type"), false);
  assert.strictEqual("params" in sent, false);
});

test("client serializes query objects and JSON bodies while preserving native headers", async () => {
  let call;
  const api = createClient({
    baseUrl: "/api",
    fetch: async (url, init) => {
      call = { url, init };
      return new Response('"ok"', { headers: { "content-type": "application/json" } });
    },
  });
  const result = await api.request("/pets", {
    method: "POST",
    headers: { cookie: "session=existing" },
    params: { query: { filter: { name: "a b", retired: false } } },
    body: "Demo",
  });
  assert.strictEqual(call.url, "/api/pets?name=a%20b&retired=false");
  assert.strictEqual(call.init.headers.get("cookie"), "session=existing");
  assert.strictEqual(call.init.body, '"Demo"');
  assert.strictEqual(await result.json(), "ok");
  await api.request("/pets", {
    method: "POST",
    headers: { "content-type": "text/plain" },
    body: "plain",
  });
  assert.strictEqual(call.init.body, "plain");
});

test("native multipart bodies work with custom parameter serializers", async () => {
  let call;
  const api = createClient({
    baseUrl: "/api",
    fetch: async (url, init) => {
      call = { url, init };
      return new Response(null, { status: 204 });
    },
  });
  const form = new FormData();
  form.set("name", "Demo");
  await api.request("/pets/{id}", {
    method: "POST",
    params: { path: { id: "one" }, query: { tag: ["a", "b"] } },
    body: form,
    pathSerializer: (path, params: { id: string }) => path.replace("{id}", `custom-${params.id}`),
    querySerializer: (query) => `?tags=${query.tag.join(",")}`,
  });
  assert.strictEqual(call.url, "/api/pets/custom-one?tags=a,b");
  assert.ok(call.init.body instanceof FormData);
  assert.strictEqual(call.init.body, form);
  assert.strictEqual(call.init.body.get("name"), "Demo");
  assert.strictEqual(call.init.headers.has("content-type"), false);
  assert.strictEqual("querySerializer" in call.init, false);
  assert.strictEqual("pathSerializer" in call.init, false);
});

test("request serializers work together without consuming or wrapping the response", async () => {
  const records = [{ id: 1 }, { id: 2 }];
  const supplied = new Response('{"stored":2}', { status: 201 });
  let sent;
  let serialized = 0;
  const api = createClient({
    fetch: async (url, init) => {
      sent = new Request(url, init);
      assert.strictEqual("bodySerializer" in init, false);
      assert.strictEqual("querySerializer" in init, false);
      assert.strictEqual("pathSerializer" in init, false);
      return supplied;
    },
    baseUrl: "https://example.test",
  });
  const response = await api.request("/records/{id}", {
    method: "POST",
    params: { path: { id: 3 }, query: { fields: ["id", "name"] } },
    pathSerializer: (path, params: { id: number }) => path.replace("{id}", `record-${params.id}`),
    querySerializer: (query) => `fields=${query.fields.join(",")}`,
    body: records,
    bodySerializer: (body) => {
      serialized++;
      assert.strictEqual(body, records);
      return body.map((record) => JSON.stringify(record)).join("\n") + "\n";
    },
    headers: { "content-type": "application/x-ndjson" },
  });
  assert.strictEqual(sent.url, "https://example.test/records/record-3?fields=id,name");
  assert.strictEqual(sent.headers.get("content-type"), "application/x-ndjson");
  assert.strictEqual(await sent.text(), '{"id":1}\n{"id":2}\n');
  assert.strictEqual(serialized, 1);
  assert.strictEqual(response, supplied);
  assert.strictEqual(response.bodyUsed, false);
  assert.deepStrictEqual(await response.json(), { stored: 2 });
});

test.each(["pathSerializer", "querySerializer", "bodySerializer"] as const)(
  "%s failures reject with the original error before fetch",
  async (serializer) => {
    const error = new Error("serialization failed");
    const fetcher = vi.fn<typeof fetch>(async () => new Response());
    const api = createClient({ fetch: fetcher });
    await expect(
      api.request("/body", {
        method: "POST",
        body: { name: "Demo" },
        [serializer]: () => {
          throw error;
        },
      }),
    ).rejects.toBe(error);
    assert.strictEqual(fetcher.mock.calls.length, 0);
  },
);

test("QUERY sends a JSON request body and custom methods retain their spelling", async () => {
  const calls = [];
  const api = createClient({
    baseUrl: "https://example.test",
    fetch: async (url, init) => {
      calls.push({ url, init });
      return Response.json({ id: "a" });
    },
  });
  assert.deepStrictEqual(
    await (
      await api.request("/records/{id}", {
        method: "QUERY",
        params: { path: { id: "a/b" } },
        body: { limit: 2 },
      })
    ).json(),
    { id: "a" },
  );
  await api.request("/records/{id}", {
    method: "COPY",
    params: { path: { id: "a" } },
    headers: { Destination: "/b" },
  });
  await api.request("/records/{id}", { method: "x-PROBE", params: { path: { id: "a" } } });
  assert.deepStrictEqual(
    calls.map((call) => call.init.method),
    ["QUERY", "COPY", "x-PROBE"],
  );
  assert.strictEqual(calls[0].url, "https://example.test/records/a%2Fb");
  assert.strictEqual(calls[0].init.body, '{"limit":2}');
  assert.strictEqual(calls[0].init.headers.get("content-type"), "application/json");
  assert.strictEqual(calls[1].init.headers.get("destination"), "/b");
});

test("typed parameters reach fetch alongside native request headers", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response(null));
  const api = createClient({ fetch: fetcher });
  const headers = {
    "x-mode": "compact",
    "x-trace": "abc",
    Cookie: { revision: 2, preview: false },
  };
  await api.request("/preferences", {
    method: "PUT",
    headers,
  });
  const sent = new Headers(fetcher.mock.calls[0][1].headers);
  assert.deepStrictEqual(Object.fromEntries(sent), {
    cookie: "revision=2; preview=false",
    "x-mode": "compact",
    "x-trace": "abc",
  });
  assert.deepStrictEqual(headers.Cookie, { revision: 2, preview: false });
});
