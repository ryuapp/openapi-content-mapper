import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/enum-exclusions.yaml.snap.ts";

type Schemas = components["schemas"];

test("not removes matching literals from finite enum types", () => {
  expectTypeOf<Schemas["Direct"]>().toEqualTypeOf<"red" | "1" | false>();
  expectTypeOf<Schemas["Numeric"]>().toEqualTypeOf<1 | 2.5>();
  expectTypeOf<Schemas["Empty"]>().toBeNever();
  expectTypeOf<Schemas["Unmatched"]>().toEqualTypeOf<"red" | "blue">();
});

test("not applies across conjunctions and references with its original scope", () => {
  expectTypeOf<Schemas["WideFilter"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["ReferencedIntersection"]>().toBeNever();
  expectTypeOf<Schemas["ReferenceSibling"]>().toEqualTypeOf<"red" | 1 | "1" | false>();
  expectTypeOf<Schemas["Alternative"]>().toEqualTypeOf<"red" | "blue">();
});
