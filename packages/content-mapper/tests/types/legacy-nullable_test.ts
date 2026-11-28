import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/legacy-nullable.yaml.snap.ts";

type Schemas = components["schemas"];

test("oneOf removes overlapping null without restricting arbitrary strings or numbers", () => {
  expectTypeOf<Schemas["NullableScalarChoice"]>().toEqualTypeOf<number | string>();
  expectTypeOf<null>().not.toExtend<Schemas["NullableScalarChoice"]>();
});

test("oneOf removes overlapping null and strings from finite enum branches", () => {
  type Choice = Schemas["FiniteScalarChoice"];

  expectTypeOf<Choice>().toEqualTypeOf<number | "-INF" | "NaN" | "finite">();
  expectTypeOf<null>().not.toExtend<Choice>();
  expectTypeOf<"INF">().not.toExtend<Choice>();
  expectTypeOf<Schemas["NullableEnumChoice"]>().toEqualTypeOf<"finite" | null>();
});

test("legacy oneOf excludes null shared by arrays, objects and scalars", () => {
  expectTypeOf<Schemas["NullableArrayChoice"]>().toEqualTypeOf<string | number | string[]>();
  expectTypeOf<string | Record<string, unknown>>().toExtend<Schemas["NullableObjectOrString"]>();
  expectTypeOf<null>().not.toExtend<Schemas["NullableObjectOrString"]>();
  expectTypeOf<Schemas["SingleNullChoice"]>().toEqualTypeOf<string[] | "text" | boolean | null>();
});

test("a nullable dictionary can contain either tagged value and can itself be null", () => {
  type Dictionary = Schemas["NullableDictionary"];

  expectTypeOf<null>().toExtend<Dictionary>();
  expectTypeOf<{
    label: { kind: "text"; value: "sample" };
    count: { kind: "number"; value: 42 };
  }>().toExtend<Dictionary>();
  expectTypeOf<{ label: null }>().not.toExtend<Dictionary>();
  expectTypeOf<{ label: { kind: "text"; value: 42 } }>().not.toExtend<Dictionary>();
});

test("nullable response properties with defaults can be omitted", () => {
  type Output = paths["/result"]["get"]["responses"]["2XX"]["content"]["application/json"];

  expectTypeOf<Output>().toEqualTypeOf<{ value?: boolean | null }>();
  expectTypeOf<{}>().toExtend<Output>();
  expectTypeOf<{ value: null }>().toExtend<Output>();
  expectTypeOf<{ value: string }>().not.toExtend<Output>();
});

test("a negated integer condition preserves a nullable property's null case", () => {
  expectTypeOf<{ active: true }>().toExtend<Schemas["NullableExclusion"]>();
  expectTypeOf<{ active: true; count: null }>().toExtend<Schemas["NullableExclusion"]>();
  expectTypeOf<{ active: true; count: 1 }>().not.toExtend<Schemas["NullableExclusion"]>();
});

test("negated object conditions distinguish null and the empty object", () => {
  expectTypeOf<{}>().toExtend<Schemas["NullableObjectExclusion"]>();
  expectTypeOf<{ options: null }>().toExtend<Schemas["NullableObjectExclusion"]>();
  expectTypeOf<{ options: {} }>().not.toExtend<Schemas["NullableObjectExclusion"]>();
  expectTypeOf<{}>().toExtend<Schemas["NullableNonemptyObjectExclusion"]>();
  expectTypeOf<{ options: null }>().toExtend<Schemas["NullableNonemptyObjectExclusion"]>();
  expectTypeOf<{ options: {} }>().toExtend<Schemas["NullableNonemptyObjectExclusion"]>();
  expectTypeOf<{ options: { name: string } }>().not.toExtend<
    Schemas["NullableNonemptyObjectExclusion"]
  >();
  expectTypeOf<{ options: { name: string } }>().toExtend<
    Schemas["NullableLargerObjectExclusion"]
  >();
});

test("legacy nullable applies to scalars, enums, arrays, references and compositions", () => {
  expectTypeOf<Schemas["Text"]>().toEqualTypeOf<string | null>();
  expectTypeOf<Schemas["Number"]>().toEqualTypeOf<number | null>();
  expectTypeOf<Schemas["Enum"]>().toEqualTypeOf<"active" | "inactive" | null>();
  expectTypeOf<Schemas["EnumWithoutNull"]>().toEqualTypeOf<"active" | "inactive">();
  expectTypeOf<Schemas["Array"]>().toEqualTypeOf<number[] | null>();
  expectTypeOf<Schemas["Alias"]>().toEqualTypeOf<string | null>();
  expectTypeOf<Schemas["Choice"]>().toEqualTypeOf<string | number>();
  expectTypeOf<Schemas["Wrapped"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["NonNullable"]>().toEqualTypeOf<string>();
  const object: Schemas["Intersection"] = { id: "1" };
  const nullable: Schemas["Intersection"] = null;
  const closed: Schemas["Closed"] = null;
  // @ts-expect-error nullable object intersections still reject primitive values
  const wrong: Schemas["Intersection"] = "1";
  void [object, nullable, closed, wrong];
});

test("nullable widens the declared type subject to every composition constraint", () => {
  expectTypeOf<Schemas["Outcome"]>().toEqualTypeOf<"success" | "failure">();
  expectTypeOf<Schemas["NullableOutcome"]>().toEqualTypeOf<"success" | "failure">();
  expectTypeOf<Schemas["NullableEnumIntersection"]>().toEqualTypeOf<"success">();
  expectTypeOf<Schemas["CommonOutcome"]>().toEqualTypeOf<"success">();
  expectTypeOf<null>().toExtend<Schemas["NullableObjectChoice"]>();
  expectTypeOf<{ id: number }>().toExtend<Schemas["NullableObjectChoice"]>();
  expectTypeOf<string>().not.toExtend<Schemas["NullableObjectChoice"]>();
});

test("nullable remains independent of optionality and request/response direction", () => {
  type Input = paths["/records"]["post"]["requestBody"]["content"]["application/json"];

  type Output = paths["/records"]["post"]["responses"][200]["content"]["application/json"];

  const input: Input = {
    name: null,
    secret: "s",
    next: { name: null, secret: "s" },
    children: [{ name: null, secret: "s" }],
  };
  const output: Output = {
    id: "1",
    name: null,
    next: { id: "2", name: null },
    children: [{ id: "2", name: null }],
  };
  expectTypeOf<Input["name"]>().toEqualTypeOf<string | null>();
  expectTypeOf<Extract<Input["next"], null>>().toBeNever();
  expectTypeOf<Extract<Output["next"], null>>().toBeNever();
  expectTypeOf<"id" extends keyof Input ? true : false>().toEqualTypeOf<false>();
  expectTypeOf<"secret" extends keyof Output ? true : false>().toEqualTypeOf<false>();
  // @ts-expect-error nullable properties can still be required
  const missing: Input = { secret: "s" };
  const api = createClient<paths>();
  void api("/records", { method: "POST", body: input });
  void [output, missing];
});

test("legacy nullable multipart fields retain null alongside Blob and File", () => {
  type Body = paths["/upload"]["post"]["requestBody"]["content"]["multipart/form-data"];

  expectTypeOf<Body["file"]>().toEqualTypeOf<Blob | null>();
  const file: Body = { file: new File([], "image.png") };
  const empty: Body = { file: null };
  void [file, empty];
});
