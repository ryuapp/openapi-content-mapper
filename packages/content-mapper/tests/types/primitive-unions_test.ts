import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/primitive-unions.yaml.snap.ts";

type Schemas = components["schemas"];

test("pattern schemas generate plain string types", () => {
  expectTypeOf<Schemas["PatternString"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["ExactPattern"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["WithOtherTypes"]>().toEqualTypeOf<string | null>();
});

test("union normalization drops only values covered by broad branches", () => {
  expectTypeOf<Schemas["PartialEnum"]>().toEqualTypeOf<string | 1 | null>();
  expectTypeOf<Schemas["BroadNumber"]>().toEqualTypeOf<number | "a">();
  expectTypeOf<Schemas["BroadBoundedNumber"]>().toEqualTypeOf<number>();
  expectTypeOf<Schemas["NestedUnion"]>().toEqualTypeOf<string | null>();
  expectTypeOf<Schemas["BroadString"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["BroadStringOneOf"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["BroadBoolean"]>().toBeBoolean();
  expectTypeOf<Schemas["SingularTypes"]>().toEqualTypeOf<number | null>();
  expectTypeOf<Schemas["NarrowStrings"]>().toEqualTypeOf<"a" | "b" | null>();
  expectTypeOf<Schemas["NarrowNumbers"]>().toEqualTypeOf<1 | 2 | null>();
  expectTypeOf<Schemas["ExclusiveFinite"]>().toEqualTypeOf<"a">();
});

test("additionalProperties preserves string enum constraints in unions", () => {
  expectTypeOf<Schemas["StringEnumWithAdditionalProperties"]>().toEqualTypeOf<"a" | "b" | "c">();
  expectTypeOf<Schemas["ExclusiveStringEnumWithAdditionalProperties"]>().toEqualTypeOf<"a">();
});
