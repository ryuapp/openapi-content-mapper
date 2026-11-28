import { describe, expectTypeOf, it } from "vite-plus/test";
import type { paths, components } from "../snapshots/types/discriminator-sharing.yaml.snap.ts";

type Schemas = components["schemas"];

describe("shared discriminator target types", () => {
  it("keeps the exported model's optional string property", () => {
    expectTypeOf<Schemas["Public"]["view"]>().toEqualTypeOf<string | undefined>();
    expectTypeOf<{ id: string }>().toExtend<Schemas["Public"]>();
    expectTypeOf<{ id: string; view: string }>().toExtend<Schemas["Public"]>();
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This assertion supplies a compile-time test value; the test is never executed.
    const model = {} as Schemas["Public"];
    // @ts-expect-error existing readonly properties are retained
    model.id = "b";
  });

  it("preserves the model through standalone and nested response references", () => {
    type Direct = paths["/public"]["get"]["responses"][200]["content"]["application/json"];

    type Archive = paths["/archives"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Direct>().toEqualTypeOf<Schemas["Public"]>();
    expectTypeOf<{ id: string }>().toExtend<Direct>();
    expectTypeOf<Archive["owner"]>().toEqualTypeOf<Direct>();
    expectTypeOf<Archive["contributors"][number]>().toEqualTypeOf<Schemas["Private"]>();
    expectTypeOf<{ id: string; secret: string }>().toExtend<Schemas["Private"]>();
    expectTypeOf<"view" extends keyof Schemas["Private"] ? true : false>().toEqualTypeOf<false>();
  });

  it("preserves required allOf fields when adding a discriminator", () => {
    type Account = paths["/accounts"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Account["view"]>().toEqualTypeOf<"public" | "guest" | "private">();
    expectTypeOf<{ id: string; view: "public" }>().toExtend<Account>();
    expectTypeOf<{ id: string; view: "guest" }>().toExtend<Account>();
    expectTypeOf<{ id: string; secret: string; view: "private" }>().toExtend<Account>();
    expectTypeOf<{ id: string }>().not.toExtend<Account>();
    expectTypeOf<{ id: string; view: "private" }>().not.toExtend<Account>();
    expectTypeOf<{ id: string; view: "other" }>().not.toExtend<Account>();
  });

  it("preserves arrays without adding object discriminator properties", () => {
    type Content = paths["/content"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Extract<Content, readonly unknown[]>>().toEqualTypeOf<string[]>();
    const directory: Content = ["one", "two"];
    const file: Content = { name: "file", kind: "file" };
    // @ts-expect-error array elements retain their original type
    const invalid: Content = [1];
    // @ts-expect-error the object branch still needs its discriminator
    const untagged: Content = { name: "file" };
    void [directory, file, invalid, untagged];
  });

  it("retains null in a referenced nullable object", () => {
    type Optional = paths["/optional"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Optional>().toMatchTypeOf<{ value: number; kind: "nullable" } | null>();
    expectTypeOf<{ value: number; kind: "nullable" } | null>().toMatchTypeOf<Optional>();
    expectTypeOf<NonNullable<Schemas["NullableRecord"]>>().toEqualTypeOf<{ value: number }>();
    // @ts-expect-error non-null objects still need their discriminator
    const untagged: Optional = { value: 1 };
    void untagged;
  });

  it("retains primitive enum branches and their original values", () => {
    type Value = paths["/scalar"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Extract<Value, string>>().toEqualTypeOf<"first" | "second">();
    const text: Value = "first";
    const object: Value = { kind: "file", name: "file" };
    // @ts-expect-error primitive branches keep their enum restrictions
    const invalid: Value = "third";
    void [text, object, invalid];
  });
});
