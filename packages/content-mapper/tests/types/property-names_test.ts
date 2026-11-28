import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/property-names.yaml.snap.ts";

type Schemas = components["schemas"];

test("an enum of property names limits optional dictionary keys", () => {
  expectTypeOf<Schemas["Settings"]>().toEqualTypeOf<Partial<Record<"USD" | "EUR", boolean>>>();
  expectTypeOf<Schemas["Mixed"]>().toEqualTypeOf<{ USD?: unknown }>();
  expectTypeOf<Schemas["NoStringNames"]>().toEqualTypeOf<Record<string, never>>();
  expectTypeOf<{}>().toExtend<Schemas["Settings"]>();
  expectTypeOf<{ USD: true }>().toExtend<Schemas["Settings"]>();
  expectTypeOf<{ ZZZ: true }>().not.toExtend<Schemas["Settings"]>();
  expectTypeOf<string>().toExtend<Schemas["ImplicitObject"]>();
  expectTypeOf<{ ZZZ: true }>().not.toExtend<Schemas["ImplicitObject"]>();

  const mixed = {
    USD: true,
    // @ts-expect-error A valid property does not permit keys outside the enum.
    ZZZ: true,
  } satisfies Schemas["Settings"];
  void mixed;
});

test("propertyNames preserves declared fields, requirements and recursive values", () => {
  expectTypeOf<Schemas["Declared"]["USD"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["Declared"]["EUR"]>().toEqualTypeOf<number | undefined>();
  expectTypeOf<{ USD: string; ZZZ: boolean }>().not.toExtend<Schemas["Declared"]>();
  expectTypeOf<{}>().not.toExtend<Schemas["Declared"]>();
  expectTypeOf<Schemas["Impossible"]>().toBeNever();
  expectTypeOf<keyof Schemas["Recursive"]>().toEqualTypeOf<"USD" | "EUR">();
  expectTypeOf<{ USD: { EUR: {} } }>().toExtend<Schemas["Recursive"]>();
});
