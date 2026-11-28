import type { paths } from "../tests/fixtures/responses.openapi.yaml";
import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";

const api = createClient<paths>();

test("status and ok narrow JSON types, including through native clones", async () => {
  const response = await api("/pets", { method: "GET" });
  expectTypeOf(response).toMatchTypeOf<Response>();
  expectTypeOf(await response.json()).toEqualTypeOf<{ name: string } | { message: string }>();
  if (response.status === 200) {
    expectTypeOf(response.ok).toEqualTypeOf<true>();
    expectTypeOf(await response.json()).toEqualTypeOf<{ name: string }>();
    expectTypeOf(await response.clone().clone().json()).toEqualTypeOf<{ name: string }>();
    expectTypeOf(response.clone().status).toEqualTypeOf<200>();
  }
  if (response.status === 404) {
    expectTypeOf(response.ok).toEqualTypeOf<false>();
    expectTypeOf(await response.json()).toEqualTypeOf<{ message: string }>();
  }
  if (response.ok) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ name: string }>();
  } else {
    expectTypeOf(await response.json()).toEqualTypeOf<{ message: string }>();
  }
  const clone = response.clone();
  if (clone.status === 200) {
    expectTypeOf(await clone.json()).toEqualTypeOf<{ name: string }>();
  }
  // @ts-expect-error the native response has no parsed data wrapper
  void response.data;
  // @ts-expect-error the native response has no parsed error wrapper
  void response.error;
});

test("exact statuses override ranges and ranges override default", async () => {
  const response = await api("/precedence", { method: "GET" });
  if (response.status === 200) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ exact: true }>();
  }
  if (response.status === 201) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ success: true }>();
  }
  if (response.status === 204 || response.status === 205) {
    expectTypeOf(await response.json()).toBeNever();
    expectTypeOf(await response.text()).toEqualTypeOf<"">();
  }
  if (response.status === 404) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ missing: true }>();
  }
  if (response.status === 400) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ clientError: true }>();
  }
  if (response.status === 500) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ fallback: true }>();
  }
  if (response.status === 304) {
    expectTypeOf(await response.json()).toBeNever();
  }
  if (response.ok) {
    expectTypeOf(await response.json()).toEqualTypeOf<{ exact: true } | { success: true }>();
  } else {
    expectTypeOf(await response.json()).toEqualTypeOf<
      { missing: true } | { clientError: true } | { fallback: true }
    >();
  }
});

test("string status keys and vendor JSON media types retain their types", async () => {
  const response = await api("/string-status", { method: "GET" });
  expectTypeOf(response.status).toEqualTypeOf<201>();
  expectTypeOf(response.ok).toEqualTypeOf<true>();
  expectTypeOf(await response.json()).toEqualTypeOf<{ created: true }>();
});

test("unknown and non-JSON representations never become any", async () => {
  const plain = await api("/plain", { method: "GET" });
  expectTypeOf(await plain.text()).toEqualTypeOf<string>();
  expectTypeOf(await plain.json()).toBeUnknown();
  const unknown = await api("/unknown", { method: "GET" });
  expectTypeOf(await unknown.json()).toBeUnknown();
  const unspecified = await api("/unspecified", { method: "GET" });
  expectTypeOf(await unspecified.json()).toBeUnknown();
  expectTypeOf(unspecified.status).toEqualTypeOf<number>();
  expectTypeOf(unspecified.ok).toEqualTypeOf<boolean>();
});

test("empty bodies and HEAD do not promise a JSON value", async () => {
  const empty = await api("/empty", { method: "GET" });
  expectTypeOf(await empty.json()).toBeNever();
  expectTypeOf(await empty.text()).toEqualTypeOf<"">();
  const head = await api("/head", { method: "HEAD" });
  expectTypeOf(await head.json()).toBeNever();
  expectTypeOf(await head.clone().json()).toBeNever();
  expectTypeOf(await head.text()).toEqualTypeOf<"">();
});
