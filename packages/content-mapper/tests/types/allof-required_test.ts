import { expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/allof-required.yaml.snap.ts";

type Schemas = components["schemas"];

test("required object keys can be declared without a property schema", () => {
  expectTypeOf<Schemas["RequiredName"]>().toEqualTypeOf<{ name: unknown }>();
  expectTypeOf<Schemas["OpenRequired"]>().toEqualTypeOf<{
    transactionIds?: string[];
    streamIds: unknown;
  }>();
  expectTypeOf<Schemas["DictionaryRequired"]["count"]>().toEqualTypeOf<number>();
  expectTypeOf<{ other: number }>().not.toExtend<Schemas["DictionaryRequired"]>();
  expectTypeOf<{ count: number; other: number }>().toExtend<Schemas["DictionaryRequired"]>();
  expectTypeOf<Schemas["ClosedRequired"]["id"]>().toBeNever();
});

test("allOf required-only siblings constrain referenced, inline and parent properties", () => {
  expectTypeOf<Schemas["Referenced"]["name"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["Inline"]["name"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["RequiredFromOpenBranch"]["name"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["OwnProperties"]["name"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["Referenced"]["other"]>().toEqualTypeOf<boolean | undefined>();
  expectTypeOf<{}>().not.toExtend<Schemas["Referenced"]>();
  expectTypeOf<{ name: string }>().toExtend<Schemas["Referenced"]>();
});

test("required constraints cross nested allOf and aliases but remain local to union branches", () => {
  expectTypeOf<Schemas["Nested"]["name"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["Nested"]["count"]>().toEqualTypeOf<number>();
  expectTypeOf<Schemas["BranchLocal"]["name"]>().toEqualTypeOf<string | undefined>();
  expectTypeOf<Schemas["BranchLocal"]["count"]>().toEqualTypeOf<number | undefined>();
  expectTypeOf<Extract<Schemas["Choice"], { kind: "a" }>["name"]>().toEqualTypeOf<string>();
  expectTypeOf<Extract<Schemas["Choice"], { kind: "b" }>["name"]>().toEqualTypeOf<number>();
});

test("allOf required keys exclude undefined after another branch supplies their types", () => {
  type Page = Schemas["Page"];

  expectTypeOf<Page["items"]>().toEqualTypeOf<string[]>();
  expectTypeOf<Page["next"]>().toEqualTypeOf<string | null>();
  expectTypeOf<Page["total"]>().toEqualTypeOf<number | undefined>();
  expectTypeOf<{ items: string[]; next: null }>().toExtend<Page>();
  expectTypeOf<{ items: undefined; next: null }>().not.toExtend<Page>();
});

test("recording a reading requires its value independently of the temperature unit mapping", () => {
  type Recorded = Schemas["RecordedReading"];
  type Temperature = Schemas["TemperatureReading"];

  expectTypeOf<{ unit: "kelvin" }>().toExtend<Schemas["Reading"]>();
  expectTypeOf<{ unit: "kelvin" }>().toExtend<Schemas["DraftReading"]>();
  expectTypeOf<{ unit: "kelvin"; value: 0 }>().toExtend<Recorded>();
  expectTypeOf<{ unit: "celsius" }>().not.toExtend<Recorded>();
  expectTypeOf<{ unit: "celsius"; value: undefined }>().not.toExtend<Recorded>();
  expectTypeOf<{ unit: "celsius" }>().toExtend<Temperature>();
  expectTypeOf<Temperature["unit"]>().toEqualTypeOf<"celsius">();
});

test("required composition preserves null and recursive property types", () => {
  expectTypeOf<null>().toExtend<Schemas["Nullable"]>();
  expectTypeOf<NonNullable<Schemas["Nullable"]>["name"]>().toEqualTypeOf<string>();
  expectTypeOf<NonNullable<Schemas["Recursive"]["next"]>>().toEqualTypeOf<Schemas["Recursive"]>();
  expectTypeOf<Schemas["Recursive"]["name"]>().toEqualTypeOf<string>();
});

test("required-only branches do not restore fields excluded by input or output direction", () => {
  type Input = paths["/records"]["post"]["requestBody"]["content"]["application/json"];

  type Output = paths["/records"]["post"]["responses"][200]["content"]["application/json"];

  expectTypeOf<{ name: string; secret: string }>().toExtend<Input>();
  expectTypeOf<{ name: string; id: string }>().toExtend<Output>();
  expectTypeOf<Input["secret"]>().toEqualTypeOf<string>();
  expectTypeOf<Output["id"]>().toEqualTypeOf<string>();
});
