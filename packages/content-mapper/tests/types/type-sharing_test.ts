import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { paths } from "../snapshots/types/type-sharing.yaml.snap.ts";

type First = paths["/pets/00"];

type Last = paths["/pets/23"];

test("shared types preserve complete operations and parameter requirements", () => {
  expectTypeOf<Last>().toEqualTypeOf<First>();
  expectTypeOf<NonNullable<Last["get"]["parameters"]["query"]>["page"]>().toEqualTypeOf<
    number | undefined
  >();
  expectTypeOf<
    paths["/pets/different"]["get"]["parameters"]["query"]["page"]
  >().toEqualTypeOf<string>();
});

test("shared types retain input, output, recursion and error bodies", () => {
  type Input = Last["post"]["requestBody"]["content"]["application/json"];

  type Output = Last["get"]["responses"][200]["content"]["application/json"];

  expectTypeOf<keyof Input>().toEqualTypeOf<"name" | "名前🐾" | "secret" | "children">();
  expectTypeOf<keyof Output>().toEqualTypeOf<"id" | "name" | "名前🐾" | "children">();
  expectTypeOf<NonNullable<Input["children"]>[number]>().toEqualTypeOf<Input>();
  expectTypeOf<NonNullable<Output["children"]>[number]>().toEqualTypeOf<Output>();
  expectTypeOf<
    Last["get"]["responses"][400]["content"]["application/problem+json"]
  >().toEqualTypeOf<{
    message: "Invalid filter";
  }>();
});

test("client inference remains precise when operation types are shared", async () => {
  const api = createClient<paths>();
  const result = await api.request("/pets/23", {
    method: "GET",
    params: { query: { page: 1, filter: { kind: "cat", labels: ["sleepy"] } } },
  });
  if (result.status === 200) {
    expectTypeOf((await result.json()).id).toEqualTypeOf<string>();
  } else {
    expectTypeOf((await result.json()).message).toEqualTypeOf<"Invalid filter">();
  }
  await api.request("/pets/23", { method: "POST", body: { name: "Demo", secret: "private" } });
  // @ts-expect-error The write-only property remains required on request bodies.
  await api.request("/pets/23", { method: "POST", body: { name: "Demo" } });
  // @ts-expect-error Sharing must not widen the separate endpoint's query type.
  await api.request("/pets/different", { method: "GET", params: { query: { page: 1 } } });
  // @ts-expect-error The separate endpoint retains its required query parameter.
  await api.request("/pets/different", { method: "GET" });
  const text = await api.request("/pets/different", {
    method: "GET",
    params: { query: { page: "first" } },
  });
  expectTypeOf(await text.text()).toEqualTypeOf<"different">();
});
