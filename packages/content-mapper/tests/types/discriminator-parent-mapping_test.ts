import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type {
  components,
  paths,
} from "../snapshots/types/discriminator-parent-mapping.yaml.snap.ts";

type Schemas = components["schemas"];

test("explicit parent mappings survive inline and root child discriminators", () => {
  expectTypeOf<Schemas["Child"]["kind"]>().toEqualTypeOf<"#sample.Child" | "child/alias~#%">();
  expectTypeOf<Schemas["ChildAlias"]>().toEqualTypeOf<Schemas["Child"]>();
  expectTypeOf<Schemas["OwnDiscriminator"]["kind"]>().toEqualTypeOf<"#sample.Own">();
  // @ts-expect-error an inferred schema name must not replace an explicit mapping
  const wrong: Schemas["Child"] = { id: "child", kind: "Child", value: 1 };
  void wrong;
});

test("mapped grandchildren and recursive children preserve their distinct literal tags", () => {
  expectTypeOf<Schemas["Leaf"]["kind"]>().toEqualTypeOf<"#sample.Leaf">();
  expectTypeOf<NonNullable<Schemas["Child"]["next"]>>().toEqualTypeOf<Schemas["Child"]>();
  const leaf: Schemas["Leaf"] = {
    id: "leaf",
    kind: "#sample.Leaf",
    value: 1,
    detail: "mapped",
  };
  void leaf;
});

test("mappings apply without oneOf or inheritance and allow mutual reference targets", () => {
  expectTypeOf<Schemas["Standalone"]["kind"]>().toEqualTypeOf<"#sample.Standalone">();
  expectTypeOf<Schemas["Left"]["kind"]>().toEqualTypeOf<"#sample.Left">();
  expectTypeOf<Schemas["Right"]["kind"]>().toEqualTypeOf<"#sample.Right">();
  expectTypeOf<NonNullable<Schemas["Left"]["next"]>>().toEqualTypeOf<Schemas["Right"]>();
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This assertion supplies a compile-time test value; the test is never executed.
  const standalone = {} as Schemas["Standalone"];
  // @ts-expect-error explicit mapping preserves read-only property metadata
  standalone.kind = "#sample.Standalone";
});

test("mapped tags survive request projection and typed client responses", () => {
  type Input = paths["/children"]["post"]["requestBody"]["content"]["application/json"];

  type Output = paths["/children"]["post"]["responses"][200]["content"]["application/json"];

  expectTypeOf<Input["kind"]>().toEqualTypeOf<"#sample.Child" | "child/alias~#%">();
  expectTypeOf<Output>().toEqualTypeOf<Schemas["Child"]>();
  const body: Input = {
    kind: "#sample.Child",
    value: 1,
    next: { kind: "child/alias~#%", value: 2 },
  };
  const api = createClient<paths>();
  const response = api("/children", { method: "POST", body });
  expectTypeOf<Awaited<ReturnType<Awaited<typeof response>["json"]>>["kind"]>().toEqualTypeOf<
    Input["kind"]
  >();
  // @ts-expect-error request projection retains the explicit discriminator values
  void api("/children", { method: "POST", body: { kind: "Child", value: 1 } });
});
