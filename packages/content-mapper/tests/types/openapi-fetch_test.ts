import createClient from "openapi-fetch";
import { expectTypeOf, test } from "vite-plus/test";
import type { paths } from "../snapshots/types/operation-matrix.yaml.snap.ts";

test("openapi-fetch infers request and response types from generated paths", async () => {
  const client = createClient<paths>();
  const { data, error } = await client.GET("/records/{id}", {
    params: { path: { id: "1" }, query: { version: "current" } },
  });

  expectTypeOf(data).toEqualTypeOf<{ id: string; state: "active" | "archived" } | undefined>();
  expectTypeOf(error).toEqualTypeOf<string | undefined>();
  expectTypeOf(client.GET).parameter(0).toEqualTypeOf<"/records/{id}">();
  expectTypeOf(client.GET).parameter(1).toMatchTypeOf<{
    params: { path: { id: string }; query: { version: "current" | "previous" } };
  }>();
  expectTypeOf(client.POST).parameter(0).toBeNever();
});
