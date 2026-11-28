import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/literal-composition.yaml.snap.ts";

type Schemas = components["schemas"];

test("enum values remain narrow alongside anyOf, allOf and oneOf", () => {
  expectTypeOf<Schemas["EnumAnyOf"]>().toEqualTypeOf<"red" | "blue">();
  expectTypeOf<Schemas["EnumAllOf"]>().toEqualTypeOf<"red" | "blue">();
  expectTypeOf<Schemas["EnumOneOf"]>().toEqualTypeOf<"red" | "blue">();
  // @ts-expect-error the string branch must not widen the enum
  const invalid: Schemas["EnumAnyOf"] = "green";
  // @ts-expect-error numeric branches cannot widen the enum either
  const number: Schemas["EnumOneOf"] = 1;
  void [invalid, number];
});

test("primitive constants remain literal types alongside a composition", () => {
  expectTypeOf<Schemas["ConstString"]>().toEqualTypeOf<"fixed">();
  // @ts-expect-error anyOf does not allow arbitrary strings
  const invalid: Schemas["ConstString"] = "other";
  void invalid;
});

test("object and array constants retain exact values and tuple lengths", () => {
  expectTypeOf<Schemas["ConstObject"]>().toEqualTypeOf<{ kind: "fixed"; count: 1 }>();
  expectTypeOf<Schemas["ConstArray"]>().toEqualTypeOf<[1, "two"]>();
  // @ts-expect-error the constant's count property is still required
  const missing: Schemas["ConstObject"] = { kind: "fixed" };
  // @ts-expect-error an array branch cannot widen a constant object
  const array: Schemas["ConstObject"] = ["fixed"];
  void [missing, array];
});

test("literal constraints reach request parameters, bodies and responses", () => {
  expectTypeOf<paths["/literal"]["get"]["parameters"]["query"]>().toEqualTypeOf<{
    mode: "red" | "blue";
  }>();
  expectTypeOf<
    paths["/literal"]["post"]["requestBody"]["content"]["application/json"]
  >().toEqualTypeOf<{ mode: "red" | "blue" }>();
  const client = createClient<paths>();
  void client("/literal", { method: "GET", params: { query: { mode: "red" } } });
  // @ts-expect-error fetch cannot accept arbitrary strings from anyOf
  void client("/literal", { method: "GET", params: { query: { mode: "green" } } });
  // @ts-expect-error the same enum constraint applies to request bodies
  void client("/literal", { method: "POST", body: { mode: "green" } });
  const response = client("/literal", { method: "POST", body: { mode: "blue" } });
  expectTypeOf<ReturnType<Awaited<typeof response>["json"]>>().toEqualTypeOf<Promise<"fixed">>();
});
