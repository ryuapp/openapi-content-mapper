import type {
  components as ChannelComponents,
  paths as ChannelPaths,
} from "../snapshots/types/channel-envelope.yaml.snap.ts";
import { expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/discriminator-inheritance.yaml.snap.ts";
import type { paths as ExternalPaths } from "../snapshots/types/discriminator-external-inheritance.yaml.snap.ts";

type Schemas = components["schemas"];

test("allOf children inherit explicit discriminator mappings", () => {
  expectTypeOf<Schemas["Animal"]["kind"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["Cat"]["kind"]>().toEqualTypeOf<"cat" | "feline">();
  expectTypeOf<{ id: string; kind: "cat"; meows: boolean }>().toMatchTypeOf<Schemas["Cat"]>();
  // @ts-expect-error a child cannot use an unrelated discriminator
  const invalid: Schemas["Cat"] = { id: "cat", kind: "Dog", meows: true };
  void invalid;
});

test("unmapped children infer their discriminator from their schema name", () => {
  expectTypeOf<Schemas["Dog"]["kind"]>().toEqualTypeOf<"Dog">();
  // @ts-expect-error adding the discriminator retains required base fields
  const missing: Schemas["Dog"] = { kind: "Dog", barks: true };
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This assertion supplies a compile-time test value; the test is never executed.
  const dog = {} as Schemas["Dog"];
  // @ts-expect-error inherited readonly properties remain readonly
  dog.id = "changed";
  void missing;
});

test("multi-level children replace the parent discriminator without becoming never", () => {
  expectTypeOf<Schemas["Kitten"]["kind"]>().toEqualTypeOf<"kitten">();
  expectTypeOf<{ id: string; kind: "kitten"; meows: boolean; age: number }>().toMatchTypeOf<
    Schemas["Kitten"]
  >();
  // @ts-expect-error grandchild fields remain required
  const missing: Schemas["Kitten"] = { id: "cat", kind: "kitten", meows: true };
  void missing;
});

test("inline allOf discriminators retain fields and narrow the child", () => {
  expectTypeOf<Schemas["InlineDerived"]>().toMatchTypeOf<{
    tag: "InlineDerived";
    value: number;
    name: string;
  }>();
  expectTypeOf<{ tag: "InlineDerived"; value: number; name: string }>().toMatchTypeOf<
    Schemas["InlineDerived"]
  >();
});

test("allOf parent required lists compose with inherited discriminators", () => {
  expectTypeOf<Schemas["RequiredDerived"]["type"]>().toEqualTypeOf<"RequiredDerived">();
  expectTypeOf<Schemas["RequiredDerived"]["label"]>().toEqualTypeOf<string>();
  expectTypeOf<Schemas["RequiredDerived"]["note"]>().toEqualTypeOf<string | undefined>();
  // @ts-expect-error the outer required list still applies to the base
  const missing: Schemas["RequiredDerived"] = { type: "RequiredDerived" };
  void missing;
});

test("inherited tags narrow path responses and request bodies", () => {
  type Animal = paths["/animals"]["get"]["responses"][200]["content"]["application/json"][number];

  expectTypeOf<Extract<Animal, { kind: "Dog" }>>().toEqualTypeOf<Schemas["Dog"]>();

  type KittenRequest = paths["/kitten"]["post"]["requestBody"]["content"]["application/json"];

  expectTypeOf<KittenRequest>().toMatchTypeOf<Omit<Schemas["Kitten"], "id">>();
  expectTypeOf<Omit<Schemas["Kitten"], "id">>().toMatchTypeOf<KittenRequest>();
  expectTypeOf<"id" extends keyof KittenRequest ? true : false>().toEqualTypeOf<false>();
  expectTypeOf<
    paths["/kitten"]["post"]["responses"][200]["content"]["application/json"]
  >().toEqualTypeOf<Schemas["Kitten"]>();
});

test("inheritance and discriminator mappings cross registered documents", () => {
  type Child = ExternalPaths["/child"]["get"]["responses"][200]["content"]["application/json"];

  type Special = ExternalPaths["/special"]["get"]["responses"][200]["content"]["application/json"];

  expectTypeOf<Child>().toMatchTypeOf<{ readonly id: number; kind: "Child"; count: number }>();
  expectTypeOf<{ id: number; kind: "Child"; count: number }>().toMatchTypeOf<Child>();
  expectTypeOf<Special>().toMatchTypeOf<{
    readonly id: number;
    kind: "external" | "special";
    name: string;
  }>();
  expectTypeOf<{ id: number; kind: "external"; name: string }>().toMatchTypeOf<Special>();
  // @ts-expect-error inherited discriminator fields remain required across files
  const missing: Child = { id: 1, count: 2 };
  void missing;
});

test("delivery wrappers preserve the channel tag and its associated fields", () => {
  type Channel = ChannelComponents["schemas"]["Channel"];
  type Delivery = ChannelComponents["schemas"]["Delivery"];
  type Response = ChannelPaths["/delivery"]["get"]["responses"][200]["content"]["application/json"];
  expectTypeOf<Channel>().toEqualTypeOf<Delivery>();
  expectTypeOf<Response>().toEqualTypeOf<Delivery>();
  expectTypeOf<Delivery["kind"]>().toEqualTypeOf<"mail" | "stream">();
  expectTypeOf<{ kind: "mail"; address: string }>().toExtend<Response>();
  expectTypeOf<{ kind: "stream"; topic: string }>().toExtend<Response>();
  expectTypeOf<{ kind: "mail"; topic: string }>().not.toExtend<Response>();
});
