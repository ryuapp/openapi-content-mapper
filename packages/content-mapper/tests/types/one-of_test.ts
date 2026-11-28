import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/one-of.yaml.snap.ts";

type Schemas = components["schemas"];
type Assignable<Value, Schema> = [Value] extends [Schema] ? true : false;

test("oneOf removes literal values covered by multiple branches", () => {
  expectTypeOf<Schemas["Finite"]>().toEqualTypeOf<"red">();
  expectTypeOf<Schemas["Boolean"]>().toEqualTypeOf<false>();
  expectTypeOf<Schemas["WithEnum"]>().toEqualTypeOf<"red">();
  expectTypeOf<Schemas["Repeated"]>().toBeNever();
  expectTypeOf<Schemas["RepeatedArray"]>().toEqualTypeOf<string>();
});

test("oneOf excludes empty arrays shared by multiple branches", () => {
  type Choice = Schemas["ArrayChoice"];

  expectTypeOf<[]>().not.toExtend<Choice>();
  expectTypeOf<string>().toExtend<Choice>();
  expectTypeOf<[string, ...string[]]>().toExtend<Choice>();
  expectTypeOf<[{ label: string }]>().toExtend<Choice>();
  expectTypeOf<[boolean]>().toExtend<Choice>();
  expectTypeOf<[string, { label: string }]>().not.toExtend<Choice>();
  expectTypeOf<[]>().not.toExtend<Schemas["ReferencedArrayChoice"]>();
  expectTypeOf<[string]>().toExtend<Schemas["ReferencedArrayChoice"]>();
  expectTypeOf<[number]>().toExtend<Schemas["ReferencedArrayChoice"]>();
  expectTypeOf<[]>().toExtend<Schemas["TextArray"]>();
});

test("oneOf preserves a single empty array match and existing length bounds", () => {
  expectTypeOf<[]>().toExtend<Schemas["SingleEmptyArray"]>();
  expectTypeOf<[number]>().toExtend<Schemas["SingleEmptyArray"]>();
  expectTypeOf<[boolean]>().toExtend<Schemas["SingleEmptyArray"]>();
  expectTypeOf<Schemas["BoundedArrayChoice"]>().toEqualTypeOf<[number] | [number, number]>();
});

test("oneOf can exclude empty arrays from recursive choices", () => {
  const nested: Schemas["RecursiveArrayChoice"] = [["text"]];

  expectTypeOf<[]>().not.toExtend<Schemas["RecursiveArrayChoice"]>();
  expectTypeOf<[[]]>().not.toExtend<Schemas["RecursiveArrayChoice"]>();
  void nested;
});

test("oneOf tests property values as well as presence", () => {
  type Mixed = { name: string; score: number };
  expectTypeOf<Assignable<Mixed, Schemas["Object"]>>().toEqualTypeOf<false>();
  expectTypeOf<Assignable<Mixed, Schemas["Required"]>>().toEqualTypeOf<false>();
  expectTypeOf<Assignable<{ name: string }, Schemas["Required"]>>().toEqualTypeOf<true>();
  expectTypeOf<
    Assignable<{ name: string; score: string }, Schemas["Object"]>
  >().toEqualTypeOf<true>();
  expectTypeOf<Assignable<{ score: number }, Schemas["Object"]>>().toEqualTypeOf<true>();
  expectTypeOf<Assignable<{}, Schemas["Object"]>>().toEqualTypeOf<false>();
  expectTypeOf<Assignable<Mixed, Schemas["Inclusive"]>>().toEqualTypeOf<true>();
  expectTypeOf<Assignable<{ name: string }, Schemas["Optional"]>>().toEqualTypeOf<false>();
  expectTypeOf<
    Assignable<{ name: string; active: boolean }, Schemas["Optional"]>
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Assignable<{ name: string; active: string }, Schemas["Optional"]>
  >().toEqualTypeOf<true>();
});

test("oneOf preserves the negated property of each document source", () => {
  type Source = Schemas["DocumentSource"];
  expectTypeOf<{ text: string }>().toExtend<Source>();
  expectTypeOf<{ url: string }>().toExtend<Source>();
  expectTypeOf<{ text: string; url: string }>().not.toExtend<Source>();
  expectTypeOf<{}>().not.toExtend<Source>();
});

test("oneOf excludes the exact overlap of referenced objects", () => {
  type Choice = Schemas["SummaryChoice"];
  expectTypeOf<{ label: string }>().toExtend<Choice>();
  expectTypeOf<{ label: string; detail: number }>().toExtend<Choice>();
  expectTypeOf<{ label: string; detail: string }>().not.toExtend<Choice>();
});
