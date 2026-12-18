import { assert, expect, test, vi } from "vite-plus/test";
import { createClient } from "./client.ts";
import { appendQuery, serializeQuery } from "./query.ts";

test("query encoding omits nullish entries and retains empty, zero and false values", () => {
  const encoded = serializeQuery({
    absent: undefined,
    nil: null,
    empty: "",
    count: 0,
    enabled: false,
    list: ["a", null, undefined, "", 0, false],
    filter: { omitted: null, missing: undefined, state: "active", zero: 0 },
  });
  assert.strictEqual(
    encoded,
    "empty=&count=0&enabled=false&list=a&list=&list=0&list=false&state=active&zero=0",
  );
});

test("default query encoding uses exploded form for arrays and object properties", () => {
  const encoded = serializeQuery({
    tag: ["cat", "dog"],
    name: "top-level",
    filter: { name: "cat", enabled: false },
    owner: { name: "Demo", id: 1 },
    id: 2,
    emptyArray: [],
    emptyObject: {},
    "special&filter": { "a=b#": "x&admin=true#fragment" },
  });
  const sent = new URL("/search?" + encoded, "https://example.test");
  assert.deepStrictEqual(
    [...sent.searchParams],
    [
      ["tag", "cat"],
      ["tag", "dog"],
      ["name", "top-level"],
      ["name", "cat"],
      ["enabled", "false"],
      ["name", "Demo"],
      ["id", "1"],
      ["id", "2"],
      ["a=b#", "x&admin=true#fragment"],
    ],
  );
  assert.strictEqual(sent.hash, "");
});

test("querySerializer can opt into deepObject encoding", async () => {
  let url;
  const client = createClient({
    fetch: async (input) => {
      url = input;
      return new Response();
    },
  });
  await client.request("/search", {
    method: "GET",
    params: { query: { filter: { name: "cat", age: 3 } } },
    querySerializer(query) {
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(query.filter)) {
        params.append(`filter[${key}]`, String(value));
      }
      return params.toString();
    },
  });
  assert.strictEqual(url, "/search?filter%5Bname%5D=cat&filter%5Bage%5D=3");
});

test("default query encoding distinguishes spaces, literal plus signs and percent escapes", () => {
  const encoded = serializeQuery({
    "q +": "a + b",
    tag: ["~*", "%20", "%7E"],
    filter: { "display name": "猫 & 犬" },
  });
  assert.strictEqual(
    encoded,
    "q%20%2B=a%20%2B%20b&tag=~%2A&tag=%2520&tag=%257E&display%20name=%E7%8C%AB%20%26%20%E7%8A%AC",
  );
});

test("a query serializer receives an empty object when query values are absent", async () => {
  let url;
  const client = createClient({
    fetch: async (input) => {
      url = input;
      return new Response();
    },
  });
  await client.request("/search", {
    method: "GET",
    querySerializer(query) {
      assert.deepStrictEqual(query, {});
      return "?fixed=yes";
    },
  });
  assert.strictEqual(url, "/search?fixed=yes");
});

test("only the custom serializer reads lazy query values", async () => {
  const readPage = vi.fn(() => 2);
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const client = createClient({ fetch: fetcher });
  await client.request("/items", {
    method: "GET",
    params: {
      query: {
        get page() {
          return readPage();
        },
      },
    },
    querySerializer: (query: { page: number }) => `page=${query.page}`,
  });
  assert.strictEqual(readPage.mock.calls.length, 1);
  assert.strictEqual(fetcher.mock.lastCall[0], "/items?page=2");
});

test.each(["q=a?b", "?q=a?b"])("preserves the question mark in the query value of %s", (query) => {
  assert.strictEqual(appendQuery("/search", query), "/search?q=a?b");
});

