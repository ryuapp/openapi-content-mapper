import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/discriminator-mapping-cache.yaml.snap.ts";

type Schemas = components["schemas"];

test("mapping aliases retain the resolved schema's declared property", () => {
  expectTypeOf<Schemas["Alpha"]["kind"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["AlphaAlias"]>().toEqualTypeOf<Schemas["Alpha"]>();
  expectTypeOf<Schemas["Beta"]["kind"]>().toEqualTypeOf<string>();
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This assertion supplies a compile-time test value; the test is never executed.
  const alpha = {} as Schemas["Alpha"];
  // @ts-expect-error narrowing preserves the discriminator property metadata
  alpha.kind = "alpha";
});

test("mapping metadata does not add a second property constraint", () => {
  expectTypeOf<Extract<keyof Schemas["Alpha"], "other">>().toEqualTypeOf<never>();
  expectTypeOf<Extract<keyof Schemas["Beta"], "other">>().toEqualTypeOf<never>();
  // @ts-expect-error the inherited required property still applies
  const invalid: Schemas["Alpha"] = { id: "alpha" };
  void invalid;
});

test("default and unmapped branches retain inherited requirements", () => {
  expectTypeOf<Schemas["Fallback"]["kind"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["Unmapped"]["kind"]>().toEqualTypeOf<string>();
});
