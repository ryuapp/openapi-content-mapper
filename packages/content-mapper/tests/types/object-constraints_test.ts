import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/object-constraints.yaml.snap.ts";

type Schemas = components["schemas"];

test("negating the other JSON types retains an object or null", () => {
  type Filter = Schemas["OptionalFilter"];
  expectTypeOf<Filter>().toEqualTypeOf<{ mode?: "low" | "high" } | null>();
  expectTypeOf<string>().not.toExtend<Filter>();
  expectTypeOf<[]>().not.toExtend<Filter>();
});

test("a zero property limit allows the empty object without widening other branches", () => {
  type Failure = Schemas["Failure"];
  expectTypeOf<null>().toExtend<Failure>();
  expectTypeOf<{}>().toExtend<Failure>();
  expectTypeOf<{ code: string; message: string; field: null }>().toExtend<Failure>();
  expectTypeOf<{ code: string }>().not.toExtend<Failure>();
});

test("else requires a property when the condition does not match", () => {
  type Task = Schemas["Task"];
  type Base = { id: string };
  expectTypeOf<Base>().not.toExtend<Task>();
  expectTypeOf<Base & { strategy: { kind: "local" } }>().not.toExtend<Task>();
  expectTypeOf<Base & { strategy: { kind: "local" }; options: null }>().toExtend<Task>();
  expectTypeOf<Base & { strategy: { kind: "remote" } }>().toExtend<Task>();
  expectTypeOf<Base & { strategy: { kind: "batch" } }>().toExtend<Task>();
});

test("minProperties requires a key in closed objects and open dictionaries", () => {
  type Update = Schemas["SettingsUpdate"];
  type Dictionary = Schemas["NonEmptyDictionary"];
  expectTypeOf<{}>().not.toExtend<Update>();
  expectTypeOf<{ label: undefined }>().not.toExtend<Update>();
  expectTypeOf<{ label: string }>().toExtend<Update>();
  expectTypeOf<{ tags: {} }>().toExtend<Update>();
  expectTypeOf<{}>().not.toExtend<Dictionary>();
  expectTypeOf<Dictionary[string]>().toEqualTypeOf<Schemas["Entry"]>();
});

test("not can prohibit a combination of required properties", () => {
  type Configuration = Schemas["Configuration"];
  expectTypeOf<{ preset: string }>().toExtend<Configuration>();
  expectTypeOf<{ plugins: null; template: string }>().toExtend<Configuration>();
  expectTypeOf<{ preset: string; plugins: null }>().not.toExtend<Configuration>();
  expectTypeOf<{ preset: string; template: string }>().not.toExtend<Configuration>();

  type Action = Schemas["Action"];
  expectTypeOf<{ kind: "keep" }>().toExtend<Action>();
  expectTypeOf<{ kind: "change"; value: number }>().toExtend<Action>();
  expectTypeOf<{ kind: "change" }>().not.toExtend<Action>();
  expectTypeOf<{ kind: "keep"; value: number }>().not.toExtend<Action>();
});
