import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/schema-boundaries.yaml.snap.ts";

type Schemas = components["schemas"];

test("open object allOf members preserve properties from other members", () => {
  const inline: Schemas["InlineOpen"] = { id: "a" };
  const referenced: Schemas["ReferencedOpen"] = { id: "a" };
  const alias: Schemas["AliasedOpen"] = { id: "a" };
  const external: Schemas["External"] = { kind: "external" };
  const metadata: Schemas["MetadataIntersection"] = { id: "a" };
  expectTypeOf<Schemas["External"]["kind"]>().toEqualTypeOf<"external">();
  expectTypeOf<Schemas["Open"]>().toEqualTypeOf<Record<string, unknown>>();
  expectTypeOf<Schemas["NestedEmpty"]["empty"]>().toEqualTypeOf<Record<string, unknown>>();
  // @ts-expect-error the required property from the base remains required
  const missing: Schemas["InlineOpen"] = {};
  // @ts-expect-error the discriminator still narrows to its explicit mapping
  const wrong: Schemas["External"] = { kind: "redirect" };
  void [inline, referenced, alias, external, metadata, missing, wrong];
});

test("closed and false allOf members retain their restrictions", () => {
  // @ts-expect-error additionalProperties false explicitly closes the empty object
  const closed: Schemas["ClosedIntersection"] = { id: "a" };
  // @ts-expect-error explicit closure also applies to a composition's own schema
  const parent: Schemas["ClosedParent"] = { id: "a" };
  // @ts-expect-error reference siblings keep their explicit constraints
  const sibling: Schemas["ClosedSibling"] = { id: "a" };
  // @ts-expect-error constraints on an intermediate alias cannot be discarded
  const alias: Schemas["AliasedClosure"] = { id: "a" };
  expectTypeOf<Schemas["FalseIntersection"]>().toBeNever();
  expectTypeOf<Schemas["Closed"]>().toEqualTypeOf<Record<string, never>>();
  expectTypeOf<Extract<Schemas["ClosedNullableSibling"], null>>().toBeNull();
  expectTypeOf<
    { id: string } extends Schemas["ClosedNullableSibling"] ? true : false
  >().toEqualTypeOf<false>();
  void [closed, parent, sibling, alias];
});

test("nullable allOf constraints retain null and reject non-object values", () => {
  const object: Schemas["NullableIntersection"] = { id: "a" };
  const nullable: Schemas["NullableIntersection"] = null;
  const types: Schemas["NullableTypes"] = { id: "a" };
  const typesNull: Schemas["NullableTypes"] = null;
  // @ts-expect-error type object does not accept primitive strings
  const primitive: Schemas["NullableIntersection"] = "a";
  // @ts-expect-error object constraints do not become array constraints
  const array: Schemas["NullableIntersection"] = [];
  void [object, nullable, types, typesNull, primitive, array];
});

test("nested definitions resolve without becoming required payload properties", () => {
  const input: Schemas["Input"] = { name: "Demo", node: { next: { next: {} } } };
  const reference: Schemas["WithMetadata"] = { id: "a" };
  const required: Schemas["WithRequiredMetadata"] = { id: "a" };
  expectTypeOf<keyof Schemas["Input"]>().toEqualTypeOf<"name" | "node">();
  expectTypeOf<Schemas["UnconstrainedMetadata"]>().toBeUnknown();
  // @ts-expect-error reference targets in nested definitions retain their type
  const invalid: Schemas["Input"] = { name: 1 };
  // @ts-expect-error metadata beside a reference does not remove required properties
  const missing: Schemas["WithRequiredMetadata"] = {};
  void [input, reference, required, invalid, missing];
});

test("a real property named $defs is independent of schema metadata", () => {
  const value: Schemas["DataProperty"] = { $defs: "payload" };
  expectTypeOf<Schemas["DataProperty"]["$defs"]>().toEqualTypeOf<string>();
  // @ts-expect-error the real data property is still required
  const missing: Schemas["DataProperty"] = {};
  void [value, missing];
});

test("client request and response types use payload shapes without definitions", async () => {
  const api = createClient<paths>();
  const response = await api("/input", { method: "POST", body: { name: "Demo" } });
  expectTypeOf(await response.json()).toEqualTypeOf<Schemas["Input"]>();
  expectTypeOf<Awaited<ReturnType<typeof response.json>>["name"]>().toEqualTypeOf<string>();
  // @ts-expect-error schema metadata is not a substitute for required body data
  void api("/input", { method: "POST", body: { $defs: { Name: "Demo" } } });
});
