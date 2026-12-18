import type { paths, components } from "../tests/fixtures/requests.openapi.yaml";
import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";

type Json<T extends Promise<{ json(): Promise<unknown> }>> = Awaited<
  ReturnType<Awaited<T>["json"]>
>;

const api = createClient<paths>();

test("unavailable paths and custom methods stay out of unrelated routes", () => {
  void api.request("/source", { method: "GET" });
  void api.request("/source", { method: "COPY" });
  void api.request("/events", { method: "NOTIFY" });
  // @ts-expect-error COPY is declared only on /source
  void api.request("/events", { method: "COPY" });
  // @ts-expect-error the path has no operations
  void api.request("/disabled", { method: "GET" });
});

test("form request media types accept native bodies with case and parameters", () => {
  void api.request("/upload-with-boundary", { method: "POST", body: new FormData() });
  void api.request("/form-with-charset", {
    method: "POST",
    body: new URLSearchParams({ name: "Demo" }),
  });
  // @ts-expect-error the input object requires a body serializer
  void api.request("/upload-with-boundary", { method: "POST", body: { name: "Demo" } });
  // @ts-expect-error the input object requires a body serializer
  void api.request("/form-with-charset", { method: "POST", body: { name: "Demo" } });
});

test("the public client export returns native-compatible responses", () => {
  // @ts-expect-error requests must go through the request method
  api("/pets/{id}", { method: "GET", params: { path: { id: "1" } } });
  const result = api.request("/pets/{id}", { method: "GET", params: { path: { id: "1" } } });
  expectTypeOf<Awaited<typeof result>>().toMatchTypeOf<Response>();
  expectTypeOf<Json<typeof result>>().toEqualTypeOf<{ name: string } | { message: string }>();
  expectTypeOf<Awaited<typeof result>["status"]>().toEqualTypeOf<200 | 404>();
});

test("client creation accepts only baseUrl and fetch", () => {
  const client = createClient<paths>({ baseUrl: "/api", fetch: globalThis.fetch });
  expectTypeOf(client).toEqualTypeOf<typeof api>();
  // @ts-expect-error headers belong to individual requests or a custom fetch
  createClient<paths>({ headers: { authorization: "Bearer token" } });
  // @ts-expect-error body serializers belong to individual requests
  createClient<paths>({ bodySerializer: JSON.stringify });
  // @ts-expect-error query serializers belong to individual requests
  createClient<paths>({ querySerializer: () => "" });
  // @ts-expect-error path serializers belong to individual requests
  createClient<paths>({ pathSerializer: (path: string) => path });
});

test("querySerializer infers whole querystring values without restricting them to objects", () => {
  void api.request("/selector", {
    method: "GET",
    params: { querystring: "$.a" },
    querySerializer: (value) => {
      expectTypeOf(value).toEqualTypeOf<string>();
      return encodeURIComponent(value);
    },
  });
  void api.request("/ids", {
    method: "GET",
    params: { querystring: [1, 2] },
    querySerializer: (value) => {
      expectTypeOf(value).toEqualTypeOf<number[]>();
      return encodeURIComponent(JSON.stringify(value));
    },
  });
  void api.request("/nullable", {
    method: "GET",
    params: { querystring: null },
    querySerializer: (value) => {
      expectTypeOf(value).toEqualTypeOf<string | null>();
      return encodeURIComponent(JSON.stringify(value));
    },
  });
  void api.request("/optional/{id}", { method: "GET", params: { path: { id: "a" } } });
  void api.request("/optional/{id}", {
    method: "GET",
    params: { path: { id: "a" }, querystring: "$.a" },
    querySerializer: (value) => {
      expectTypeOf(value).toEqualTypeOf<string>();
      return encodeURIComponent(value);
    },
  });
  const missingSerializer = { params: { path: { id: "a" }, querystring: "$.a" } };
  // @ts-expect-error optional whole-query values require a serializer through variables too
  void api.request("/optional/{id}", { ...missingSerializer, method: "GET" });
  // @ts-expect-error omitting the whole-query value does not make the path optional
  void api.request("/optional/{id}", { method: "GET" });
  // @ts-expect-error whole querystring values require an explicit serializer
  void api.request("/selector", { method: "GET", params: { querystring: "$.a" } });
  void api.request("/selector", {
    method: "GET",
    params: { querystring: "$.a" },
    // @ts-expect-error the serializer receives a string, not a parameter object
    querySerializer: (value: { selector: string }) => value.selector,
  });
});

