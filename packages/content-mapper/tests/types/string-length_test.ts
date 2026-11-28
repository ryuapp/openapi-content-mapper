import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/literal-composition.yaml.snap.ts";

type Schemas = components["schemas"];

test("maxLength zero restricts string values and preserves other types", () => {
  expectTypeOf<Schemas["EmptyString"]>().toEqualTypeOf<"">();
  expectTypeOf<Schemas["NullableEmptyString"]>().toEqualTypeOf<"" | null>();
  expectTypeOf<Schemas["ImpossibleString"]>().toBeNever();
  expectTypeOf<Schemas["ShortString"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["EmptyStringOrNumber"]>().toEqualTypeOf<"" | number>();
  expectTypeOf<Schemas["UntypedLength"]>().toEqualTypeOf<"" | number | boolean | null | object>();
});

test("the length constraint also applies to literals and composed schemas", () => {
  expectTypeOf<Schemas["EmptyLiteralFromEnum"]>().toEqualTypeOf<"" | 1>();
  expectTypeOf<Schemas["ImpossibleConst"]>().toBeNever();
  expectTypeOf<Schemas["EmptyIntersection"]>().toEqualTypeOf<"">();
  expectTypeOf<Schemas["EmptyReferenceIntersection"]>().toEqualTypeOf<"" | number>();
  expectTypeOf<Schemas["ExclusiveEmpty"]>().toEqualTypeOf<"full">();
  expectTypeOf<Schemas["EmptyOrMode"]>().toEqualTypeOf<"" | "fast" | "slow">();
});
