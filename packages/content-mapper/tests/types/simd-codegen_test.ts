import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/simd-codegen.yaml.snap.ts";

type Escaped = components["schemas"]["Escaped"];

test("generated keys and literals preserve quotes and backslashes", () => {
  expectTypeOf<
    Escaped['abcdefghijklmno"quoted"\\key']
  >().toEqualTypeOf<'abcdefghijklmno"quoted"\\tail'>();
});

test("control escapes remain exact alongside generated multiline comments", () => {
  expectTypeOf<
    Escaped["controls"]
  >().toEqualTypeOf<"abcdefghijklmno\0\x07\b\t\n\v\f\r\x1B\x1Fend">();
});
