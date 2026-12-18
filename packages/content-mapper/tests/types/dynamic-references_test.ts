import { assertType, expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/dynamic-references.yaml.snap.ts";

type Schemas = components["schemas"];

test("dynamic references fall back to their initially resolved resource", () => {
  const tree: Schemas["Tree"] = {
    data: "root",
    children: [{ data: "child", children: [{ data: "leaf" }] }],
  };
  assertType<Schemas["Fallback"]>(tree);
  expectTypeOf<Schemas["StaticFallback"]>().toEqualTypeOf<Schemas["Plain"]>();
  expectTypeOf<Schemas["StaticAnchorFallback"]>().toEqualTypeOf<string>();
  // @ts-expect-error the recursive base still requires data
  assertType<Schemas["Tree"]>({ data: "root", children: [{}] });
});

test("the outermost dynamic resource overrides recursive children", () => {
  assertType<Schemas["Colored"]>({
    data: "root",
    color: "red",
    children: [{ data: "child", color: "blue" }],
  });
  assertType<Schemas["Tagged"]>({
    data: "root",
    tag: 1,
    children: [{ data: "child", tag: 2 }],
  });
  assertType<Schemas["Colored"]>({
    data: "root",
    color: "red",
    // @ts-expect-error extending the recursive resource applies to children too
    children: [{ data: "child" }],
  });
  assertType<Schemas["Tagged"]>({
    data: "root",
    tag: 1,
    // @ts-expect-error independent dynamic scopes cannot reuse the colored child type
    children: [{ data: "child", color: "red" }],
  });
  assertType<Schemas["Colored"]>({
    data: "root",
    color: "red",
    // @ts-expect-error recursive closure still excludes unknown literal properties
    children: [{ data: "child", color: "blue", extra: true }],
  });
});

test("static and dynamic reference siblings both constrain the value", () => {
  assertType<Schemas["Both"]>({ name: "Demo", data: "root" });
  // @ts-expect-error neither reference may be discarded
  assertType<Schemas["Both"]>({ name: "Demo" });
});
