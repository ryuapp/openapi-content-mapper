import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/schema-dispatch.yaml.snap.ts";

type Schemas = components["schemas"];

test("literal constraints retain precedence over malformed composition keywords", () => {
  expectTypeOf<Schemas["Literal"]>().toEqualTypeOf<"fixed">();
  expectTypeOf<Schemas["Enum"]>().toEqualTypeOf<"alpha" | "beta">();
});

test("annotation values and property names do not become schema keywords", () => {
  expectTypeOf<Schemas["Reference"]>().toEqualTypeOf<Schemas["Base"]>();
  expectTypeOf<Schemas["PropertyNames"]>().toEqualTypeOf<{
    allOf: string;
    anyOf: number;
    oneOf: boolean;
  }>();
  expectTypeOf<Schemas["Large"]>().toEqualTypeOf<string>();
});

test("reference siblings retain their intersections", () => {
  expectTypeOf<Schemas["Sibling"]>().toEqualTypeOf<Schemas["Base"] & { extra?: number }>();
});
