import { expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/recursive-containers.yaml.snap.ts";

type Schemas = components["schemas"];

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

test("recursive JSON arrays and dictionaries keep every branch without any", () => {
  type Actual = Schemas["JsonValue"];

  expectTypeOf<[Actual] extends [Json] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Json] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<Actual>().not.toBeAny();
  const nested: Actual = { items: [1, true, null, "leaf", { nested: [false] }] };
  // @ts-expect-error functions are not JSON values
  const invalid: Actual = { nested: () => 1 };
  // @ts-expect-error undefined is not a JSON value
  const missing: Actual = undefined;
  expectTypeOf<
    paths["/json"]["get"]["responses"][200]["content"]["application/json"]
  >().toEqualTypeOf<Actual>();
  void [nested, invalid, missing];
});

test("recursive prefixes constrain the first entry and allow an empty array or extra entries", () => {
  type Actual = Schemas["RecursiveTuple"];

  type Expected = string | [] | [Expected, ...unknown[]];

  expectTypeOf<[Actual] extends [Expected] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Expected] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  const nested: Actual = [[["leaf"]]];
  const withTail: Actual = ["first", 42];
  const empty: Actual = [];
  expectTypeOf<[number]>().not.toExtend<Actual>();
  void [nested, withTail, empty];
});

test("mutually recursive array unions preserve their distinct leaf types", () => {
  type A = string | B[];

  type B = number | A[];

  expectTypeOf<[Schemas["MutualA"]] extends [A] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[A] extends [Schemas["MutualA"]] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Schemas["MutualB"]] extends [B] ? true : false>().toEqualTypeOf<true>();
  const nested: Schemas["MutualA"] = [1, ["leaf"]];
  // @ts-expect-error only the B model has a numeric leaf
  const invalid: Schemas["MutualA"] = 1;
  void [nested, invalid];
});

test("recursive index signatures preserve patterns and explicit properties", () => {
  type Pattern = string | { [key: string]: Pattern };

  expectTypeOf<[Schemas["PatternValue"]] extends [Pattern] ? true : false>().toEqualTypeOf<true>();
  const pattern: Schemas["PatternValue"] = { key1: { key2: "leaf" } };
  const properties: Schemas["WithProperties"] = {
    known: "root",
    child: { known: "nested", leaf: "value" },
  };
  // @ts-expect-error named properties remain required
  const missing: Schemas["WithProperties"] = { child: "leaf" };
  void [pattern, properties, missing];
});

test("references discovered while emitting a deferred array remain defined", () => {
  type Actual = Schemas["DeferredReference"];

  type Expected = string | (Expected | number)[];

  expectTypeOf<[Actual] extends [Expected] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Expected] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  const nested: Actual = [1, ["leaf", 2]];
  // @ts-expect-error the numeric leaf is only allowed inside an array
  const invalid: Actual = 1;
  void [nested, invalid];
});

test("registered external recursive unions generate usable path payloads", () => {
  type Actual = paths["/external"]["get"]["responses"][200]["content"]["application/json"];

  type Expected = string | Expected[];

  expectTypeOf<[Actual] extends [Expected] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Expected] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  const nested: Actual = ["leaf", ["nested"]];
  // @ts-expect-error an external reference does not widen its leaf type
  const invalid: Actual = [1];
  void [nested, invalid];
});