test("JSON bodies retain schema types and form bodies use native values", () => {
  const result = api.request("/pets", { method: "POST", body: { name: "Demo" } });
  expectTypeOf<Json<typeof result>>().toEqualTypeOf<{ id: string }>();
  const form = new FormData();
  form.set("name", "Demo");
  void api.request("/upload", { method: "POST", body: form });
  void api.request("/form", { method: "POST", body: new URLSearchParams({ name: "Demo" }) });
  void api.request("/form", {
    method: "POST",
    body: "name=Demo",
    headers: { "content-type": "application/x-www-form-urlencoded" },
  });
  // @ts-expect-error multipart requests accept FormData instead of schema objects
  void api.request("/upload", { method: "POST", body: { name: "Demo" } });
  // @ts-expect-error form requests accept an encoded string or URLSearchParams
  void api.request("/form", { method: "POST", body: { name: "Demo" } });
  void api.request("/pets", {
    method: "POST",
    body: { name: "Demo" },
    bodySerializer: (body) => {
      expectTypeOf(body).toEqualTypeOf<{ name: string }>();
      return JSON.stringify(body);
    },
  });
  const options = { body: { name: "Demo" }, bodySerializer: JSON.stringify };
  void api.request("/pets", { ...options, method: "POST" });
});

test("bodySerializer accepts schema values for forms and preserves response types", () => {
  const response = api.request("/upload", {
    method: "POST",
    body: { name: "Demo" },
    bodySerializer: (body) => {
      expectTypeOf(body).toEqualTypeOf<{ name: string }>();
      const form = new FormData();
      form.set("name", body.name);
      return form;
    },
  });
  expectTypeOf<Awaited<typeof response>>().toMatchTypeOf<Response>();
  expectTypeOf<Awaited<typeof response>["status"]>().toEqualTypeOf<204>();
  void api.request("/form", {
    method: "POST",
    body: { name: "Demo" },
    bodySerializer: (body) => {
      expectTypeOf(body).toEqualTypeOf<{ name: string }>();
      return new URLSearchParams(body);
    },
  });
  void api.request("/optional-upload", { method: "POST" });
  void api.request("/optional-upload", {
    method: "POST",
    body: { name: "" },
    bodySerializer: (body) => (body.name ? new Blob([body.name]) : undefined),
  });
  void api.request("/optional-upload", { method: "POST", body: new FormData() });
  void api.request("/optional-upload", {
    method: "POST",
    body: { name: "Demo" },
    bodySerializer: (body) => {
      expectTypeOf(body).toEqualTypeOf<{ name: string }>();
      return new Blob([body.name]);
    },
  });
  void api.request("/nullable", {
    method: "POST",
    body: null,
    bodySerializer: (body) => {
      expectTypeOf(body).toEqualTypeOf<string | null>();
      return body;
    },
  });
  // @ts-expect-error optional form bodies still need a serializer for schema objects
  void api.request("/optional-upload", { method: "POST", body: { name: "Demo" } });
  // @ts-expect-error a serializer does not replace the required body
  void api.request("/upload", { method: "POST", bodySerializer: () => new FormData() });
  // @ts-expect-error an operation without a request body has no body serializer
  void api.request("/range", { method: "GET", bodySerializer: () => "" });
  void api.request("/upload", {
    method: "POST",
    body: { name: "Demo" },
    // @ts-expect-error serializers must return native body values
    bodySerializer: (body) => body,
  });
  void api.request("/upload", {
    method: "POST",
    body: { name: "Demo" },
    // @ts-expect-error serialization is synchronous
    bodySerializer: async () => "",
  });
  void api.request("/upload", {
    method: "POST",
    body: { name: "Demo" },
    // @ts-expect-error serializer inputs retain the schema type
    bodySerializer: (body: number) => String(body),
  });
  const invalid = { body: { name: 1 }, bodySerializer: JSON.stringify };
  // @ts-expect-error a serializer cannot bypass body validation through a variable
  void api.request("/upload", { ...invalid, method: "POST" });
});

