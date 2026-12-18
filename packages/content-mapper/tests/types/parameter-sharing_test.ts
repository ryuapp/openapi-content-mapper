import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type {
  components,
  paths,
  webhooks,
} from "../snapshots/types/parameter-sharing.yaml.snap.ts";

test("inherited parameters retain their complete shape across ordinary and additional methods", () => {
  type Pet = paths["/pets/{id}"];

  expectTypeOf<Pet["get"]["parameters"]>().toEqualTypeOf<Pet["parameters"]>();
  expectTypeOf<Pet["post"]["parameters"]>().toEqualTypeOf<Pet["parameters"]>();
  expectTypeOf<Pet["additionalOperations"]["COPY"]["parameters"]>().toEqualTypeOf<
    Pet["parameters"]
  >();
  expectTypeOf<Pet["get"]["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
  expectTypeOf<Pet["get"]["parameters"]["query"]>().toEqualTypeOf<
    { search?: string } | undefined
  >();
  expectTypeOf<Pet["put"]["parameters"]["path"]>().toEqualTypeOf<{ id: number }>();
  expectTypeOf<paths["/selector"]["get"]["parameters"]>().toEqualTypeOf<
    paths["/selector"]["parameters"]
  >();
  expectTypeOf<paths["/empty-operation/{id}"]["get"]["parameters"]>().toEqualTypeOf<
    paths["/empty-operation/{id}"]["parameters"]
  >();
});

test("parameter sharing follows component path items, webhooks and escaped path names", () => {
  type Shared = components["pathItems"]["Shared"];

  type Webhook = webhooks["petUpdated"];

  expectTypeOf<Shared["get"]["parameters"]>().toEqualTypeOf<Shared["parameters"]>();
  expectTypeOf<paths["/shared/{id}"]["get"]["parameters"]["path"]>().toEqualTypeOf<{
    id: number;
  }>();
  expectTypeOf<Webhook["post"]["parameters"]>().toEqualTypeOf<Webhook["parameters"]>();
  expectTypeOf<Webhook["post"]["parameters"]["query"]>().toEqualTypeOf<{ event: "updated" }>();
  expectTypeOf<paths['/pets/"quoted🐾/{id}']["get"]["parameters"]["path"]>().toEqualTypeOf<{
    id: string;
  }>();
});

test("content schemas type named parameters before serialization", () => {
  type Parameters = paths["/batch(ids={ids})"]["get"]["parameters"];

  expectTypeOf<components["parameters"]["BatchIds"]>().toEqualTypeOf<string[]>();
  expectTypeOf<Parameters["path"]>().toEqualTypeOf<{ ids: string[] }>();
  expectTypeOf<Parameters["query"]>().toEqualTypeOf<{ options?: { limit?: number } } | undefined>();
});

test("the client keeps inherited requirements and local overrides", () => {
  const api = createClient<paths>();
  void api.request("/pets/{id}", {
    method: "GET",
    params: { path: { id: "1" }, query: { search: "cat" } },
  });
  void api.request("/pets/{id}", { method: "PUT", params: { path: { id: 1 } } });
  void api.request("/pets/{id}", { method: "COPY", params: { path: { id: "1" } } });
  void api.request("/selector", {
    method: "GET",
    params: { querystring: "$.name" },
    querySerializer: (value) => {
      expectTypeOf(value).toEqualTypeOf<string>();
      return value;
    },
  });
  // @ts-expect-error an inherited querystring parameter still requires its serializer
  void api.request("/selector", { method: "GET", params: { querystring: "$.name" } });
  // @ts-expect-error inherited path parameters remain mandatory
  void api.request("/pets/{id}", { method: "GET" });
  // @ts-expect-error the local numeric override does not change other methods
  void api.request("/pets/{id}", { method: "GET", params: { path: { id: 1 } } });
  // @ts-expect-error the local override requires a number
  void api.request("/pets/{id}", { method: "PUT", params: { path: { id: "1" } } });
});
