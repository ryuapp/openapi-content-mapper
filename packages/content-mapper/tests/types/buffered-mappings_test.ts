import { expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/buffered-mappings.yaml.snap.ts";

test("small and spilled mappings retain merged schemas and property order", () => {
  type Data = components["schemas"]["Data"];

  expectTypeOf<Data["zero"]>().toEqualTypeOf<"zero">();
  expectTypeOf<Data["eight"]>().toEqualTypeOf<"eight">();
  expectTypeOf<Data["sixteen"]>().toEqualTypeOf<"sixteen">();
  expectTypeOf<Data["one"]>().toEqualTypeOf<number | undefined>();
  expectTypeOf<Data["two"]>().toEqualTypeOf<boolean | undefined>();
});

test("prepared parameters retain inherited values, overrides and request locations", () => {
  type Parameters = paths["/buffered/{id}"]["get"]["parameters"];

  expectTypeOf<Parameters["path"]>().toEqualTypeOf<{ id: number }>();
  expectTypeOf<Parameters["query"]>().toEqualTypeOf<{ limit: number }>();
  expectTypeOf<Parameters["header"]>().toEqualTypeOf<{ token?: string } | undefined>();
  expectTypeOf<Parameters["cookie"]>().toEqualTypeOf<{ session?: string } | undefined>();
});
