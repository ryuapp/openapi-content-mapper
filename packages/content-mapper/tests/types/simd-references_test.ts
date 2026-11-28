import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/simd-references.yaml.snap.ts";

type Schemas = components["schemas"];

test("percent-encoded separators and JSON Pointer escapes preserve targets", () => {
  expectTypeOf<Schemas["Encoded"]>().toEqualTypeOf<"slash-and-tilde">();
  expectTypeOf<Schemas["Unicode"]>().toEqualTypeOf<"unicode">();
});

test("empty and trailing JSON Pointer tokens retain their meaning", () => {
  expectTypeOf<Schemas["Empty"]>().toEqualTypeOf<"empty-token">();
});
