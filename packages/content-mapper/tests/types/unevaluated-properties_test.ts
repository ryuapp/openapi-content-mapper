import { assertType, expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/unevaluated-properties.yaml.snap.ts";

type Schemas = components["schemas"];

test("unevaluatedProperties describes dictionaries and explicit empty or open objects", () => {
  expectTypeOf<Schemas["Dictionary"]>().toEqualTypeOf<Record<string, string>>();
  expectTypeOf<Schemas["Open"]>().toEqualTypeOf<Record<string, unknown>>();
  expectTypeOf<Schemas["Empty"]>().toEqualTypeOf<Record<string, never>>();
  assertType<Schemas["Dictionary"]>({ key: "value" });
  // @ts-expect-error dictionary values must satisfy the unevaluated schema
  assertType<Schemas["Dictionary"]>({ key: 1 });
});

test("allOf and reference siblings retain evaluated properties when closed", () => {
  const composed: Schemas["Closed"] = { id: 1, name: "Demo" };
  assertType<Schemas["Reference"]>({ id: 1 });
  assertType<Schemas["Nested"]>({ value: composed });
  // @ts-expect-error closure must not lose the required allOf fields
  assertType<Schemas["Closed"]>({ id: 1 });
  // @ts-expect-error unknown literal properties are not declared by either allOf member
  assertType<Schemas["Closed"]>({ id: 1, name: "Demo", unknown: true });
  // @ts-expect-error a reference sibling retains the referenced property's type
  assertType<Schemas["Reference"]>({ id: "1" });
});

test("typed extras do not contradict known properties or already evaluated dictionaries", () => {
  assertType<Schemas["Mixed"]>({ id: 1, note: "hello" });
  expectTypeOf<Schemas["Mixed"]["id"]>().toEqualTypeOf<number>();
  assertType<Schemas["AlreadyEvaluated"]>({ one: 1, two: 2 });
  // @ts-expect-error the referenced declaration still requires a numeric id
  assertType<Schemas["Mixed"]>({ id: "1" });
  // @ts-expect-error additionalProperties already evaluated and constrained these values
  assertType<Schemas["AlreadyEvaluated"]>({ one: "1" });
});

test("conditional evaluated keys preserve valid branches without pretending to enforce exact closure", () => {
  assertType<Schemas["Conditional"]>({ id: 1 });
  assertType<Schemas["Conditional"]>({ name: "Demo" });
  // @ts-expect-error both anyOf branches require one of their declared fields
  assertType<Schemas["Conditional"]>({});
});
