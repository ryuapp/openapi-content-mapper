import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/component-recursion.yaml.snap.ts";

type Schemas = components["schemas"];

type Root = string | Branch[];

interface Branch {
  children?: Root[];
  self?: Branch;
}

test("mutually recursive components retain their structural types", () => {
  expectTypeOf<Schemas["Root"]>().toExtend<Root>();
  expectTypeOf<Root>().toExtend<Schemas["Root"]>();
  expectTypeOf<Schemas["Branch"]>().toExtend<Branch>();
  expectTypeOf<Branch>().toExtend<Schemas["Branch"]>();
  const nested: Schemas["Root"] = [{ children: ["leaf", [{ self: {} }]] }];
  // @ts-expect-error recursive leaves must retain their schema type
  const invalid: Schemas["Root"] = [{ children: [123] }];
  void [nested, invalid];
});

test("ancestor changes and derived array schemas retain their references", () => {
  expectTypeOf<Schemas["Before"]>().toEqualTypeOf<Schemas["Root"][]>();
  expectTypeOf<Schemas["After"]>().toEqualTypeOf<Schemas["Root"][]>();
  expectTypeOf<Schemas["Derived"]>().toEqualTypeOf<Schemas["Root"][] | null>();
  expectTypeOf<Schemas["Dictionary"][string]>().toEqualTypeOf<
    Schemas["Root"] | Schemas["Branch"]
  >();
});
