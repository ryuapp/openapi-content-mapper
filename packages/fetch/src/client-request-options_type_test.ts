import type { paths } from "../tests/fixtures/requests.openapi.yaml";
import { createClient } from "@openapi-content-mapper/fetch";
import { expectTypeOf, test } from "vite-plus/test";

const api = createClient<paths>();

test("styled paths keep the parameter and response types of the declared operation", async () => {
  const response = await api.request("/pets/{.id}", {
    method: "GET",
    params: { path: { id: "one" } },
  });
  expectTypeOf(response.status).toEqualTypeOf<200 | 404>();
  void api.request("/files/{;id*}", { method: "GET", params: { path: { id: 1 } } });
  const copy = await api.request("/literal/{.id}", {
    method: "COPY",
    params: { path: { id: "one" } },
    body: { mode: "red", tags: [], nested: { phase: "ready", steps: [] } },
  });
  expectTypeOf(copy.status).toEqualTypeOf<201 | 400>();
  // @ts-expect-error the declared id is numeric
  void api.request("/files/{id*}", { method: "GET", params: { path: { id: "one" } } });
  // @ts-expect-error the declared operation requires id
  void api.request("/files/{;id}", { method: "GET" });
  // @ts-expect-error the template names a different parameter
  void api.request("/files/{.other}", { method: "GET", params: { path: { other: 1 } } });
  // @ts-expect-error the declared path does not support POST
  void api.request("/files/{.id}", { method: "POST", params: { path: { id: 1 } } });
});

test("optional search parameters can be omitted, supplied, or serialized", () => {
  void api.request("/search", { method: "GET" });
  void api.request("/search", { method: "GET", params: {} });
  void api.request("/search", {
    method: "GET",
    params: { query: { page: 2 } },
    querySerializer: (query) => {
      expectTypeOf(query).toEqualTypeOf<{ page?: number }>();
      return new URLSearchParams({ page: String(query.page) }).toString();
    },
  });
  // @ts-expect-error fetch consumes the serialized query synchronously
  void api.request("/search", { method: "GET", querySerializer: async () => "page=2" });
});

test("headers take their declared types from the operation", () => {
  void api.request("/preferences", {
    method: "PUT",
    headers: { "x-mode": "compact", "x-trace-id": "test", "X-Ids": [1, 2] },
  });
  void api.request("/preferences", {
    method: "PUT",
    headers: { "X-MODE": "full", Cookie: { revision: 2 } },
  });
  void api.request("/preferences", {
    method: "PUT",
    headers: { "X-Mode": "full", cookie: "revision=2" },
  });
  void api.request("/search", { method: "GET", headers: new Headers(), credentials: "include" });
  void api.request("/search", { method: "GET", headers: [["X-Trace", "a"]] });
  const lowercase = { "x-mode": "compact" } as const;
  void api.request("/preferences", { method: "PUT", headers: lowercase });
  const native = (headers: HeadersInit) => api.request("/health", { method: "GET", headers });
  void native(new Headers());
  void api.request("/search", {
    method: "SEARCH",
    headers: { "x-trace": "ok", Cookie: { session: "a" } },
  });
  // @ts-expect-error the operation requires a mode header
  void api.request("/preferences", { method: "PUT" });
  // @ts-expect-error an unrelated header cannot satisfy the required mode
  void api.request("/preferences", { method: "PUT", headers: { "X-Traces": "a" } });
  // @ts-expect-error Headers instances cannot prove a required field exists
  void api.request("/preferences", { method: "PUT", headers: new Headers() });
  // @ts-expect-error tuple lists cannot prove a required field exists
  void api.request("/preferences", { method: "PUT", headers: [["X-Mode", "compact"]] });
  // @ts-expect-error mode must be a declared literal at any casing
  void api.request("/preferences", { method: "PUT", headers: { "x-MoDe": "other" } });
  // @ts-expect-error optional headers retain their declared type
  void api.request("/search", { method: "GET", headers: { "x-trace": 2 } });
  void api.request("/preferences", {
    method: "PUT",
    // @ts-expect-error list elements must match the declared schema
    headers: { "x-mode": "full", "x-ids": ["a"] },
  });
  const extraCookie = { revision: 2, other: true };
  void api.request("/preferences", {
    method: "PUT",
    // @ts-expect-error unknown cookie names cannot be added to the structured form
    headers: { "x-mode": "full", Cookie: extraCookie },
  });
  void api.request("/preferences", {
    method: "PUT",
    // @ts-expect-error revision must be numeric when sending a structured cookie
    headers: { "x-mode": "full", cookie: { revision: "2" } },
  });
  // @ts-expect-error required cookies must be present in an explicit cookie record
  void api.request("/preferences", { method: "PUT", headers: { "x-mode": "full", cookie: {} } });
  // @ts-expect-error the operation declares no structured cookies
  void api.request("/health", { method: "GET", headers: { Cookie: { id: "a" } } });
  const query = { page: 1 };
  // @ts-expect-error request headers belong in headers
  void api.request("/search", { method: "GET", params: { query, header: { "X-Trace": "a" } } });
  // @ts-expect-error request cookies belong in headers.Cookie
  void api.request("/search", { method: "GET", params: { query, cookie: { session: "a" } } });
  // @ts-expect-error the operation has no filters parameter group
  void api.request("/search", { method: "GET", params: { query, filters: { active: true } } });
});

test("requests require a method declared on the selected path", () => {
  const options = { method: "POST", credentials: "include" } as const;
  // @ts-expect-error this path declares GET and SEARCH
  void api.request("/search", options);
  // @ts-expect-error even GET must be explicit
  void api.request("/search", {});
  // @ts-expect-error request options include the required method
  void api.request("/search");
  // @ts-expect-error standard methods use uppercase spelling
  void api.request("/search", { method: "get" });
});

test("serializers receive only the parameters of their operation", () => {
  void api.request("/files/{id}", {
    method: "GET",
    params: { path: { id: 42 } },
    pathSerializer: (path, params) => {
      expectTypeOf(params).toEqualTypeOf<{ id: number }>();
      return path.replace("{id}", String(params.id));
    },
  });
  void api.request("/health", {
    method: "GET",
    pathSerializer: (path, params) => {
      expectTypeOf(params).toEqualTypeOf<Record<string, never>>();
      return path;
    },
    querySerializer: (query) => {
      expectTypeOf(query).toEqualTypeOf<Record<string, never>>();
      return "";
    },
  });
});
