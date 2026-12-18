import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/request-defaults.yaml.snap.ts";

type Input = paths["/records"]["post"]["requestBody"]["content"]["application/json"];

type Output = paths["/records"]["post"]["responses"][200]["content"]["application/json"];

test("referenced defaults remain optional in requests and responses", () => {
  type Minimal = { name: string; active: boolean };

  expectTypeOf<Minimal>().toExtend<Input>();
  expectTypeOf<Minimal>().toExtend<Output>();
  expectTypeOf<Pick<Input, "kind" | "count" | "nullable">>().toEqualTypeOf<{
    kind?: "basic" | "advanced";
    count?: number;
    nullable?: string | null;
  }>();
  expectTypeOf<Pick<Output, "kind" | "count" | "nullable">>().toEqualTypeOf<
    Pick<Input, "kind" | "count" | "nullable">
  >();
  expectTypeOf<
    Pick<components["schemas"]["Record"], "kind" | "count" | "nullable">
  >().toEqualTypeOf<{
    kind: "basic" | "advanced";
    count: number;
    nullable: string | null;
  }>();
  expectTypeOf<{ name: string }>().not.toExtend<Input>();
  expectTypeOf<{ name: string }>().not.toExtend<Output>();
});

test("default optionality follows aliases, nested objects, recursive arrays, dictionaries and tuples", () => {
  expectTypeOf<NonNullable<Input["nested"]>>().toEqualTypeOf<{ enabled?: boolean }>();
  expectTypeOf<NonNullable<Output["nested"]>>().toEqualTypeOf<{ enabled?: boolean }>();
  expectTypeOf<NonNullable<Input["children"]>[number]>().toEqualTypeOf<Input>();
  expectTypeOf<NonNullable<Input["byName"]>[string]>().toEqualTypeOf<Input>();
  expectTypeOf<NonNullable<Input["pair"]>[0]>().toEqualTypeOf<Input | undefined>();
  expectTypeOf<NonNullable<Output["children"]>[number]>().toEqualTypeOf<Output>();
  expectTypeOf<NonNullable<Output["byName"]>[string]>().toEqualTypeOf<Output>();
  expectTypeOf<NonNullable<Output["pair"]>[0]>().toEqualTypeOf<Output | undefined>();
});

test("referenced parameter objects and client bodies use input defaults", () => {
  type Filter = NonNullable<paths["/records"]["post"]["parameters"]["query"]>["filter"];

  expectTypeOf<NonNullable<Filter>>().toEqualTypeOf<Input>();
  const api = createClient<paths>();
  void api.request("/records", { method: "POST", body: { name: "record", active: true } });
});

test("client event components use regular component types", () => {
  type Schemas = components["schemas"];
  expectTypeOf<Schemas["UpdateRecord"]["record"]>().toEqualTypeOf<Schemas["Record"]>();
  expectTypeOf<Schemas["ClientEvent"]>().toEqualTypeOf<
    Schemas["UpdateRecord"] | Schemas["DeleteRecord"]
  >();
});
