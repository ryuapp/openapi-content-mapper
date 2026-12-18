import { assert, expect, test, vi } from "vite-plus/test";
import { createClient } from "./client.ts";
import { serializeHeaders } from "./headers.ts";

test("simple headers flatten lists and objects without percent encoding", () => {
  const headers = serializeHeaders({
    "x-tags": ["a b", "c"],
    "x-window": { start: 0, closed: false },
    "x-optional": undefined,
  });
  assert.deepStrictEqual(Object.fromEntries(headers), {
    "x-tags": "a b,c",
    "x-window": "start,0,closed,false",
  });
});

test("nested header values reject the request before dispatch", async () => {
  const fetcher = vi.fn<typeof fetch>();
  await expect(
    createClient({ fetch: fetcher }).request("/search", {
      method: "GET",
      headers: { "x-options": { nested: {} } },
    }),
  ).rejects.toThrow(TypeError);
  assert.strictEqual(fetcher.mock.calls.length, 0);
});

test("native iterable headers preserve repeated entries", () => {
  const entries = [
    ["X-Tag", "a"],
    ["x-tag", "b"],
  ];
  const headers = serializeHeaders(entries);
  assert.strictEqual(headers.get("x-tag"), "a, b");
});

test("cookie records and raw Cookie headers cannot shadow one another", () => {
  const cookie = { theme: "dark" };
  for (const headers of [
    { cookie, Cookie: "theme=light" },
    { Cookie: "theme=light", cookie },
  ]) {
    assert.throws(() => serializeHeaders(headers), TypeError, "single Cookie header");
  }
  assert.throws(() => serializeHeaders({ Cookie: cookie, cookie }), TypeError);
  assert.throws(() => serializeHeaders({ Cookie: ["theme=dark"] }), TypeError);
});
