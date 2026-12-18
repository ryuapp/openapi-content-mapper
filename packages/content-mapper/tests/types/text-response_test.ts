import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { paths } from "../snapshots/types/text-responses.yaml.snap.ts";

const api = createClient<paths>();

test("text enums and constants reach native response readers and clones", async () => {
  expectTypeOf<paths["/literal"]["get"]["responses"][200]["content"]["text/plain"]>().toEqualTypeOf<
    "ok" | "ng"
  >();
  const response = await api.request("/literal", { method: "GET" });
  expectTypeOf(response).toMatchTypeOf<Response>();
  expectTypeOf(await response.text()).toEqualTypeOf<"ok" | "ng" | "bad">();
  if (response.status === 200) {
    expectTypeOf(await response.text()).toEqualTypeOf<"ok" | "ng">();
    expectTypeOf(await response.clone().clone().text()).toEqualTypeOf<"ok" | "ng">();
  }
  if (response.status === 400) {
    expectTypeOf(await response.text()).toEqualTypeOf<"bad">();
  }
  if (response.ok) {
    expectTypeOf(await response.text()).toEqualTypeOf<"ok" | "ng">();
  } else {
    expectTypeOf(await response.clone().text()).toEqualTypeOf<"bad">();
  }
  const clone = response.clone();
  if (clone.status === 200) {
    expectTypeOf(await clone.text()).toEqualTypeOf<"ok" | "ng">();
  }
  const constant = await api.request("/constant", { method: "GET" });
  expectTypeOf(await constant.text()).toEqualTypeOf<"ready">();
});

test("text response types follow exact, range and default status precedence", async () => {
  const response = await api.request("/ranges", { method: "GET" });
  if (response.status === 200) {
    expectTypeOf(await response.text()).toEqualTypeOf<"exact">();
  }
  if (response.status === 201) {
    expectTypeOf(await response.text()).toEqualTypeOf<"accepted">();
  }
  if (response.status === 404) {
    expectTypeOf(await response.text()).toEqualTypeOf<"unexpected">();
  }
  if (response.status === 204 || response.status === 205 || response.status === 304) {
    expectTypeOf(await response.text()).toEqualTypeOf<"">();
  }
  if (response.ok) {
    expectTypeOf(await response.text()).toEqualTypeOf<"exact" | "accepted" | "">();
  } else {
    expectTypeOf(await response.text()).toEqualTypeOf<"unexpected" | "">();
  }
});

test("multiple text formats preserve their string literals", async () => {
  const response = await api.request("/text-formats", { method: "GET" });
  expectTypeOf(await response.text()).toEqualTypeOf<"plain" | "csv">();
});

test("non-text representations and unknown schemas keep the native string type", async () => {
  const mixed = await api.request("/mixed", { method: "GET" });
  expectTypeOf(await mixed.text()).toEqualTypeOf<string>();
  expectTypeOf(await mixed.json()).toEqualTypeOf<{ ok: boolean }>();
  const unknown = await api.request("/unknown", { method: "GET" });
  expectTypeOf(await unknown.text()).toEqualTypeOf<string>();
  const nonString = await api.request("/non-string", { method: "GET" });
  expectTypeOf(await nonString.text()).toEqualTypeOf<string>();
});

test("HEAD and empty response bodies resolve to the empty string", async () => {
  const empty = await api.request("/empty", { method: "GET" });
  expectTypeOf(await empty.text()).toEqualTypeOf<"">();
  const head = await api.request("/empty", { method: "HEAD" });
  expectTypeOf(await head.clone().text()).toEqualTypeOf<"">();
});