test("query parameters precede fragments supplied by a path serializer", async () => {
  const urls = [];
  const api = createClient({
    baseUrl: "/api",
    fetch: async (url) => {
      urls.push(url);
      return new Response(null, { status: 204 });
    },
  });
  await api.request("/pets", {
    method: "GET",
    params: { query: { page: 2 } },
    pathSerializer: () => "/pets#section?note",
  });
  await api.request("/pets", {
    method: "GET",
    params: { query: { page: 2 } },
    pathSerializer: () => "/pets?sort=name#section#details",
  });
  assert.deepStrictEqual(urls, [
    "/api/pets?page=2#section?note",
    "/api/pets?sort=name&page=2#section#details",
  ]);
});

test("query parameters precede the fragment with a hash-only URL prefix", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const client = createClient({ baseUrl: "#", fetch: fetcher });
  await client.request("/items", { method: "GET", params: { query: { page: 2 } } });
  assert.strictEqual(fetcher.mock.lastCall[0], "?page=2#/items");
});

test("querySerializer handles query parameters and whole querystring values", async () => {
  const calls = [];
  const api = createClient({
    baseUrl: "/api",
    fetch: async (url, init) => {
      calls.push({ url, init });
      return new Response(null, { status: 204 });
    },
  });
  const form = { term: "a + b", active: false };
  await api.request("/search#results", {
    method: "GET",
    params: { querystring: form },
    querySerializer: (value) => {
      assert.strictEqual(value, form);
      return new URLSearchParams(Object.entries(value)).toString();
    },
  });
  const json = { ids: [1, 2] };
  await api.request("/json-search", {
    method: "GET",
    params: { querystring: json },
    querySerializer: (value) => encodeURIComponent(JSON.stringify(value)),
  });
  await api.request("/selector", {
    method: "GET",
    params: { querystring: "$.a" },
    querySerializer: (value) => encodeURIComponent(value),
  });
  const query = { tags: ["cat", "dog"] };
  await api.request("/tags?existing=1#results", {
    method: "GET",
    params: { query },
    querySerializer: (value) => {
      assert.strictEqual(value, query);
      return `?tags=${value.tags.join(",")}`;
    },
  });
  assert.strictEqual(calls[0].url, "/api/search?term=a+%2B+b&active=false#results");
  assert.strictEqual(calls[1].url, `/api/json-search?${encodeURIComponent(JSON.stringify(json))}`);
  assert.strictEqual(calls[2].url, "/api/selector?%24.a");
  assert.strictEqual(calls[3].url, "/api/tags?existing=1&tags=cat,dog#results");
  assert.strictEqual("querySerializer" in calls[0].init, false);
  assert.strictEqual("params" in calls[0].init, false);
  await expect(
    api.request("/search", { method: "GET", params: { querystring: form } }),
  ).rejects.toThrow(/querySerializer is required/);
  await expect(
    api.request("/search", {
      method: "GET",
      params: { querystring: form, query: { x: 1 } },
      querySerializer: () => "",
    }),
  ).rejects.toThrow(/cannot be combined/);
  assert.strictEqual(calls.length, 4);
});

test("querySerializer receives the querystring value read during validation", async () => {
  const fetcher = vi.fn<typeof fetch>(async () => new Response());
  const api = createClient({ fetch: fetcher });
  let reads = 0;
  await api.request("/search", {
    method: "GET",
    params: {
      get querystring() {
        return ++reads === 1 ? "page=2" : undefined;
      },
    },
    querySerializer: (value) => {
      assert.strictEqual(value, "page=2");
      return value;
    },
  });
  assert.strictEqual(fetcher.mock.lastCall[0], "/search?page=2");
  assert.strictEqual(reads, 1);
});

test("querySerializer preserves scalar, array and null querystring values", async () => {
  const urls = [];
  const api = createClient({
    fetch: async (url) => {
      urls.push(url);
      return new Response();
    },
  });
  const values = ["", 0, false, null, [1, 2]];
  await Promise.all(
    values.map((value) =>
      api.request("/search", {
        method: "GET",
        params: { querystring: value },
        querySerializer: (received) => {
          assert.strictEqual(received, value);
          return encodeURIComponent(JSON.stringify(received));
        },
      }),
    ),
  );
  assert.deepStrictEqual(
    urls,
    values.map((value) => `/search?${encodeURIComponent(JSON.stringify(value))}`),
  );
});
