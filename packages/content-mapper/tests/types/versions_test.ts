import { describe, expectTypeOf, it } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type {
  paths as Paths31,
  components as Components31,
} from "../snapshots/types/openapi-31.yaml.snap.ts";
import type { paths, components, webhooks } from "../snapshots/types/openapi-32.yaml.snap.ts";
import type { paths as ExternalPaths } from "../snapshots/types/openapi-32-external.yaml.snap.ts";

type Json<T extends Promise<{ json(): Promise<unknown> }>> = Awaited<
  ReturnType<Awaited<T>["json"]>
>;

describe("OpenAPI version support", () => {
  it("preserves OpenAPI 3.1 null unions for scalars, enums and arrays", () => {
    type Schemas = Components31["schemas"];

    expectTypeOf<Schemas["NullableString"]>().toEqualTypeOf<string | null>();
    expectTypeOf<Schemas["NullableEnum"]>().toEqualTypeOf<"active" | "inactive" | null>();
    expectTypeOf<Schemas["NullableArray"]>().toEqualTypeOf<number[] | null>();
    expectTypeOf<Schemas["Entry"]["name"]>().toEqualTypeOf<string | null>();
    expectTypeOf<Schemas["Entry"]["children"]>().toEqualTypeOf<Schemas["Entry"][] | undefined>();
    expectTypeOf<Schemas["Extended"]>().toMatchTypeOf<{
      readonly id: number;
      name: string | null;
      count: number;
    }>();
    // @ts-expect-error a nullable property is still required
    const missingName: Schemas["Entry"] = { id: 1 };
    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This assertion supplies a compile-time test value; the test is never executed.
    const entry = {} as Schemas["Entry"];
    // @ts-expect-error readOnly is retained
    entry.id = 2;
    void missingName;
  });

  it("uses OpenAPI 3.1 component references with the fetch client", () => {
    const api = createClient<Paths31>();
    const result = api("/entries/{id}", {
      method: "GET",
      params: { path: { id: 1 }, query: { filter: null } },
    });

    type EntryResponse =
      Paths31["/entries/{id}"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Json<typeof result>>().toEqualTypeOf<EntryResponse>();
    expectTypeOf<"secret" extends keyof EntryResponse ? true : false>().toEqualTypeOf<false>();
    void api("/entries/{id}", {
      method: "POST",
      params: { path: { id: 1 } },
      body: { name: null },
    });
    // @ts-expect-error id is numeric in the schema
    void api("/entries/{id}", { method: "GET", params: { path: { id: "1" } } });
    // @ts-expect-error the referenced request body is required
    void api("/entries/{id}", { method: "POST", params: { path: { id: 1 } } });
  });

  it("types QUERY requests and request bodies", () => {
    const api = createClient<paths>();
    const result = api("/records/{id}", {
      method: "QUERY",
      params: { path: { id: "a" } },
      body: { limit: 2 },
    });
    expectTypeOf<Json<typeof result>>().toEqualTypeOf<components["schemas"]["Record"][]>();
    // @ts-expect-error QUERY requires a body
    void api("/records/{id}", { method: "QUERY", params: { path: { id: "a" } } });
    void api("/records/{id}", {
      method: "QUERY",
      params: { path: { id: "a" } },
      // @ts-expect-error QUERY body limit is numeric
      body: { limit: "2" },
    });
    // @ts-expect-error this path only declares GET
    void api("/events", { method: "QUERY" });
  });

  it("types arbitrary methods with their case-sensitive names and inherited parameters", () => {
    type Notification = webhooks["changed"]["additionalOperations"]["NOTIFY"];
    expectTypeOf<
      NonNullable<Notification["requestBody"]>["content"]["application/json"]
    >().toEqualTypeOf<components["schemas"]["Record"]>();
    const api = createClient<paths>();
    const copyOptions = {
      params: { path: { id: "a" } },
      headers: { Destination: "/b" },
    };
    const result = api("/records/{id}", { method: "COPY", ...copyOptions });
    expectTypeOf<Json<typeof result>>().toEqualTypeOf<components["schemas"]["Record"]>();
    const probe = api("/records/{id}", { method: "x-PROBE", params: { path: { id: "a" } } });
    expectTypeOf<Json<typeof probe>>().toEqualTypeOf<never>();
    // @ts-expect-error the spec declares COPY, with this exact case
    void api("/records/{id}", { method: "copy", ...copyOptions });
    // @ts-expect-error arbitrary methods are constrained to their own paths
    void api("/events", { method: "COPY", ...copyOptions });
    // @ts-expect-error COPY requires the Destination header
    void api("/records/{id}", { method: "COPY", params: { path: { id: "a" } } });
    // @ts-expect-error path parameters retain their schema types
    void api("/records/{id}", { method: "x-PROBE", params: { path: { id: 1 } } });
  });

  it("types the complete query string and its serializer independently of the parameter name", () => {
    type Filters = { term: string; active?: boolean };

    expectTypeOf<paths["/search"]["get"]["parameters"]["querystring"]>().toEqualTypeOf<Filters>();
    expectTypeOf<components["parameters"]["Filters"]>().toEqualTypeOf<Filters>();
    const api = createClient<paths>();
    const result = api("/search", {
      method: "GET",
      params: { querystring: { term: "cat", active: true } },
      querySerializer: (value) => {
        expectTypeOf(value).toEqualTypeOf<Filters>();
        return new URLSearchParams({ term: value.term }).toString();
      },
    });
    expectTypeOf<Json<typeof result>>().toEqualTypeOf<number>();
    const oldOptions = {
      params: { querystring: { term: "cat" } },
      querySerializer: (value: Filters) => value.term,
      querystringSerializer: (value: Filters) => value.term,
    };
    // @ts-expect-error querystringSerializer was merged into querySerializer
    void api("/search", { ...oldOptions, method: "GET" });
    // @ts-expect-error the required querystring parameter cannot be omitted
    void api("/search", { method: "GET" });
    // @ts-expect-error explicit serialization is needed because media types differ
    void api("/search", { method: "GET", params: { querystring: { term: "cat" } } });
    void api("/search", {
      method: "GET",
      // @ts-expect-error the required term is missing
      params: { querystring: { active: true } },
      querySerializer: () => "",
    });
    void api("/search", {
      method: "GET",
      // @ts-expect-error the parameter name does not wrap the whole query string
      params: { querystring: { filters: { term: "cat" } } },
      querySerializer: () => "",
    });
    void api("/search", {
      method: "GET",
      // @ts-expect-error query and querystring cannot be combined
      params: { querystring: { term: "cat" }, query: { extra: 1 } },
      querySerializer: () => "",
    });
    void api("/json-search", { method: "GET" });
    void api("/json-search", { method: "GET" });
    // @ts-expect-error providing an optional querystring still requires a serializer
    void api("/json-search", { method: "GET", params: { querystring: { ids: [1, 2] } } });
    // @ts-expect-error a whole-query serializer needs its schema value
    void api("/json-search", { method: "GET", querySerializer: (value) => value.ids.join(",") });
    void api("/json-search", {
      method: "GET",
      params: { querystring: { ids: [1, 2] } },
      querySerializer: (value) => {
        expectTypeOf(value).toEqualTypeOf<{ ids: number[] }>();
        return encodeURIComponent(JSON.stringify(value));
      },
    });
  });

  it("preserves media type references, itemSchema arrays and raw stream return types", () => {
    type Record = components["schemas"]["Record"];

    expectTypeOf<
      paths["/events"]["get"]["responses"][200]["content"]["application/x-ndjson"]
    >().toEqualTypeOf<Record[]>();
    expectTypeOf<
      paths["/events"]["get"]["responses"][200]["content"]["text/event-stream"]
    >().toEqualTypeOf<Record[]>();
    expectTypeOf<components["mediaTypes"]["StreamAlias"]>().toEqualTypeOf<Record[]>();
    expectTypeOf<components["mediaTypes"]["Unknown"]>().toEqualTypeOf<unknown>();

    type Combined = paths["/combined"]["post"]["requestBody"]["content"]["application/jsonl"];

    expectTypeOf<{ id: string; count: number }[]>().toMatchTypeOf<Combined>();
    // @ts-expect-error itemSchema constraints apply alongside schema
    const missingCount: Combined = [{ id: "a" }];
    const api = createClient<paths>();
    const result = api("/events", { method: "GET" });
    expectTypeOf<Awaited<typeof result>["body"]>().toEqualTypeOf<Response["body"]>();
    expectTypeOf<Json<typeof result>>().toBeUnknown();
    // @ts-expect-error a generated bodyless operation has no body serializer
    void api("/events", { method: "GET", bodySerializer: () => "" });
    const stored = api("/combined", {
      method: "POST",
      body: [{ id: "a", count: 1 }],
      headers: { "content-type": "application/jsonl" },
      bodySerializer: (body) => {
        expectTypeOf(body).toEqualTypeOf<Combined>();
        return body.map((item) => JSON.stringify(item)).join("\n") + "\n";
      },
    });
    expectTypeOf<Awaited<typeof stored>>().toMatchTypeOf<Response>();
    void api("/plain", {
      method: "POST",
      body: "hello",
      headers: { "content-type": "text/plain" },
    });
    // @ts-expect-error referenced text media type requires a string
    void api("/plain", { method: "POST", body: 1 });
    void missingCount;
  });

  it("preserves optional discriminator properties on defaultMapping branches", () => {
    type Event = components["schemas"]["Event"];

    expectTypeOf<{ kind: "known"; value: number }>().toMatchTypeOf<Event>();
    expectTypeOf<{ reason: string }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "new-value"; reason: string }>().toMatchTypeOf<Event>();
    expectTypeOf<Extract<Event, { value: number }>["kind"]>().toEqualTypeOf<"known">();
    // @ts-expect-error a mapped variant still needs its discriminator
    const missingDiscriminator: Event = { value: 1 };
    // @ts-expect-error the fallback still requires its own properties
    const missingReason: Event = { kind: "unknown" };
    expectTypeOf<{ reason: string }>().toMatchTypeOf<components["schemas"]["NamedFallback"]>();
    void [missingDiscriminator, missingReason];
  });

  it("resolves 3.2 media and discriminator references between files", () => {
    type Event = NonNullable<
      ExternalPaths["/external"]["query"]["responses"][200]["content"]["application/jsonl"]
    >[number];

    expectTypeOf<{ kind: "known"; value: number }>().toMatchTypeOf<Event>();
    expectTypeOf<{ reason: string }>().toMatchTypeOf<Event>();
    expectTypeOf<Extract<Event, { value: number }>["kind"]>().toEqualTypeOf<"known">();

    type NamedEvent =
      ExternalPaths["/named"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<{ kind: "known"; value: number }>().toMatchTypeOf<NamedEvent>();
    expectTypeOf<{ reason: string }>().toMatchTypeOf<NamedEvent>();
    expectTypeOf<Extract<NamedEvent, { value: number }>["kind"]>().toEqualTypeOf<"known">();
    // @ts-expect-error root component names cannot override an external schema's named mapping
    const wrongDocument: NamedEvent = 1;
    void wrongDocument;
    const api = createClient<ExternalPaths>();
    const result = api("/external", { method: "x-CUSTOM" });
    expectTypeOf<Json<typeof result>>().toEqualTypeOf<Event>();
    // @ts-expect-error a mapped branch cannot omit the discriminator
    const invalid: Event = { value: 1 };
    void invalid;
  });
});
