import type { paths } from "../tests/fixtures/responses.openapi.yaml";
import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "./client.ts";

const api = createClient<paths>();

test("a wildcard representation retains its schema when read as JSON", async () => {
  const response = await api.request("/wildcard", { method: "GET" });
  expectTypeOf(await response.json()).toEqualTypeOf<{ count: number }>();
});

test("text readers preserve string literals when every value is a string", async () => {
  const response = await api.request("/state", { method: "GET" });
  if (response.status === 200) {
    expectTypeOf(await response.text()).toEqualTypeOf<"ready" | "busy">();
  } else {
    expectTypeOf(await response.text()).toEqualTypeOf<string>();
  }
});

test("JSON readers retain every JSON representation and exclude text representations", async () => {
  const json = await api.request("/json", { method: "GET" });
  expectTypeOf(await json.json()).toEqualTypeOf<{ id: number }>();
  expectTypeOf(await json.text()).toEqualTypeOf<string>();
  const formats = await api.request("/formats", { method: "GET" });
  expectTypeOf(await formats.json()).toEqualTypeOf<
    { normal: true } | { problem: true } | { vendor: true }
  >();
  expectTypeOf(await formats.text()).toEqualTypeOf<string>();
  const jsonFormats = await api.request("/json-formats", { method: "GET" });
  expectTypeOf(await jsonFormats.clone().json()).toEqualTypeOf<null | { error: true }>();
  expectTypeOf(await jsonFormats.text()).toEqualTypeOf<string>();
  const empty = await api.request("/empty", { method: "GET" });
  expectTypeOf(await empty.json()).toBeNever();
  expectTypeOf(await empty.text()).toEqualTypeOf<"">();
  const nullable = await api.request("/null", { method: "GET" });
  expectTypeOf(await nullable.json()).toBeNull();
  const impossible = await api.request("/never", { method: "GET" });
  expectTypeOf(await impossible.json()).toBeNever();
});

test("native Response members remain intact alongside the typed readers", async () => {
  const response = await api.request("/json", { method: "GET" });
  expectTypeOf(response).toMatchTypeOf<Response>();
  expectTypeOf<Omit<typeof response, "json" | "text" | "clone" | "status" | "ok">>().toEqualTypeOf<
    Omit<Response, "json" | "text" | "clone" | "status" | "ok">
  >();
  expectTypeOf(response.clone().clone()).toEqualTypeOf<typeof response>();
  expectTypeOf(await response.clone().json()).toEqualTypeOf<{ id: number }>();
  // @ts-expect-error response statuses stay read-only
  response.status = 404;
});
