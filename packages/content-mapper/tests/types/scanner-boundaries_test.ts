import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/scanner-boundaries.yaml.snap.ts";

type Schemas = components["schemas"];

test("quoted punctuation and plain apostrophes preserve literal types", () => {
  expectTypeOf<Schemas["Block"]>().toEqualTypeOf<{
    "a,b:#": "it's [literal] # text: ok";
    plain: "don't hide 'quotes'";
  }>();
});

test("flow collections retain escaped and multiline quoted values", () => {
  expectTypeOf<Schemas["Flow"]>().toEqualTypeOf<{
    quoted: 'a "quote" # [x] {y}: z';
    folded: "first second: # [] {}";
  }>();
});

test("block scalars keep punctuation and comments as literal content", () => {
  expectTypeOf<Schemas["Folded"]>().toEqualTypeOf<"[literal] # text: one {literal} # text: two">();
  expectTypeOf<Schemas["Compact"]>().toEqualTypeOf<{ query: string[] }>();
});
