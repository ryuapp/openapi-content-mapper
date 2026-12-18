import { assert, expect, test, vi } from "vite-plus/test";
import { createClient } from "./client.ts";
import { serializePath } from "./path.ts";

test("path values cannot change the origin, query or fragment", async () => {
  const urls = [];
  const client = createClient({
    baseUrl: "https://example.test/api",
    fetch: async (url) => {
      assert.ok(typeof url === "string");
      urls.push(new URL(url));
      return new Response(null, { status: 204 });
    },
  });
  await Promise.all(
    ["a/b?admin=true#fragment", "//other.test", "../private", "\\other.test", "a b", 0, false].map(
      (id) =>
        client.request("/items/{id}", {
          method: "GET",
          params: { path: { id }, query: { q: "a&admin=true#fragment" } },
        }),
    ),
  );
  for (const url of urls) {
    assert.strictEqual(url.origin, "https://example.test");
    assert.ok(url.pathname.startsWith("/api/items/"));
    assert.strictEqual(url.hash, "");
    assert.strictEqual(url.searchParams.get("q"), "a&admin=true#fragment");
    assert.strictEqual(url.searchParams.has("admin"), false);
  }
});

test("relative requests keep the browser origin when a path parameter contains URL delimiters", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const api = createClient({ fetch: fetcher });
  const id = "reports/2026?draft#section";
  await api.request("/{id}", { method: "GET", params: { path: { id } } });
  const [input] = fetcher.mock.calls[0];
  assert.ok(typeof input === "string");
  const url = new URL(input, "https://app.example.test/dashboard");
  assert.strictEqual(url.origin, "https://app.example.test");
  assert.strictEqual(url.pathname, "/reports%2F2026%3Fdraft%23section");
  assert.strictEqual(url.search, "");
  assert.strictEqual(url.hash, "");
});

test("unsafe paths reject before fetch", async () => {
  let calls = 0;
  const client = createClient({
    fetch: async () => {
      calls++;
      return new Response(null);
    },
  });
  await Promise.all(
    [
      "https://other.test/items",
      "//other.test/items",
      "/\\other.test/items",
      "/\t/other.test/items",
    ].map((path) =>
      expect(client.request(path, { method: "GET" })).rejects.toThrow(
        new TypeError("Expected a path starting with a single '/'."),
      ),
    ),
  );
  await Promise.all(
    [
      "/items/../private",
      "/items/%2e%2e/private",
      "/items/.%2E/private",
      "/items/%2e./private",
      "/items/%2e?query=1",
      "/items/..#fragment",
    ].map((path) =>
      expect(client.request(path, { method: "GET" })).rejects.toThrow(
        new TypeError("Path segments cannot be '.' or '..'."),
      ),
    ),
  );
  await Promise.all(
    ["//other.test/items", "/items/../private", "/items/%2e%2e/private"].map((path) =>
      expect(
        client.request("/items/{id}", { method: "GET", pathSerializer: () => path }),
      ).rejects.toThrow(TypeError),
    ),
  );
  await Promise.all(
    [".", ".."].map((id) =>
      expect(
        client.request("/items/{id}", { method: "GET", params: { path: { id } } }),
      ).rejects.toThrow(TypeError),
    ),
  );
  assert.strictEqual(calls, 0);
});

test("path guards do not reject dot segments, spaces or backslashes in query and fragment values", async () => {
  const urls = [];
  const client = createClient({
    baseUrl: "https://example.test/api",
    fetch: async (url, init) => {
      urls.push(new Request(url, init).url);
      return new Response();
    },
  });
  await client.request("/pets", {
    method: "GET",
    pathSerializer: () => "/pets?redirect=/../admin#details",
  });
  await client.request("/pets", {
    method: "GET",
    pathSerializer: () => "/pets#/../details",
  });
  await client.request("/pets", {
    method: "GET",
    pathSerializer: () => "/pets?value=a b\\c#details",
  });
  assert.deepStrictEqual(urls, [
    "https://example.test/api/pets?redirect=/../admin#details",
    "https://example.test/api/pets#/../details",
    "https://example.test/api/pets?value=a%20b\\c#details",
  ]);
});

