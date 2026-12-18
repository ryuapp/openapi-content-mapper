import { assertType, expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/recursive-containers.yaml.snap.ts";

type Schemas = components["schemas"];

type Json = string | number | boolean | null | Json[] | { [key: string]: Json };

test("recursive JSON arrays and dictionaries keep every branch without any", () => {
  type Actual = Schemas["JsonValue"];

  expectTypeOf<[Actual] extends [Json] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Json] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<Actual>().not.toBeAny();
  assertType<Actual>({ items: [1, true, null, "leaf", { nested: [false] }] });
  // @ts-expect-error functions are not JSON values
  assertType<Actual>({ nested: () => 1 });
  // @ts-expect-error undefined is not a JSON value
  assertType<Actual>(undefined);
  expectTypeOf<
    paths["/json"]["get"]["responses"][200]["content"]["application/json"]
  >().toEqualTypeOf<Actual>();
});

test("recursive prefixes constrain the first entry and allow an empty array or extra entries", () => {
  type Actual = Schemas["RecursiveTuple"];

  type Expected = string | [] | [Expected, ...unknown[]];

  expectTypeOf<[Actual] extends [Expected] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Expected] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  assertType<Actual>([[["leaf"]]]);
  assertType<Actual>(["first", 42]);
  assertType<Actual>([]);
  expectTypeOf<[number]>().not.toExtend<Actual>();
});

test("mutually recursive array unions preserve their distinct leaf types", () => {
  type A = string | B[];

  type B = number | A[];

  expectTypeOf<[Schemas["MutualA"]] extends [A] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[A] extends [Schemas["MutualA"]] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Schemas["MutualB"]] extends [B] ? true : false>().toEqualTypeOf<true>();
  assertType<Schemas["MutualA"]>([1, ["leaf"]]);
  // @ts-expect-error only the B model has a numeric leaf
  assertType<Schemas["MutualA"]>(1);
});

test("recursive index signatures preserve patterns and explicit properties", () => {
  type Pattern = string | { [key: string]: Pattern };

  expectTypeOf<[Schemas["PatternValue"]] extends [Pattern] ? true : false>().toEqualTypeOf<true>();
  assertType<Schemas["PatternValue"]>({ key1: { key2: "leaf" } });
  assertType<Schemas["WithProperties"]>({
    known: "root",
    child: { known: "nested", leaf: "value" },
  });
  // @ts-expect-error named properties remain required
  assertType<Schemas["WithProperties"]>({ child: "leaf" });
});

test("references discovered while emitting a deferred array remain defined", () => {
  type Actual = Schemas["DeferredReference"];

  type Expected = string | (Expected | number)[];

  expectTypeOf<[Actual] extends [Expected] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Expected] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  assertType<Actual>([1, ["leaf", 2]]);
  // @ts-expect-error the numeric leaf is only allowed inside an array
  assertType<Actual>(1);
});

test("registered external recursive unions generate usable path payloads", () => {
  type Actual = paths["/external"]["get"]["responses"][200]["content"]["application/json"];

  type Expected = string | Expected[];

  expectTypeOf<[Actual] extends [Expected] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Expected] extends [Actual] ? true : false>().toEqualTypeOf<true>();
  assertType<Actual>(["leaf", ["nested"]]);
  // @ts-expect-error an external reference does not widen its leaf type
  assertType<Actual>([1]);
});
