import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/schema-combinations.yaml.snap.ts";

type Schemas = components["schemas"];

interface Expected {
  CombinedNull: never;
  CombinedNullAndAny: never;
  CombinedFalse: never;
  CombinedFalseAndAny: never;
  CombinedTrue: string;
  EmptyArrayConst: never[];
  EmptyArrayEnum: never[] | [1];
  EmptyEnum: never;
  EmptyNullableEnum: never;
  EmptyOpenEnum: never;
  OpenDictionary: Record<string, unknown>;
  ClosedDictionary: { id: string };
  MixedDictionary: Record<string, string | number>;
  OpenObject: { id: string } & Record<string, unknown>;
}

test("schema combinations retain explicit unions, literals and dictionaries", () => {
  expectTypeOf<keyof Schemas>().toEqualTypeOf<keyof Expected>();
  expectTypeOf<Schemas>().toMatchTypeOf<Expected>();
  expectTypeOf<Expected>().toMatchTypeOf<Schemas>();
  expectTypeOf<Schemas["EmptyEnum"]>().toBeNever();
  expectTypeOf<Schemas["EmptyOpenEnum"]>().toBeNever();
  expectTypeOf<Schemas["CombinedTrue"]>().toEqualTypeOf<string>();
});

test("schema combinations reject values outside their declared constraints", () => {
  // @ts-expect-error empty enums have no permitted values
  const empty: Schemas["EmptyEnum"] = "value";
  // @ts-expect-error empty array constants cannot contain items
  const array: Schemas["EmptyArrayConst"] = [1];
  // @ts-expect-error closed dictionaries retain their required property
  const closed: Schemas["ClosedDictionary"] = {};
  // @ts-expect-error mixed dictionaries permit only strings and numbers
  const mixed: Schemas["MixedDictionary"] = { invalid: true };
  void [empty, array, closed, mixed];
});