test("simple style encodes array and object path parameters", () => {
  const path = serializePath("/items/{ids}/{filter}", {
    ids: ["a,b", "c d"],
    filter: { "a,b": "x/y", state: "new value" },
  });
  assert.strictEqual(path, "/items/a%2Cb,c%20d/a%2Cb,x%2Fy,state,new%20value");
});

test.each([
  ["{id}", "42", "red,blue", "k,v,empty,"],
  ["{id*}", "42", "red,blue", "k=v,empty"],
  ["{.id}", ".42", ".red,blue", ".k,v,empty,"],
  ["{.id*}", ".42", ".red.blue", ".k=v.empty"],
  ["{;id}", ";id=42", ";id=red,blue", ";id=k,v,empty,"],
  ["{;id*}", ";id=42", ";id=red;id=blue", ";k=v;empty"],
])("expands %s for scalars, lists and objects", (expr, scalar, list, object) => {
  const values = [42, ["red", undefined, "blue"], { k: "v", omitted: null, empty: "" }];
  assert.deepStrictEqual(
    values.map((id) => serializePath(`/items/${expr}`, { id })),
    [scalar, list, object].map((v) => "/items/" + v),
  );
});

test.each([
  ["{;id}", "", ";id"],
  ["{;id*}", ["", "ok"], ";id;id=ok"],
  ["{.id*}", [], ""],
  ["{;id}", {}, ""],
  ["{id}", "!'()*%/~", "%21%27%28%29%2A%25%2F~"],
  ["{;id*}", { "a;b": "x=y" }, ";a%3Bb=x%3Dy"],
])("preserves empty values and encodes data in %s", (expr, id, expected) => {
  assert.strictEqual(serializePath(`/items/${expr}/end`, { id }), `/items/${expected}/end`);
});

test("matrix names preserve percent triplets and literal OpenAPI parameter names remain addressable", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const api = createClient({ fetch: fetcher });
  await api.request("/items/{;my%20id}/{.id}", {
    method: "GET",
    params: { path: { "my%20id": "one", ".id": "two" } },
  });
  assert.strictEqual(fetcher.mock.lastCall[0], "/items/;my%20id=one/two");
  await api.request("/items/{.id}", {
    method: "GET",
    params: { path: { id: 42, ".id": "literal" } },
  });
  assert.strictEqual(fetcher.mock.lastCall[0], "/items/.42");
  await expect(api.request("/items/{;id*}", { method: "GET" })).rejects.toThrow(
    new TypeError("Missing path parameter: id"),
  );
});

test("path substitution uses the value read during validation", () => {
  let reads = 0;
  const path = serializePath("/items/{id}", {
    get id() {
      return ++reads === 1 ? 42 : undefined;
    },
  });
  assert.strictEqual(path, "/items/42");
  assert.strictEqual(reads, 1);
});

test("a filename may end in a dot", () => {
  assert.strictEqual(serializePath("/files/{name}", { name: "report." }), "/files/report.");
});

test("path expansion preserves literal braces around nonempty placeholders", () => {
  const path = serializePath("/items/{}/{prefix{id}}/{id2}{suffix}/tail{", {
    id: "a/b",
    id2: 2,
    suffix: "x",
  });
  assert.strictEqual(path, "/items/{}/{prefixa%2Fb}/2x/tail{");
});

test("path parameters must be explicitly provided even for inherited object names", async () => {
  let requested;
  const client = createClient({
    fetch: async (url) => {
      requested = url;
      return new Response(null, { status: 204 });
    },
  });
  await expect(client.request("/items/{toString}", { method: "GET" })).rejects.toThrow(
    /Missing path parameter: toString/,
  );
  await expect(
    client.request("/items/{id}", {
      method: "GET",
      params: { path: Object.create({ id: "inherited" }) },
    }),
  ).rejects.toThrow(/Missing path parameter: id/);
  await Promise.all(
    [null, undefined].map((id) =>
      expect(
        client.request("/items/{id}", { method: "GET", params: { path: { id } } }),
      ).rejects.toThrow(new TypeError("Missing path parameter: id")),
    ),
  );
  assert.isUndefined(requested);
  await client.request("/items/{toString}", {
    method: "GET",
    params: { path: { toString: "explicit" } },
  });
  assert.strictEqual(requested, "/items/explicit");
});
