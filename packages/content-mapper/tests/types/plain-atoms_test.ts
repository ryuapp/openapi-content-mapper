import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/plain-atoms.yaml.snap.ts";

type Schemas = components["schemas"];

test("plain atom spellings retain boolean, null and string literal types", () => {
  expectTypeOf<Schemas["Atoms"]>().toEqualTypeOf<boolean | null>();
  expectTypeOf<Schemas["Words"]>().toEqualTypeOf<
    "nULL" | "tRUE" | "fALSE" | "nulls" | "truex" | "falsehood" | "NaN" | "Infinity" | "yes" | "off"
  >();
  expectTypeOf<Schemas["ForcedStrings"]>().toEqualTypeOf<"null" | "true" | "false">();
});

test("identifier keys, anchors and explicit string tags retain their types", () => {
  expectTypeOf<Schemas["Identifiers"]>().toEqualTypeOf<{
    none: "none";
    time: "none";
    field: "true";
    nULL: null;
    tRUE: true;
    fALSE: false;
  }>();
});
