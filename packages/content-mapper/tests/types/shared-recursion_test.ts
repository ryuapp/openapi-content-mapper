import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/shared-recursion.yaml.snap.ts";

type Schemas = components["schemas"];

type Root = string | Root[];

test("shared references retain recursive types across active schema contexts", () => {
  expectTypeOf<[Schemas["Root"]] extends [Root] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<[Root] extends [Schemas["Root"]] ? true : false>().toEqualTypeOf<true>();
  expectTypeOf<Schemas["Before"]>().toEqualTypeOf<Schemas["Root"][]>();
  expectTypeOf<Schemas["After"]>().toEqualTypeOf<Schemas["Root"][]>();
  expectTypeOf<Schemas["Derived"]>().toEqualTypeOf<Schemas["Root"][] | null>();
  expectTypeOf<Schemas["Dictionary"][string]>().toEqualTypeOf<Schemas["Root"]>();
  const nested: Schemas["Root"] = ["leaf", [["nested"]]];
  // @ts-expect-error numeric leaves must not enter a shared recursive branch
  const invalid: Schemas["After"] = [1];
  void [nested, invalid];
});