test("native body readers replace parse modes and bodyless methods have no JSON value", () => {
  const json = api.request("/range", { method: "GET" });
  expectTypeOf<Json<typeof json>>().toEqualTypeOf<{ id: string }>();
  expectTypeOf<Awaited<ReturnType<Awaited<typeof json>["text"]>>>().toEqualTypeOf<string>();
  expectTypeOf<ReturnType<Awaited<typeof json>["arrayBuffer"]>>().toEqualTypeOf<
    Promise<ArrayBuffer>
  >();
  expectTypeOf<ReturnType<Awaited<typeof json>["blob"]>>().toEqualTypeOf<Promise<Blob>>();
  expectTypeOf<ReturnType<Awaited<typeof json>["formData"]>>().toEqualTypeOf<Promise<FormData>>();
  expectTypeOf<Awaited<typeof json>["body"]>().toEqualTypeOf<Response["body"]>();
  const head = api.request("/range", { method: "HEAD" });
  expectTypeOf<Json<typeof head>>().toEqualTypeOf<never>();
  const noContent = api.request("/upload", { method: "POST", body: new FormData() });
  expectTypeOf<Json<typeof noContent>>().toEqualTypeOf<never>();
  // @ts-expect-error use response.text() instead of parseAs
  void api.request("/range", { method: "GET", parseAs: "text" });
  const oldOptions = { parseAs: "json" };
  // @ts-expect-error removed options are rejected through variables as well
  void api.request("/range", { ...oldOptions, method: "GET" });
});

test("invalid paths, parameters and missing bodies are rejected", () => {
  // @ts-expect-error required parameters
  void api.request("/pets/{id}", { method: "GET" });
  // @ts-expect-error unknown path
  void api.request("/nope", { method: "GET" });
  // @ts-expect-error missing request body
  void api.request("/pets", { method: "POST" });
  // @ts-expect-error wrong path parameter
  void api.request("/pets/{id}", { method: "GET", params: { path: { id: 1 } } });
});

test("literal bodies and nested arrays do not widen a default JSON response", () => {
  const result = api.request("/literal/{id}", {
    method: "POST",
    params: { path: { id: "a" } },
    body: { mode: "red", tags: ["a"], nested: { phase: "ready", steps: [1] } },
  });
  expectTypeOf<Json<typeof result>>().toEqualTypeOf<{ done: true } | { reason: string }>();
});

test("literal request bodies retain status narrowing", async () => {
  const result = await api.request("/literal/{id}", {
    method: "POST",
    params: { path: { id: "a" } },
    body: { mode: "blue", tags: [], nested: { phase: "pending", steps: [] } },
  });
  if (result.ok) {
    expectTypeOf(await result.json()).toEqualTypeOf<{ done: true }>();
  } else {
    expectTypeOf(await result.json()).toEqualTypeOf<{ reason: string }>();
  }
});

test("custom methods infer and narrow JSON responses from literal bodies", async () => {
  const result = api.request("/literal/{id}", {
    method: "COPY",
    params: { path: { id: "a" } },
    body: { mode: "red", tags: ["a"], nested: { phase: "ready", steps: [1] } },
    bodySerializer: (body) => {
      expectTypeOf(body).toEqualTypeOf<components["schemas"]["Literal"]>();
      return JSON.stringify(body);
    },
  });
  expectTypeOf<Json<typeof result>>().toEqualTypeOf<{ done: true } | { reason: string }>();
  const response = await result;
  if (response.ok) {
    expectTypeOf(await response.clone().json()).toEqualTypeOf<{ done: true }>();
  } else {
    expectTypeOf(await response.json()).toEqualTypeOf<{ reason: string }>();
  }
});

test("inferring literal bodies still rejects invalid fields and excess parameters", () => {
  const extraQuery = { filter: "all" as const, extra: true };
  void api.request("/literal/{id}", {
    method: "POST",
    // @ts-expect-error extra query keys remain invalid through a variable
    params: { path: { id: "a" }, query: extraQuery },
    body: { mode: "red", tags: [], nested: { phase: "ready", steps: [] } },
  });
  void api.request("/literal/{id}", {
    method: "POST",
    params: { path: { id: "a" } },
    // @ts-expect-error body mode must belong to its enum
    body: { mode: "green", tags: [], nested: { phase: "ready", steps: [] } },
  });
  void api.request("/literal/{id}", {
    method: "POST",
    params: { path: { id: "a" } },
    // @ts-expect-error nested enum fields remain constrained
    body: { mode: "red", tags: [], nested: { phase: "invalid", steps: [] } },
  });
  void api.request("/literal/{id}", {
    method: "COPY",
    params: { path: { id: "a" } },
    // @ts-expect-error array elements retain their schema type
    body: { mode: "red", tags: [1], nested: { phase: "ready", steps: [] } },
  });
});
