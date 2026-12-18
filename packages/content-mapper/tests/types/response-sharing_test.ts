import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/response-sharing.yaml.snap.ts";

test("response aliases retain output projection, headers and concrete content types", () => {
  type Response = paths["/shared"]["get"]["responses"][200];

  expectTypeOf<Response>().toEqualTypeOf<components["responses"]["Alias"]>();
  expectTypeOf<Response>().toEqualTypeOf<components["responses"]["Success"]>();
  expectTypeOf<Response["content"]["application/json"]>().toEqualTypeOf<{ readonly id: number }>();
  expectTypeOf<Response["headers"]["X-Count"]>().toEqualTypeOf<number>();
  expectTypeOf<Response["headers"]["X-Optional"]>().toEqualTypeOf<string | undefined>();
  expectTypeOf<Response["headers"]["Other"]>().toBeUnknown();
});

test("escaped and non-component references retain their exact content types", () => {
  type Responses = paths["/escaped"]["get"]["responses"];

  expectTypeOf<Responses[200]["content"]["text/plain"]>().toEqualTypeOf<"escaped">();
  expectTypeOf<Responses[201]["content"]["text/plain"]>().toEqualTypeOf<"encoded">();
  expectTypeOf<Responses[202]["content"]["text/plain"]>().toEqualTypeOf<"nested">();
});

test("the client narrows shared response components by status and ok", async () => {
  const api = createClient<paths>();
  const response = await api.request("/shared", { method: "GET" });
  if (response.ok) {
    expectTypeOf(response.status).toEqualTypeOf<200>();
    expectTypeOf(await response.json()).toEqualTypeOf<{ readonly id: number }>();
  } else {
    expectTypeOf(response.status).toEqualTypeOf<404>();
    expectTypeOf(await response.clone().json()).toEqualTypeOf<{ error: "missing" }>();
  }
  const escaped = await api.request("/escaped", { method: "GET" });
  if (escaped.status === 201) {
    expectTypeOf(await escaped.text()).toEqualTypeOf<"encoded">();
  }
});
