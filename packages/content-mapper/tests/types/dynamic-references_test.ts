import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/dynamic-references.yaml.snap.ts";

type Schemas = components["schemas"];

test("dynamic references fall back to their initially resolved resource", () => {
  const tree: Schemas["Tree"] = {
    data: "root",
    children: [{ data: "child", children: [{ data: "leaf" }] }],
  };
  const fallback: Schemas["Fallback"] = tree;
  expectTypeOf<Schemas["StaticFallback"]>().toEqualTypeOf<Schemas["Plain"]>();
  expectTypeOf<Schemas["StaticAnchorFallback"]>().toEqualTypeOf<string>();
  // @ts-expect-error the recursive base still requires data
  const invalid: Schemas["Tree"] = { data: "root", children: [{}] };
  void [tree, fallback, invalid];
});

test("the outermost dynamic resource overrides recursive children", () => {
  const colored: Schemas["Colored"] = {
    data: "root",
    color: "red",
    children: [{ data: "child", color: "blue" }],
  };
  const tagged: Schemas["Tagged"] = { data: "root", tag: 1, children: [{ data: "child", tag: 2 }] };
  const uncolored: Schemas["Colored"] = {
    data: "root",
    color: "red",
    // @ts-expect-error extending the recursive resource applies to children too
    children: [{ data: "child" }],
  };
  const untagged: Schemas["Tagged"] = {
    data: "root",
    tag: 1,
    // @ts-expect-error independent dynamic scopes cannot reuse the colored child type
    children: [{ data: "child", color: "red" }],
  };
  const extra: Schemas["Colored"] = {
    data: "root",
    color: "red",
    // @ts-expect-error recursive closure still excludes unknown literal properties
    children: [{ data: "child", color: "blue", extra: true }],
  };
  void [colored, tagged, uncolored, untagged, extra];
});

test("static and dynamic reference siblings both constrain the value", () => {
  const both: Schemas["Both"] = { name: "Demo", data: "root" };
  // @ts-expect-error neither reference may be discarded
  const missing: Schemas["Both"] = { name: "Demo" };
  void [both, missing];
});
