import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/simd-scanning.yaml.snap.ts";

type Boundaries = components["schemas"]["Boundaries"];

test("quoted delimiters and escapes remain literal across vector boundaries", () => {
  expectTypeOf<
    Boundaries["quoted"]
  >().toEqualTypeOf<"abcdefghijklmno# [not a collection]: value">();
  expectTypeOf<Boundaries["escaped"]>().toEqualTypeOf<'abcdefghijklmno"quoted"\\tail'>();
  expectTypeOf<Boundaries["doubled"]>().toEqualTypeOf<"abcdefghijklmno'single quote # value">();
});

test("flow collections and Unicode block scalars retain their types", () => {
  expectTypeOf<Boundaries["flow"]>().toEqualTypeOf<
    "abcdefghijklmno,still one value" | { abcdefghijklmnop: "qrstuvwxyz" }
  >();
  expectTypeOf<
    Boundaries["literal"]
  >().toEqualTypeOf<"abcdefghijklmnop# [literal]: value\n第二行😀">();
});
