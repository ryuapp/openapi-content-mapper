import { assert, expect, test, vi } from "vite-plus/test";
import { createClient } from "./client.ts";
import { setCookieHeader } from "./cookie.ts";

test("cookie style emits separate pairs and preserves legal cookie octets", () => {
  const headers = new Headers();
  setCookieHeader(headers, {
    tag: ["red", "blue", "red"],
    options: { lang: "en", compact: true },
    empty: "",
    skipped: null,
    missing: undefined,
    token: "a+b%2C=",
  });
  assert.strictEqual(
    headers.get("cookie"),
    "tag=red; tag=blue; tag=red; lang=en; compact=true; empty=; token=a+b%2C=",
  );
  const existing = new Headers({ cookie: "v=1" });
  setCookieHeader(existing, {});
  assert.strictEqual(existing.get("cookie"), "v=1");
});

test("quoted values preserve both delimiters and require cookie octets inside", () => {
  const headers = new Headers();
  setCookieHeader(headers, { theme: '"dark"', empty: '""' });
  assert.strictEqual(headers.get("cookie"), 'theme="dark"; empty=""');
  for (const value of ['"', '"open', 'end"', '"a"b"', '"a;b"', '"a b"']) {
    assert.throws(
      () => setCookieHeader(new Headers(), { theme: value }),
      TypeError,
      "Invalid cookie value",
    );
  }
});

test("cookie names use the HTTP token alphabet for both scalar and object parameters", () => {
  const tokenCharacters =
    "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&'*+-.^_`|~";
  for (let byte = 0; byte <= 255; byte++) {
    const char = String.fromCharCode(byte);
    const name = char + "theme";
    const field = { [name]: "light" };
    for (const params of [field, { preferences: field }]) {
      const headers = new Headers();
      if (tokenCharacters.includes(char)) {
        setCookieHeader(headers, params);
        assert.strictEqual(headers.get("cookie"), name + "=light");
      } else {
        assert.throws(() => setCookieHeader(headers, params), TypeError, "Invalid cookie name");
        assert.isFalse(headers.has("cookie"));
      }
    }
  }
});

test("quoted and unquoted cookie values accept exactly the permitted octets", () => {
  const excluded = new Set(['"', ",", ";", "\\"]);
  for (let byte = 0; byte <= 255; byte++) {
    const char = String.fromCharCode(byte);
    const allowed = byte >= 0x21 && byte <= 0x7e && !excluded.has(char);
    for (const value of [char, `"${char}"`]) {
      const headers = new Headers();
      if (allowed) {
        setCookieHeader(headers, { theme: value });
        assert.strictEqual(headers.get("cookie"), `theme=${value}`);
      } else {
        assert.throws(
          () => setCookieHeader(headers, { theme: value }),
          TypeError,
          "Invalid cookie value",
        );
      }
    }
  }
});

test("attribute-like names remain ordinary request cookies", () => {
  const headers = new Headers();
  setCookieHeader(headers, {
    domain: "example.test",
    path: "/",
    sameSite: "Lax",
    priority: "High",
  });
  assert.deepStrictEqual(Object.fromEntries(headers), {
    cookie: "domain=example.test; path=/; sameSite=Lax; priority=High",
  });
});

test("only own enumerable properties become cookie pairs", () => {
  const preferences = Object.create({ inheritedPreference: "unused" });
  Object.defineProperty(preferences, "theme", { value: "light", enumerable: true });
  const cookies = Object.create({ inheritedCookie: "unused" });
  Object.defineProperty(cookies, "preferences", { value: preferences, enumerable: true });
  Object.defineProperty(cookies, "hidden", { value: "unused" });

  const headers = new Headers();
  setCookieHeader(headers, cookies);
  assert.deepStrictEqual(Object.fromEntries(headers), { cookie: "theme=light" });
});

const valueRule =
  "expected visible ASCII excluding double quotes, commas, semicolons and backslashes.";

test.each([
  [
    { cookie: { "bad name": "v" } },
    "Invalid cookie name at index 3: expected an HTTP token character.",
  ],
  [{ cookie: { "": "v" } }, "Invalid cookie name: expected a non-empty HTTP token."],
  [
    { cookie: { prefs: { "bad=name": "v" } } },
    "Invalid cookie name at index 3: expected an HTTP token character.",
  ],
  [{ cookie: { tag: ["one; two"] } }, "Invalid cookie value at index 3: " + valueRule],
  [{ cookie: { session: "value\n" } }, "Invalid cookie value at index 5: " + valueRule],
  [{ cookie: { session: "日本語" } }, "Invalid cookie value at index 0: " + valueRule],
  [{ cookie: { session: '"one;two"' } }, "Invalid cookie value at index 4: " + valueRule],
])("invalid cookies reject the request before dispatch", async (params, message) => {
  const fetcher = vi.fn<typeof fetch>();
  await expect(
    createClient({ fetch: fetcher }).request("/search", { method: "GET", headers: params }),
  ).rejects.toThrow(new TypeError(message));
  assert.strictEqual(fetcher.mock.calls.length, 0);
});

test("a raw Cookie header cannot silently shadow a structured cookie", () => {
  const headers = new Headers({ COOKIE: "theme=other" });
  assert.throws(
    () => setCookieHeader(headers, { theme: "dark" }),
    TypeError,
    "single Cookie header",
  );
  assert.strictEqual(headers.get("cookie"), "theme=other");
});
