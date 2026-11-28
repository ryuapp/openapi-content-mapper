import { expectTypeOf, test } from "vite-plus/test";
import type { components as legacy } from "../snapshots/types/maximum-constraints-legacy.yaml.snap.ts";
import type { components } from "../snapshots/types/maximum-constraints.yaml.snap.ts";

type Schemas = components["schemas"];
type Legacy = legacy["schemas"];

test("small integer intervals and singleton numbers preserve inclusive and exclusive endpoints", () => {
  expectTypeOf<Schemas["Integers"]>().toEqualTypeOf<-2 | -1 | 0 | 1 | 2>();
  expectTypeOf<Schemas["ExclusiveIntegers"]>().toEqualTypeOf<-1 | 0 | 1>();
  expectTypeOf<Schemas["EightIntegers"]>().toEqualTypeOf<1 | 2 | 3 | 4 | 5 | 6 | 7 | 8>();
  expectTypeOf<Schemas["NineIntegers"]>().toEqualTypeOf<number>();
  expectTypeOf<Schemas["UpperOnly"]>().toEqualTypeOf<number>();
  expectTypeOf<Schemas["Fractions"]>().toEqualTypeOf<number>();
  expectTypeOf<Schemas["Singleton"]>().toEqualTypeOf<0.25>();
  expectTypeOf<Schemas["PreciseEndpoint"]>().toEqualTypeOf<number>();
  expectTypeOf<Schemas["ImpossibleInteger"]>().toBeNever();
  expectTypeOf<Schemas["ImpossibleNumber"]>().toBeNever();
  expectTypeOf<Schemas["IntOrNull"]>().toEqualTypeOf<0 | 1 | null>();
  expectTypeOf<Schemas["LiteralNumbers"]>().toEqualTypeOf<0 | 0.5 | "text">();
});

test("OpenAPI 3.0 treats exclusive bounds as flags", () => {
  expectTypeOf<Legacy["Exclusive"]>().toEqualTypeOf<1 | 2 | 3>();
  expectTypeOf<Legacy["Inclusive"]>().toEqualTypeOf<0 | 1 | 2 | null>();
  expectTypeOf<Legacy["Literal"]>().toEqualTypeOf<0 | 0.5>();
});

test("string bounds count Unicode code points in finite choices", () => {
  expectTypeOf<Schemas["ShortStrings"]>().toEqualTypeOf<"a" | "🌟" | 1 | null>();
  expectTypeOf<Schemas["LongConstant"]>().toBeNever();
  expectTypeOf<Schemas["ImpossibleString"]>().toBeNever();
  expectTypeOf<Schemas["PlainString"]>().toEqualTypeOf<string>();
});

test("array bounds constrain composition, literals and universal contains", () => {
  expectTypeOf<string>().toExtend<Schemas["ArrayLimit"]>();
  expectTypeOf<{}>().toExtend<Schemas["ArrayLimit"]>();
  expectTypeOf<[1, 2]>().toExtend<Schemas["ArrayLimit"]>();
  expectTypeOf<[1, 2, 3]>().not.toExtend<Schemas["ArrayLimit"]>();
  expectTypeOf<["a", "b"]>().toExtend<Schemas["ArrayLiterals"]>();
  expectTypeOf<["a", "b", "c"]>().not.toExtend<Schemas["ArrayLiterals"]>();
  expectTypeOf<[string, string]>().toExtend<Schemas["ArrayAllOf"]>();
  expectTypeOf<[string, string, string]>().not.toExtend<Schemas["ArrayAllOf"]>();
  expectTypeOf<string>().not.toExtend<Schemas["ArrayAllOf"]>();
  expectTypeOf<Schemas["CountAllItems"]>().toEqualTypeOf<[string] | [string, string]>();
  expectTypeOf<Schemas["CountTypedItems"]>().toEqualTypeOf<[string] | [string, string]>();
  expectTypeOf<Schemas["ContainsLiterals"]>().toEqualTypeOf<["a", "b"] | false>();
  expectTypeOf<Schemas["ImpossibleContains"]>().toBeNever();
});

test("a small key space preserves required properties and prohibits excess combinations", () => {
  type Closed = Schemas["ClosedObject"];
  expectTypeOf<{ id: number }>().toExtend<Closed>();
  expectTypeOf<{ id: number; left: string }>().toExtend<Closed>();
  expectTypeOf<{ id: number; right: boolean }>().toExtend<Closed>();
  expectTypeOf<{ id: number; left: string; right: boolean }>().not.toExtend<Closed>();
  expectTypeOf<{ left: string }>().not.toExtend<Closed>();

  type Dictionary = Schemas["FiniteDictionary"];
  expectTypeOf<{}>().toExtend<Dictionary>();
  expectTypeOf<{ red: string }>().toExtend<Dictionary>();
  expectTypeOf<{ red: string; green: string }>().not.toExtend<Dictionary>();
  expectTypeOf<{ id: string }>().toExtend<Schemas["SaturatedObject"]>();
  expectTypeOf<{ id: string; extra: string }>().not.toExtend<Schemas["SaturatedObject"]>();
  expectTypeOf<{ id: string }>().toExtend<Schemas["OpenObject"]>();
  expectTypeOf<{ id: string; extra: string }>().not.toExtend<Schemas["OpenObject"]>();
  expectTypeOf<{}>().toExtend<Schemas["Target"]>();
  expectTypeOf<{ id: string }>().toExtend<Schemas["Target"]>();
  expectTypeOf<{ id: string; extra: string }>().not.toExtend<Schemas["Target"]>();
  expectTypeOf<Schemas["ImpossibleObject"]>().toBeNever();
  expectTypeOf<Schemas["ObjectLiterals"]>().toEqualTypeOf<
    Record<string, never> | { a: 1 } | false
  >();
});
