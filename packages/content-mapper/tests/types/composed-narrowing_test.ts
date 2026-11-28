import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/composed-narrowing.yaml.snap.ts";

type Schemas = components["schemas"];

test("oneOf compares properties across referenced allOf branches", () => {
  expectTypeOf<{ name: string; enabled: true }>().toExtend<Schemas["Exclusive"]>();
  expectTypeOf<{ id: number }>().toExtend<Schemas["Exclusive"]>();
  expectTypeOf<{ name: string; id: string }>().toExtend<Schemas["Exclusive"]>();
  expectTypeOf<{ name: number; id: number }>().toExtend<Schemas["Exclusive"]>();
  expectTypeOf<{ name: string; id: number }>().not.toExtend<Schemas["Exclusive"]>();
});

test("not rejects any matching alternative", () => {
  expectTypeOf<{ group: string }>().toExtend<Schemas["Exclusion"]>();
  expectTypeOf<{ group: string; include: false }>().not.toExtend<Schemas["Exclusion"]>();
  expectTypeOf<{ group: string; exclude: false }>().not.toExtend<Schemas["Exclusion"]>();
});

test("not excludes combinations of nested values across references", () => {
  expectTypeOf<{ first: { enabled: false }; second: { enabled: false } }>().not.toExtend<
    Schemas["UpdateSettings"]
  >();
  expectTypeOf<{
    first: { enabled: boolean };
    second: { enabled: true; label: string };
  }>().toExtend<Schemas["UpdateSettings"]>();
  expectTypeOf<{ first: { enabled: true }; second: { enabled: false } }>().toExtend<
    Schemas["UpdateSettings"]
  >();
  expectTypeOf<{ first: { enabled: false } }>().toExtend<Schemas["UpdateSettings"]>();
  expectTypeOf<{ second: { enabled: false } }>().toExtend<Schemas["UpdateSettings"]>();
  expectTypeOf<{ label: string }>().toExtend<Schemas["UpdateSettings"]>();
  expectTypeOf<{}>().not.toExtend<Schemas["UpdateSettings"]>();
});

test("missing nested values can satisfy not", () => {
  expectTypeOf<{}>().toExtend<Schemas["OptionalSettings"]>();
  expectTypeOf<{ channel: {} }>().toExtend<Schemas["OptionalSettings"]>();
  expectTypeOf<{ channel: { enabled: true } }>().toExtend<Schemas["OptionalSettings"]>();
  expectTypeOf<{ channel: { enabled: false } }>().not.toExtend<Schemas["OptionalSettings"]>();
});

test("small finite unique item sets generate only non-repeating tuples", () => {
  expectTypeOf<Schemas["UniqueReference"]>().toEqualTypeOf<[0] | [1] | [0, 1] | [1, 0] | null>();
  expectTypeOf<[]>().toExtend<Schemas["UniqueEnum"]>();
  expectTypeOf<["a", "d"]>().toExtend<Schemas["UniqueEnum"]>();
  expectTypeOf<["a", "a"]>().not.toExtend<Schemas["UniqueEnum"]>();
  expectTypeOf<["a", "b", "c"]>().not.toExtend<Schemas["UniqueEnum"]>();
  expectTypeOf<Schemas["ImpossibleUnique"]>().toBeNever();
  expectTypeOf<["a", "a"]>().toExtend<Schemas["LargeUnique"]>();
});

test("bounded tuples expand through ten items", () => {
  expectTypeOf<Schemas["UpToTen"]["length"]>().toEqualTypeOf<
    0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10
  >();
  expectTypeOf<Schemas["ExactlyTen"]["length"]>().toEqualTypeOf<10>();
  expectTypeOf<Schemas["UpToEleven"]["length"]>().toEqualTypeOf<number>();
});

test("nonempty property names exclude the empty key on objects only", () => {
  expectTypeOf<{}>().toExtend<Schemas["Dictionary"]>();
  expectTypeOf<{ name: string }>().toExtend<Schemas["Dictionary"]>();
  expectTypeOf<{ "": string; name: string }>().not.toExtend<Schemas["Dictionary"]>();
  expectTypeOf<string>().toExtend<Schemas["ImplicitDictionary"]>();
  expectTypeOf<{ name: string }>().toExtend<Schemas["ImplicitDictionary"]>();
  expectTypeOf<{ "": boolean }>().not.toExtend<Schemas["ImplicitDictionary"]>();
  expectTypeOf<{ name: string }>().toExtend<Schemas["RefinedDictionary"]>();
  expectTypeOf<{ name: string; "": boolean }>().not.toExtend<Schemas["RefinedDictionary"]>();
  expectTypeOf<{ "": boolean }>().not.toExtend<Schemas["RequiredEmptyName"]>();
});
