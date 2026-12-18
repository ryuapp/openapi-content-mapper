import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/pets.openapi.jsonc.snap.ts";

test("JSONC integer alternatives retain unique item types", () => {
  expectTypeOf<components["schemas"]["UniqueIds"]>().toEqualTypeOf<
    [] | [0] | [1] | [0, 1] | [1, 0]
  >();
});

test("JSONC schemas retain literal, nullable, parameter and response types", async () => {
  expectTypeOf<components["schemas"]["Pet"]>().toEqualTypeOf<{
    id: string;
    name: "猫🐾";
    link: "https://example.com/*pet*/";
    age?: number | null;
  }>();
  const client = createClient<paths>();
  const response = await client.request("/pets/{id}", {
    method: "GET",
    params: { path: { id: "cat" } },
  });
  if (response.status === 200) {
    expectTypeOf(await response.json()).toEqualTypeOf<components["schemas"]["Pet"]>();
  }
  if (response.status === 404) {
    expectTypeOf(await response.json()).toEqualTypeOf<"not found">();
  }
  // @ts-expect-error id is required
  void client.request("/pets/{id}", { method: "GET" });
  // @ts-expect-error id is a string
  void client.request("/pets/{id}", { method: "GET", params: { path: { id: 1 } } });
  // @ts-expect-error unknown operation
  void client.request("/pets/{id}", { method: "POST", params: { path: { id: "cat" } } });
});
