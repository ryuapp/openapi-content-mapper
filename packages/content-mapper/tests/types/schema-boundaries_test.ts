import { assertType, expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/schema-boundaries.yaml.snap.ts";

type Schemas = components["schemas"];

test("open object allOf members preserve properties from other members", () => {
  assertType<Schemas["InlineOpen"]>({ id: "a" });
  assertType<Schemas["ReferencedOpen"]>({ id: "a" });
  assertType<Schemas["AliasedOpen"]>({ id: "a" });
  assertType<Schemas["External"]>({ kind: "external" });
  assertType<Schemas["MetadataIntersection"]>({ id: "a" });
  expectTypeOf<Schemas["External"]["kind"]>().toEqualTypeOf<"external">();
  expectTypeOf<Schemas["Open"]>().toEqualTypeOf<Record<string, unknown>>();
  expectTypeOf<Schemas["NestedEmpty"]["empty"]>().toEqualTypeOf<Record<string, unknown>>();
  // @ts-expect-error the required property from the base remains required
  assertType<Schemas["InlineOpen"]>({});
  // @ts-expect-error the discriminator still narrows to its explicit mapping
  assertType<Schemas["External"]>({ kind: "redirect" });
});

test("closed and false allOf members retain their restrictions", () => {
  // @ts-expect-error additionalProperties false explicitly closes the empty object
  assertType<Schemas["ClosedIntersection"]>({ id: "a" });
  // @ts-expect-error explicit closure also applies to a composition's own schema
  assertType<Schemas["ClosedParent"]>({ id: "a" });
  // @ts-expect-error reference siblings keep their explicit constraints
  assertType<Schemas["ClosedSibling"]>({ id: "a" });
  // @ts-expect-error constraints on an intermediate alias cannot be discarded
  assertType<Schemas["AliasedClosure"]>({ id: "a" });
  expectTypeOf<Schemas["FalseIntersection"]>().toBeNever();
  expectTypeOf<Schemas["Closed"]>().toEqualTypeOf<Record<string, never>>();
  expectTypeOf<Extract<Schemas["ClosedNullableSibling"], null>>().toBeNull();
  expectTypeOf<
    { id: string } extends Schemas["ClosedNullableSibling"] ? true : false
  >().toEqualTypeOf<false>();
});

test("nullable allOf constraints retain null and reject non-object values", () => {
  assertType<Schemas["NullableIntersection"]>({ id: "a" });
  assertType<Schemas["NullableIntersection"]>(null);
  assertType<Schemas["NullableTypes"]>({ id: "a" });
  assertType<Schemas["NullableTypes"]>(null);
  // @ts-expect-error type object does not accept primitive strings
  assertType<Schemas["NullableIntersection"]>("a");
  // @ts-expect-error object constraints do not become array constraints
  assertType<Schemas["NullableIntersection"]>([]);
});

test("nested definitions resolve without becoming required payload properties", () => {
  assertType<Schemas["Input"]>({ name: "Demo", node: { next: { next: {} } } });
  assertType<Schemas["WithMetadata"]>({ id: "a" });
  assertType<Schemas["WithRequiredMetadata"]>({ id: "a" });
  expectTypeOf<keyof Schemas["Input"]>().toEqualTypeOf<"name" | "node">();
  expectTypeOf<Schemas["UnconstrainedMetadata"]>().toBeUnknown();
  // @ts-expect-error reference targets in nested definitions retain their type
  assertType<Schemas["Input"]>({ name: 1 });
  // @ts-expect-error metadata beside a reference does not remove required properties
  assertType<Schemas["WithRequiredMetadata"]>({});
});

test("a real property named $defs is independent of schema metadata", () => {
  assertType<Schemas["DataProperty"]>({ $defs: "payload" });
  expectTypeOf<Schemas["DataProperty"]["$defs"]>().toEqualTypeOf<string>();
  // @ts-expect-error the real data property is still required
  assertType<Schemas["DataProperty"]>({});
});

test("client request and response types use payload shapes without definitions", async () => {
  const api = createClient<paths>();
  const response = await api.request("/input", { method: "POST", body: { name: "Demo" } });
  expectTypeOf(await response.json()).toEqualTypeOf<Schemas["Input"]>();
  expectTypeOf<Awaited<ReturnType<typeof response.json>>["name"]>().toEqualTypeOf<string>();
  // @ts-expect-error schema metadata is not a substitute for required body data
  void api.request("/input", { method: "POST", body: { $defs: { Name: "Demo" } } });
});
