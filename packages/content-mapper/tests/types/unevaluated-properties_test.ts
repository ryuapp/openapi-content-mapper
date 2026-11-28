import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/unevaluated-properties.yaml.snap.ts";

type Schemas = components["schemas"];

test("unevaluatedProperties describes dictionaries and explicit empty or open objects", () => {
  expectTypeOf<Schemas["Dictionary"]>().toEqualTypeOf<Record<string, string>>();
  expectTypeOf<Schemas["Open"]>().toEqualTypeOf<Record<string, unknown>>();
  expectTypeOf<Schemas["Empty"]>().toEqualTypeOf<Record<string, never>>();
  const valid: Schemas["Dictionary"] = { key: "value" };
  // @ts-expect-error dictionary values must satisfy the unevaluated schema
  const invalid: Schemas["Dictionary"] = { key: 1 };
  void [valid, invalid];
});

test("allOf and reference siblings retain evaluated properties when closed", () => {
  const composed: Schemas["Closed"] = { id: 1, name: "Demo" };
  const referenced: Schemas["Reference"] = { id: 1 };
  const nested: Schemas["Nested"] = { value: composed };
  // @ts-expect-error closure must not lose the required allOf fields
  const missing: Schemas["Closed"] = { id: 1 };
  // @ts-expect-error unknown literal properties are not declared by either allOf member
  const extra: Schemas["Closed"] = { id: 1, name: "Demo", unknown: true };
  // @ts-expect-error a reference sibling retains the referenced property's type
  const wrong: Schemas["Reference"] = { id: "1" };
  void [composed, referenced, nested, missing, extra, wrong];
});

test("typed extras do not contradict known properties or already evaluated dictionaries", () => {
  const mixed: Schemas["Mixed"] = { id: 1, note: "hello" };
  expectTypeOf<Schemas["Mixed"]["id"]>().toEqualTypeOf<number>();
  const evaluated: Schemas["AlreadyEvaluated"] = { one: 1, two: 2 };
  // @ts-expect-error the referenced declaration still requires a numeric id
  const wrong: Schemas["Mixed"] = { id: "1" };
  // @ts-expect-error additionalProperties already evaluated and constrained these values
  const invalid: Schemas["AlreadyEvaluated"] = { one: "1" };
  void [mixed, evaluated, wrong, invalid];
});

test("conditional evaluated keys preserve valid branches without pretending to enforce exact closure", () => {
  const byId: Schemas["Conditional"] = { id: 1 };
  const byName: Schemas["Conditional"] = { name: "Demo" };
  // @ts-expect-error both anyOf branches require one of their declared fields
  const missing: Schemas["Conditional"] = {};
  void [byId, byName, missing];
});
