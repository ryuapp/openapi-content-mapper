import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components as referenceComponents } from "../snapshots/types/protocol/components.snap.ts";
import type { components as compositionComponents } from "../snapshots/types/protocol/composition.snap.ts";
import type { components, paths } from "../snapshots/types/protocol/parameters.snap.ts";
import type { paths as uploadPaths } from "../snapshots/types/protocol/upload.snap.ts";
import type {
  components as webhookComponents,
  webhooks,
} from "../snapshots/types/protocol/webhooks.snap.ts";

test("parameters and request bodies preserve client types", async () => {
  type Operation = paths["/pets/{id}"]["post"];

  expectTypeOf<Operation["parameters"]["header"]>().toEqualTypeOf<undefined>();
  expectTypeOf<Operation["responses"][201]["headers"][string]>().toBeUnknown();
  expectTypeOf<components["schemas"]>().toBeNever();
  expectTypeOf<components["responses"]>().toBeNever();

  const client = createClient<paths>();
  const response = await client.request("/pets/{id}", {
    method: "POST",
    params: { path: { id: "cat" } },
    body: "hello",
  });
  expectTypeOf(await response.json()).toEqualTypeOf<string>();
  // @ts-expect-error the operation only defines POST
  void client.request("/pets/{id}", { method: "GET", params: { path: { id: "cat" } } });

  // @ts-expect-error path and body are required
  void client.request("/pets/{id}", { method: "POST" });
  void client.request("/pets/{id}", {
    method: "POST",
    // @ts-expect-error path id must be a string
    params: { path: { id: 123 } },
    body: "hello",
  });
});

test("referenced components preserve request and response types", () => {
  expectTypeOf<referenceComponents["parameters"]["PetId"]>().toEqualTypeOf<number>();
  expectTypeOf<referenceComponents["headers"]["Rate"]>().toEqualTypeOf<number>();
  expectTypeOf<
    referenceComponents["requestBodies"]["NewPet"]["content"]["application/json"]
  >().toEqualTypeOf<string>();
  expectTypeOf<
    referenceComponents["responses"]["Pet"]["content"]["application/json"]
  >().toEqualTypeOf<string>();
  expectTypeOf<
    referenceComponents["pathItems"]["Pets"]["get"]["responses"][204]["content"]
  >().toEqualTypeOf<undefined>();
});

test("webhooks and nested definitions preserve their types", () => {
  type Node = webhooks["pet.created"]["post"]["requestBody"]["content"]["application/json"];
  expectTypeOf<Node>().toEqualTypeOf<{ next?: Node }>();
  expectTypeOf<webhookComponents["schemas"]["Box"]>().toEqualTypeOf<{ label?: string }>();
  expectTypeOf<keyof webhooks["pet.created"]>().toEqualTypeOf<"parameters" | "post">();
});

test("the multipart request accepts FormData", () => {
  const client = createClient<uploadPaths>();
  const form = new FormData();
  form.set("name", "Demo");
  void client.request("/upload", { method: "POST", body: form });

  // @ts-expect-error multipart bodies require FormData
  void client.request("/upload", { method: "POST", body: {} });
});

test("composed schemas preserve unions, tuples and literals", () => {
  type Schemas = compositionComponents["schemas"];

  expectTypeOf<Schemas["NamedChoice"]>().toEqualTypeOf<"cat" | "dog">();
  expectTypeOf<Schemas["ExactObject"]>().toEqualTypeOf<{
    kind: "cat";
    values: [1, true, null];
    nested: { name: "Demo" };
  }>();
  expectTypeOf<Schemas["ComplexEnum"]>().toEqualTypeOf<
    { kind: "cat" } | { kind: "dog" } | [1, 2] | Record<string, never>
  >();
  expectTypeOf<Schemas["Pair"]>().toEqualTypeOf<[] | [string] | [string, number, ...unknown[]]>();
  expectTypeOf<Schemas["PatternDictionary"]>().toEqualTypeOf<Record<string, string | number>>();
  expectTypeOf<Schemas["AnyOfWithCore"]>().toBeNever();
  expectTypeOf<Schemas["OneOfWithCore"]>().toBeNever();
  expectTypeOf<Schemas["AnyOfWithAllOf"]>().toBeNever();
});
