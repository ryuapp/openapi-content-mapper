import { describe, expectTypeOf, it } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { paths } from "../snapshots/types/pets.yaml.snap.ts";
import type {
  components,
  paths as EmptyPaths,
} from "../snapshots/types/schema-features.yaml.snap.ts";
import type { components as CombinationComponents } from "../snapshots/types/schema-combinations.yaml.snap.ts";
import type {
  webhooks,
  components as AbsentComponents,
} from "../snapshots/types/webhooks.yaml.snap.ts";
import type { components as EmptyComponents } from "../snapshots/types/empty-components.yaml.snap.ts";
import type { paths as ExternalPaths } from "../snapshots/types/external.yaml.snap.ts";
import type { paths as CyclicPaths } from "../snapshots/types/cyclic-external.yaml.snap.ts";
import type { paths as RepeatedPaths } from "../snapshots/types/repeated-external.yaml.snap.ts";
import type { paths as PointerPaths } from "../snapshots/types/pointer-external.yaml.snap.ts";
import type { paths as ExternalItemPaths } from "../snapshots/types/external-path-item.yaml.snap.ts";
import type { paths as HeaderPaths } from "../snapshots/types/header-parameters.yaml.snap.ts";
import type { paths as EnumPaths } from "../snapshots/types/enum-responses.yaml.snap.ts";
import type { paths as LargeIntegerPaths } from "../snapshots/types/large-integers.yaml.snap.ts";
import type { paths as DefaultPaths } from "../snapshots/types/default-responses.yaml.snap.ts";
import type { paths as BodyPaths } from "../snapshots/types/request-bodies.yaml.snap.ts";
import type { components as BodyComponents } from "../snapshots/types/request-bodies.yaml.snap.ts";
import type { paths as YamlPaths } from "../snapshots/types/yaml-features.yaml.snap.ts";
import type { paths as FlowPaths } from "../snapshots/types/flow-root.yaml.snap.ts";
import type { paths as TabPaths } from "../snapshots/types/tab-separators.yaml.snap.ts";
import type { paths as MatrixPaths } from "../snapshots/types/operation-matrix.yaml.snap.ts";
import type {
  paths as ParameterPaths,
  components as ParameterComponents,
} from "../snapshots/types/parameter-cases.yaml.snap.ts";
import type { components as DiscriminatorUnions } from "../snapshots/types/discriminator-unions.yaml.snap.ts";
import type { components as CompositionCases } from "../snapshots/types/composition-cases.yaml.snap.ts";
import type { components as SchemaMatrix } from "../snapshots/types/schema-matrix.yaml.snap.ts";
import type {
  components as YamlEdges,
  paths as YamlEdgePaths,
} from "../snapshots/types/yaml-edge-cases.yaml.snap.ts";

type Json<T extends Promise<{ json(): Promise<unknown> }>> = Awaited<
  ReturnType<Awaited<T>["json"]>
>;

describe("generated OpenAPI fixture types", () => {
  it("preserves empty parameter groups, absent methods and arbitrary response headers", () => {
    type Ping = paths["/ping"];

    type EmptyParameters = {
      path?: never;
      query?: never;
      header?: never;
      cookie?: never;
    };

    expectTypeOf<Ping["parameters"]>().toEqualTypeOf<EmptyParameters>();
    expectTypeOf<Ping["get"]["parameters"]>().toEqualTypeOf<EmptyParameters>();
    expectTypeOf<Ping["parameters"]>().toMatchTypeOf<Record<string, unknown>>();
    expectTypeOf<Ping["get"]["parameters"]>().toMatchTypeOf<Record<string, unknown>>();
    expectTypeOf<keyof Ping>().toEqualTypeOf<"parameters" | "get">();
    expectTypeOf<Extract<keyof Ping["get"], "requestBody">>().toBeNever();

    const api = createClient<paths>();

    // @ts-expect-error methods absent from the schema cannot be called
    void api("/ping", { method: "POST" });
    // @ts-expect-error operations without request bodies cannot accept a body
    void api("/ping", { method: "GET", body: {} });
    expectTypeOf<Ping["get"]["responses"][204]["headers"]>().toEqualTypeOf<{
      [name: string]: unknown;
    }>();
    expectTypeOf<
      paths["/pets/{id}"]["get"]["responses"][200]["headers"]["X-RateLimit"]
    >().toEqualTypeOf<number | undefined>();
  });

  it("preserves YAML escaped quotes, punctuation and empty scalar literals", () => {
    type Record = YamlEdges["schemas"]["QuotedRecord"];

    expectTypeOf<Record["it's: field"]>().toEqualTypeOf<
      "it's # literal" | "it's, literal" | "it's: literal"
    >();
    expectTypeOf<Record["it's, field"]>().toEqualTypeOf<"it's [literal]">();
    expectTypeOf<Record["it's # field"]>().toEqualTypeOf<"it's {literal}">();
    expectTypeOf<Record["continued"]>().toEqualTypeOf<"first second's # literal" | undefined>();
    expectTypeOf<Record["emptyLiteral"]>().toEqualTypeOf<"" | undefined>();
    expectTypeOf<Record["emptyFolded"]>().toEqualTypeOf<"" | undefined>();
    expectTypeOf<Record["emptyKept"]>().toEqualTypeOf<"\n" | undefined>();
    expectTypeOf<Record["numericString"]>().toEqualTypeOf<"001" | undefined>();
    expectTypeOf<Record["flagString"]>().toEqualTypeOf<"true" | undefined>();
    expectTypeOf<Record["escapes"]>().toEqualTypeOf<"A猫🐱" | undefined>();
    expectTypeOf<YamlEdges["schemas"]["MultiFlow"]>().toEqualTypeOf<
      "it's # literal" | "it's, literal" | "it's: literal"
    >();
    expectTypeOf<
      YamlEdgePaths["/quotes"]["get"]["responses"][200]["content"]["application/json"]
    >().toEqualTypeOf<Record>();
  });
  it("generates the matrix primitives, arrays and dictionaries", () => {
    type Schemas = SchemaMatrix["schemas"];

    expectTypeOf<Schemas["Type_string"]>().toEqualTypeOf<string>();
    expectTypeOf<Schemas["Type_integer"]>().toEqualTypeOf<number>();
    expectTypeOf<Schemas["Nullable_boolean"]>().toEqualTypeOf<boolean | null>();
    expectTypeOf<Schemas["StringArray"]>().toEqualTypeOf<string[]>();
    expectTypeOf<Schemas["NestedArray"]>().toEqualTypeOf<string[][]>();
    expectTypeOf<Schemas["Tuple"]>().toEqualTypeOf<
      [] | [string] | [string, number, ...unknown[]]
    >();
    expectTypeOf<Schemas["DictionaryString"]>().toEqualTypeOf<Record<string, string>>();
    expectTypeOf<Schemas["Nothing"]>().toEqualTypeOf<never>();
    expectTypeOf<Schemas["Anything"]>().toEqualTypeOf<unknown>();
  });
  it("preserves defaults and readonly modifiers in the matrix", () => {
    type Schemas = SchemaMatrix["schemas"];

    expectTypeOf<Schemas["ObjectDefaults"]>().toEqualTypeOf<{
      flag: boolean;
      count: number;
      name: string;
    }>();
    const value = {} as Schemas["ObjectReadonly"];
    // @ts-expect-error id retains its readonly modifier
    value.id = "a";
  });
  it("preserves nested composition requirements in the matrix", () => {
    type Schemas = SchemaMatrix["schemas"];

    expectTypeOf<{ a: string; marker: boolean }>().toMatchTypeOf<Schemas["allOf_Nested_anyOf"]>();
    expectTypeOf<{ b: number; marker: boolean }>().toMatchTypeOf<Schemas["allOf_Nested_anyOf"]>();
    expectTypeOf<{ a: string; b: number; marker: boolean }>().toMatchTypeOf<
      Schemas["allOf_Nested_allOf"]
    >();
    // @ts-expect-error marker is required independently of the union
    const missingMarker: Schemas["allOf_Nested_anyOf"] = { a: "a" };
    // @ts-expect-error a is required by the inner allOf
    const missingInner: Schemas["allOf_Nested_allOf"] = { b: 1, marker: true };
    void [missingMarker, missingInner];
  });
  it("keeps allOf object properties when the parent declares type object", () => {
    type Record = CompositionCases["schemas"]["ObjectAllOf"];

    expectTypeOf<{ id: string; name: string }>().toMatchTypeOf<Record>();
    // @ts-expect-error both allOf branches require their properties
    const incomplete: Record = { id: "a" };
    void incomplete;
  });
  it("does not add an empty object branch to object anyOf", () => {
    type Record = CompositionCases["schemas"]["ObjectAnyOf"];

    expectTypeOf<{ id: string }>().toMatchTypeOf<Record>();
    expectTypeOf<{ name: string }>().toMatchTypeOf<Record>();
    // @ts-expect-error at least one branch must be satisfied
    const empty: Record = {};
    void empty;
  });
  it("keeps oneOf object properties when the parent declares type object", () => {
    type Record = CompositionCases["schemas"]["ObjectOneOf"];

    expectTypeOf<{ id: string }>().toMatchTypeOf<Record>();
    expectTypeOf<{ name: string }>().toMatchTypeOf<Record>();
    // @ts-expect-error at least one branch must be satisfied
    const empty: Record = {};
    void empty;
  });
  it("ignores empty object keyword maps when composing objects", () => {
    type Schemas = CompositionCases["schemas"];

    type Open = { id: string } & Record<string, unknown>;

    expectTypeOf<Schemas["EmptyPropertiesAllOf"]>().toEqualTypeOf<Open>();
    expectTypeOf<Schemas["EmptyPatternsAnyOf"]>().toEqualTypeOf<Open>();
    expectTypeOf<Schemas["EmptyDefsOneOf"]>().toEqualTypeOf<Open>();
    expectTypeOf<Schemas["InferredEmptyAllOf"]>().toEqualTypeOf<{ id: string }>();
  });
  it("retains nonempty properties and dictionary constraints beside allOf", () => {
    type Schemas = CompositionCases["schemas"];

    expectTypeOf<{ id: string; enabled: boolean }>().toMatchTypeOf<Schemas["PropertiesAllOf"]>();
    expectTypeOf<{ id: string; other: string }>().toMatchTypeOf<Schemas["DictionaryAllOf"]>();
    // @ts-expect-error the parent still requires enabled
    const missing: Schemas["PropertiesAllOf"] = { id: "a" };
    // @ts-expect-error additional properties must still be strings
    const badValue: Schemas["DictionaryAllOf"] = { id: "a", other: 1 };
    void [missing, badValue];
  });
  it("allows referenced properties alongside a type object sibling", () => {
    type Schemas = CompositionCases["schemas"];

    expectTypeOf<{ id: string }>().toMatchTypeOf<Schemas["TypedReference"]>();
    expectTypeOf<{ id: string }>().toMatchTypeOf<Schemas["EmptyPropertiesReference"]>();
    expectTypeOf<{ id: string }>().toMatchTypeOf<components["schemas"]["RequiredTypedReference"]>();
    // @ts-expect-error required siblings still strengthen the referenced object
    const missing: components["schemas"]["RequiredTypedReference"] = {};
    void missing;
  });
  it("narrows referenced unions to objects without allowing arrays or primitives", () => {
    type Optional = components["schemas"]["TypedObjectUnion"];

    type Required = components["schemas"]["RequiredTypedObjectUnion"];

    expectTypeOf<{ id: string }>().toMatchTypeOf<Optional>();
    expectTypeOf<{}>().toMatchTypeOf<Optional>();
    expectTypeOf<{ id: string }>().toMatchTypeOf<Required>();
    // @ts-expect-error arrays are not JSON Schema objects
    const array: Optional = ["a"];
    // @ts-expect-error strings are removed by type object
    const string: Optional = "a";
    // @ts-expect-error null is removed by type object
    const nullValue: Optional = null;
    // @ts-expect-error required applies to the surviving object branch
    const missing: Required = {};
    void [array, string, nullValue, missing];
  });
  it("composes nullable object type arrays without the empty object fallback", () => {
    type Schemas = CompositionCases["schemas"];

    expectTypeOf<{ id: string }>().toMatchTypeOf<Schemas["NullableObjectAllOf"]>();
    expectTypeOf<Schemas["NullableObjectAnyOf"]>().toMatchTypeOf<{ id: string } | null>();
    expectTypeOf<{ id: string } | null>().toMatchTypeOf<Schemas["NullableObjectAnyOf"]>();
    // @ts-expect-error allOf still requires the object branch
    const allOfNull: Schemas["NullableObjectAllOf"] = null;
    // @ts-expect-error an empty object satisfies none of the anyOf alternatives
    const anyOfEmpty: Schemas["NullableObjectAnyOf"] = {};
    void [allOfNull, anyOfEmpty];
  });
  it("applies untyped object constraints to the object alternatives", () => {
    type Choice = CompositionCases["schemas"]["TypelessObjectChoice"];

    expectTypeOf<string>().toExtend<Choice>();
    expectTypeOf<{ id: string }>().toExtend<Choice>();
    expectTypeOf<{ id: number }>().not.toExtend<Choice>();
  });
  it("retains nullable object oneOf payloads while rejecting null and missing fields", () => {
    type Record = components["schemas"]["NullableObjectOneOf"];

    expectTypeOf<{ id: string }>().toMatchTypeOf<Record>();
    // @ts-expect-error the referenced oneOf requires an object
    const nullValue: Record = null;
    // @ts-expect-error id is required by the referenced variant
    const missing: Record = {};
    void [nullValue, missing];
  });
  it("preserves required fields when a discriminator target is itself a union", () => {
    type Event = DiscriminatorUnions["schemas"]["Event"];

    expectTypeOf<{ kind: "detail"; text: string }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "detail"; code: number }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "expanded"; text: string }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "expanded"; code: number }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "empty"; reason: string }>().toMatchTypeOf<Event>();
    // @ts-expect-error at least one detail variant's required field is needed
    const missing: Event = { kind: "detail" };
    // @ts-expect-error the code variant requires a number
    const invalid: Event = { kind: "expanded", code: "wrong" };
    void [missing, invalid];
  });
  it("replaces existing discriminator fields without dropping union payloads", () => {
    type Event = DiscriminatorUnions["schemas"]["MappedLegacy"];

    expectTypeOf<Event["kind"]>().toEqualTypeOf<"message">();
    expectTypeOf<{ kind: "message"; id: string; text: string }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "message"; id: number; code: number }>().toMatchTypeOf<Event>();
    // @ts-expect-error the original literal is replaced by the mapping
    const legacy: Event = { kind: "legacy-text", id: "a", text: "hello" };
    // @ts-expect-error fields from different branches cannot be mixed
    const mixed: Event = { kind: "message", id: "a", code: 1 };
    void [legacy, mixed];
  });
  it("preserves readonly fields through mapped discriminator unions", () => {
    type Event = DiscriminatorUnions["schemas"]["MappedLegacy"];

    // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This assertion supplies a compile-time test value; the test is never executed.
    const event = {} as Event;
    // @ts-expect-error Omit must preserve the payload's readonly modifier
    event.id = 1;
  });
  it("preserves allOf fields alongside union fields in discriminator targets", () => {
    type Event = DiscriminatorUnions["schemas"]["StampedEvent"];

    expectTypeOf<{ kind: "stamped"; timestamp: number; text: string }>().toMatchTypeOf<Event>();
    expectTypeOf<{ kind: "stamped"; timestamp: number; code: number }>().toMatchTypeOf<Event>();
    // @ts-expect-error the allOf timestamp is required
    const missingStamp: Event = { kind: "stamped", text: "hello" };
    // @ts-expect-error one union branch's payload is required
    const missingPayload: Event = { kind: "stamped", timestamp: 1 };
    void [missingStamp, missingPayload];
  });
  it("types inherited and local parameters in all four locations", () => {
    type Params = ParameterPaths["/search/{id}"]["get"]["parameters"];

    expectTypeOf<Params["path"]>().toEqualTypeOf<{ id: number }>();
    expectTypeOf<Params["query"]>().toEqualTypeOf<{
      mode: "exact" | "fuzzy";
      limit?: number;
      active?: boolean;
      tags?: string[];
    }>();
    expectTypeOf<Params["header"]>().toEqualTypeOf<{ "X-Request-ID": string }>();
    expectTypeOf<Params["cookie"]>().toEqualTypeOf<{ token: string; session?: string }>();
  });
  it("types the responses, references, nullable properties and request body", () => {
    type Get = ParameterPaths["/search/{id}"]["get"];

    type Post = ParameterPaths["/search/{id}"]["post"];

    type Result = ParameterComponents["schemas"]["Result"];

    expectTypeOf<Result>().toEqualTypeOf<{ id: number; name: string; score?: number | null }>();
    expectTypeOf<Get["responses"][200]["content"]["application/json"]>().toEqualTypeOf<Result[]>();
    expectTypeOf<Get["responses"][400]["content"]["application/problem+json"]>().toEqualTypeOf<{
      title: string;
      status?: number;
    }>();
    expectTypeOf<Get["responses"]["default"]["content"]>().toEqualTypeOf<undefined>();
    expectTypeOf<Post["requestBody"]["content"]["application/json"]>().toEqualTypeOf<Result>();
    expectTypeOf<Post["responses"][201]["content"]["application/json"]>().toEqualTypeOf<Result>();
    expectTypeOf<Post["responses"][204]["content"]>().toEqualTypeOf<undefined>();
  });
  it("rejects incomplete or incorrectly typed request options", () => {
    const client = createClient<ParameterPaths>();
    const params = {
      path: { id: 1 },
      query: { mode: "exact" as const },
    };
    void client("/search/{id}", {
      method: "GET",
      params,
      headers: { "X-Request-ID": "req", Cookie: "token=abc" },
    });
    void client("/search/{id}", {
      method: "POST",
      params: { path: { id: 1 } },
      body: { id: 1, name: "a" },
    });
    void client("/search/{id}", {
      method: "GET",
      // @ts-expect-error required query parameters cannot be omitted
      params: { path: { id: 1 } },
    });
    // @ts-expect-error path id is numeric
    void client("/search/{id}", { method: "GET", params: { ...params, path: { id: "1" } } });
    // @ts-expect-error the query enum does not include this value
    void client("/search/{id}", { method: "GET", params: { ...params, query: { mode: "other" } } });
    // @ts-expect-error cookie parameters belong in native headers or browser credentials
    void client("/search/{id}", { method: "GET", params: { ...params, cookie: {} } });
    void client("/search/{id}", {
      method: "POST",
      params: { path: { id: 1 } },
      // @ts-expect-error the request body requires name
      body: { id: 1 },
    });
    // @ts-expect-error GET has no request body
    void client("/search/{id}", { method: "GET", params, body: { id: 1, name: "a" } });
  });
  it("preserves inherited and overridden parameters and response types across operations", () => {
    type Get = MatrixPaths["/records/{id}"]["get"];

    type Delete = MatrixPaths["/records/{id}"]["delete"];

    expectTypeOf<Get["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<Get["parameters"]["query"]>().toEqualTypeOf<{ version: "current" | "previous" }>();
    expectTypeOf<Get["parameters"]["header"]>().toEqualTypeOf<{ version?: number } | undefined>();
    expectTypeOf<Delete["parameters"]["query"]>().toEqualTypeOf<{ version?: number } | undefined>();
    expectTypeOf<Get["responses"][200]["content"]["application/json"]>().toEqualTypeOf<{
      id: string;
      state: "active" | "archived";
    }>();
    expectTypeOf<Get["responses"][404]["content"]["application/json"]>().toEqualTypeOf<string>();
    expectTypeOf<Delete["responses"][204]["content"]>().toEqualTypeOf<undefined>();
    const client = createClient<MatrixPaths>();
    void client("/records/{id}", {
      method: "GET",
      params: { path: { id: "a" }, query: { version: "current" } },
    });
    void client("/records/{id}", { method: "DELETE", params: { path: { id: "a" } } });
    // @ts-expect-error GET overrides the query parameter and makes it required
    void client("/records/{id}", { method: "GET", params: { path: { id: "a" } } });
    void client("/records/{id}", {
      method: "DELETE",
      // @ts-expect-error DELETE retains the inherited numeric query type
      params: { path: { id: "a" }, query: { version: "current" } },
    });
  });
  it("reads tab-separated YAML values into response types", () => {
    expectTypeOf<
      TabPaths["/tabs"]["get"]["responses"][200]["content"]["application/json"]
    >().toEqualTypeOf<{ name: "cat" | "dog" }>();
  });
  it("inherits operations and parameters from an external path item", () => {
    type Item = ExternalItemPaths["/users/{id}"];

    expectTypeOf<Item["get"]["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<Item["get"]["parameters"]["query"]>().toEqualTypeOf<{ page: number }>();
    expectTypeOf<Item["delete"]["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<Item["delete"]["parameters"]["query"]>().toEqualTypeOf<
      { page?: string } | undefined
    >();
    expectTypeOf<
      Item["get"]["responses"][200]["content"]["application/json"]["id"]
    >().toEqualTypeOf<number>();
    const client = createClient<ExternalItemPaths>();
    void client("/users/{id}", {
      method: "GET",
      params: { path: { id: "1" }, query: { page: 2 } },
    });
    void client("/users/{id}", { method: "DELETE", params: { path: { id: "1" } } });
    void client("/users/{id}", {
      method: "GET",
      // @ts-expect-error the operation overrides page with a required numeric value
      params: { path: { id: "1" }, query: { page: "2" } },
    });
    // @ts-expect-error the inherited path parameter is required
    void client("/users/{id}", { method: "POST" });
  });
  it("uses empty enum types in requests and responses", () => {
    type Empty = EnumPaths["/empty"]["get"]["responses"][200]["content"]["application/json"];

    type Nullable = EnumPaths["/nullable"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Empty>().toEqualTypeOf<never>();
    expectTypeOf<Nullable>().toBeNever();
    const client = createClient<EnumPaths>();
    const response = client("/nullable", { method: "GET" });
    expectTypeOf<Json<typeof response>>().toBeNever();
    // @ts-expect-error the required body has no permitted values
    void client("/empty", { method: "POST", body: "value" });
  });
  it("keeps the standalone schema combinations aligned with the main fixture", () => {
    type Names = keyof CombinationComponents["schemas"];

    expectTypeOf<Pick<components["schemas"], Names>>().toEqualTypeOf<
      CombinationComponents["schemas"]
    >();
  });
  it("resolves escaped and URI-encoded external JSON Pointers", () => {
    expectTypeOf<
      PointerPaths["/escaped"]["get"]["responses"][200]["content"]["application/json"]
    >().toEqualTypeOf<{ message: string }>();
    expectTypeOf<
      PointerPaths["/unicode"]["get"]["responses"][200]["content"]["application/json"]
    >().toEqualTypeOf<number>();
    void createClient<PointerPaths>()("/escaped", { method: "GET" });
  });
  it("requires path parameters that share names with object prototype members", () => {
    const client = createClient<paths>();
    void client("/inherited/{toString}", {
      method: "GET",
      params: { path: { toString: "explicit" } },
    });
    // @ts-expect-error the toString path parameter is required
    void client("/inherited/{toString}", { method: "GET", params: { path: {} } });
  });
  it("generates numeric literals outside the 64-bit range from YAML", () => {
    type Value =
      LargeIntegerPaths["/large"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Value>().toEqualTypeOf<
      | 123456789012345678901234567890
      | -123456789012345678901234567890
      | 18446744073709551616
      | 36893488147419103232
    >();
  });
  it("types array and object header parameters", () => {
    type Headers = HeaderPaths["/search"]["get"]["parameters"]["header"];

    expectTypeOf<Headers>().toEqualTypeOf<{
      "X-Ids": number[];
      "X-Filter"?: { role: string; active?: boolean };
    }>();
    const client = createClient<HeaderPaths>();
    void client("/search", {
      method: "GET",
      headers: { "X-Ids": [1, 2], "X-Filter": { role: "admin" } },
    });
    // @ts-expect-error X-Ids requires an array of numbers
    void client("/search", { method: "GET", headers: { "X-Ids": "1,2" } });
    // @ts-expect-error params.header cannot supply the required X-Ids header
    void client("/search", { method: "GET", params: { header: { "X-Ids": [1, 2] } } });
  });
  it("resolves the same external schema from multiple paths", () => {
    type Alpha = RepeatedPaths["/alpha"]["get"]["responses"][200]["content"]["application/json"];

    type Beta = RepeatedPaths["/beta"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Alpha>().toEqualTypeOf<Beta>();
    expectTypeOf<Alpha["id"]>().toEqualTypeOf<number>();
    void createClient<RepeatedPaths>()("/beta", { method: "GET" });
  });
  it("merges non-overlapping path item reference fields", () => {
    type Path = paths["/reference/{id}"];

    expectTypeOf<Path["get"]["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<Path["post"]["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<
      Path["get"]["responses"][200]["content"]["application/json"]
    >().toEqualTypeOf<string>();
    void createClient<paths>()("/reference/{id}", {
      method: "POST",
      params: { path: { id: "1" } },
    });
  });
  it("generates paths from a YAML flow root", () => {
    expectTypeOf<
      FlowPaths["/ping"]["get"]["responses"][200]["content"]["application/json"]
    >().toEqualTypeOf<string>();
  });
  it("overrides inherited parameters by location and name", () => {
    type GetParams = paths["/override/{id}"]["get"]["parameters"];

    type DeleteParams = paths["/override/{id}"]["delete"]["parameters"];

    expectTypeOf<GetParams["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<GetParams["query"]>().toEqualTypeOf<{ page: number }>();
    expectTypeOf<GetParams["header"]>().toEqualTypeOf<{ page?: boolean } | undefined>();
    expectTypeOf<DeleteParams["query"]>().toEqualTypeOf<{ page?: string } | undefined>();
    const client = createClient<paths>();
    void client("/override/{id}", {
      method: "GET",
      params: { path: { id: "1" }, query: { page: 2 } },
    });
    void client("/override/{id}", {
      method: "GET",
      params: { path: { id: "1" }, query: { page: 2 } },
      headers: { page: true },
    });
    void client("/override/{id}", {
      method: "GET",
      // @ts-expect-error the operation makes page a required numeric query parameter
      params: { path: { id: "1" }, query: { page: "2" } },
    });
  });
  it("accepts compact YAML mappings with wider indentation", () => {
    type Query = NonNullable<YamlPaths["/search"]["get"]["parameters"]["query"]>;

    expectTypeOf<Query>().toEqualTypeOf<{ q?: string; other?: string }>();
  });
  it("preserves operation parameters and response types", () => {
    type GetPet = paths["/pets/{id}"]["get"];

    expectTypeOf<GetPet["parameters"]["path"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<GetPet["parameters"]["query"]>().toEqualTypeOf<
      { includeOwner?: boolean } | undefined
    >();
    expectTypeOf<GetPet["responses"][200]["content"]["application/json"]>().toEqualTypeOf<{
      id: string;
      name: string;
      age?: number | null;
      active?: boolean;
      species?: "cat" | "dog";
    }>();
    expectTypeOf<
      GetPet["responses"][200]["content"]["application/json"]["id"]
    >().toEqualTypeOf<string>();
    expectTypeOf<GetPet["responses"][200]["headers"]["X-RateLimit"]>().toEqualTypeOf<
      number | undefined
    >();
    expectTypeOf<GetPet["responses"][404]["content"]>().toEqualTypeOf<undefined>();
    expectTypeOf<
      NonNullable<paths["/empty"]["post"]["requestBody"]>["content"]["*/*"]
    >().toEqualTypeOf<undefined>();
    const client = createClient<paths>();
    void client("/items/{ids}/{filter}", {
      method: "GET",
      params: { path: { ids: ["a", "b"], filter: { state: "new" } } },
    });
    void client("/items/{ids}/{filter}", {
      method: "GET",
      params: { path: { ids: ["a"], filter: { state: "new" } } },
      pathSerializer(path, params) {
        expectTypeOf(params.ids).toEqualTypeOf<string[]>();
        expectTypeOf(params.filter.state).toEqualTypeOf<string>();
        // @ts-expect-error no undeclared path parameter is available
        void params.missing;
        return path;
      },
      querySerializer(query) {
        expectTypeOf(query).toEqualTypeOf<Record<string, never>>();
        return "";
      },
    });
    void client("/items/{ids}/{filter}", {
      method: "GET",
      // @ts-expect-error the array path parameter requires string items
      params: { path: { ids: [1], filter: { state: "new" } } },
    });
    expectTypeOf(
      client("/pets/{id}", { method: "GET", params: { path: { id: "1" } } }),
    ).toMatchTypeOf<Promise<unknown>>();
    const textResult = client("/pets/{id}", { method: "GET", params: { path: { id: "1" } } });
    expectTypeOf<Awaited<ReturnType<Awaited<typeof textResult>["text"]>>>().toEqualTypeOf<string>();
    void client("/pets/{id}", {
      method: "GET",
      params: { path: { id: "1" }, query: { includeOwner: true } },
      querySerializer(query) {
        return `include=${query.includeOwner}`;
      },
    });
    // @ts-expect-error path parameters are required
    void client("/pets/{id}", { method: "GET" });
    void client("/pets/{id}", {
      method: "GET",
      // @ts-expect-error query parameter must be boolean
      params: { path: { id: "1" }, query: { includeOwner: 1 } },
    });
    void client("/pets/{id}", {
      method: "GET",
      // @ts-expect-error undeclared query keys are rejected
      params: { path: { id: "1" }, query: { unexpected: true } },
    });
    void client("/pets/{id}", {
      method: "GET",
      // @ts-expect-error declared query keys do not permit additional keys
      params: { path: { id: "1" }, query: { includeOwner: true, unexpected: true } },
    });
    // @ts-expect-error undeclared path keys are rejected
    void client("/pets/{id}", { method: "GET", params: { path: { id: "1", other: "2" } } });
    const extraQuery = { includeOwner: true, extra: "bad" };
    // @ts-expect-error extra keys are rejected even through variables
    void client("/pets/{id}", { method: "GET", params: { path: { id: "1" }, query: extraQuery } });

    type DictionaryPaths = {
      "/search": { get: { parameters: { query?: Record<string, string> }; responses: {} } };
    };

    void createClient<DictionaryPaths>()("/search", {
      method: "GET",
      params: { query: { any: "value" } },
    });
  });
  it("applies default-property rules by schema context", () => {
    type Post = paths["/defaults"]["post"];

    expectTypeOf<NonNullable<Post["parameters"]["query"]>["filter"]>().toEqualTypeOf<
      { limit?: number } | undefined
    >();
    expectTypeOf<Post["requestBody"]["content"]["application/json"]>().toEqualTypeOf<{
      label?: string;
    }>();
    expectTypeOf<Post["responses"][200]["content"]["application/json"]>().toEqualTypeOf<{
      count?: number;
    }>();
  });
  it("preserves recursive schemas and webhook payloads", () => {
    expectTypeOf<EmptyPaths>().toEqualTypeOf<Record<string, never>>();
    expectTypeOf<AbsentComponents>().toEqualTypeOf<EmptyComponents>();
    expectTypeOf<EmptyComponents["schemas"]>().toEqualTypeOf<never>();
    expectTypeOf<components["schemas"]["EmptyInferred"]>().toEqualTypeOf<unknown>();
    expectTypeOf<components["schemas"]["EmptyExplicit"]>().toEqualTypeOf<Record<string, unknown>>();
    expectTypeOf<components["schemas"]["EmptyPatterns"]>().toEqualTypeOf<unknown>();
    expectTypeOf<components["schemas"]["EmptyDefs"]>().toEqualTypeOf<unknown>();
    expectTypeOf<components["schemas"]["AdditionalFalse"]>().toEqualTypeOf<unknown>();
    expectTypeOf<components["schemas"]["OpenDictionary"]>().toEqualTypeOf<
      Record<string, unknown>
    >();
    expectTypeOf<components["schemas"]["ClosedDictionary"]>().toEqualTypeOf<{ id: string }>();
    expectTypeOf<components["schemas"]["MixedDictionary"]>().toEqualTypeOf<
      Record<string, string | number>
    >();
    expectTypeOf<components["schemas"]["OpenObject"]>().toEqualTypeOf<
      { id: string } & Record<string, unknown>
    >();
    expectTypeOf<components["schemas"]["EmptyArrayConst"]>().toEqualTypeOf<never[]>();
    expectTypeOf<components["schemas"]["EmptyArrayEnum"]>().toEqualTypeOf<never[] | [1]>();
    expectTypeOf<components["schemas"]["EmptyEnum"]>().toEqualTypeOf<never>();
    expectTypeOf<components["schemas"]["EmptyNullableEnum"]>().toEqualTypeOf<never>();
    expectTypeOf<components["schemas"]["EmptyOpenEnum"]>().toBeNever();
    expectTypeOf<components["schemas"]["PreciseFloat"]>().toEqualTypeOf<
      1.0000000000000001 | -0.5 | 2.0 | 1e400
    >();
    expectTypeOf<components["schemas"]["CombinedNull"]>().toBeNever();
    expectTypeOf<components["schemas"]["CombinedNullAndAny"]>().toBeNever();
    expectTypeOf<components["schemas"]["CombinedFalse"]>().toBeNever();
    expectTypeOf<components["schemas"]["CombinedFalseAndAny"]>().toBeNever();
    expectTypeOf<components["schemas"]["CombinedTrue"]>().toEqualTypeOf<string>();
    expectTypeOf<keyof EmptyComponents>().toEqualTypeOf<
      "schemas" | "responses" | "parameters" | "requestBodies" | "headers" | "pathItems"
    >();
    const emptyClient = createClient<EmptyPaths>();
    // @ts-expect-error an empty paths object has no callable paths
    void emptyClient("/missing", { method: "GET" });
    expectTypeOf<components["schemas"]["Node"]["next"]>().toEqualTypeOf<
      components["schemas"]["Node"] | undefined
    >();
    expectTypeOf<components["schemas"]["UnderscoreReference"]>().toEqualTypeOf<string>();

    type AnchorNode = components["schemas"]["AnchoredNode"];

    expectTypeOf<AnchorNode["next"]>().toEqualTypeOf<AnchorNode | undefined>();
    expectTypeOf<components["schemas"]["AnchorReference"]>().toEqualTypeOf<AnchorNode>();

    type NestedNode = NonNullable<components["schemas"]["NestedBox"]["root"]>;

    expectTypeOf<keyof components["schemas"]["NestedBox"]>().toEqualTypeOf<"root">();
    expectTypeOf<NestedNode["child"]>().toEqualTypeOf<NestedNode | undefined>();
    expectTypeOf<components["schemas"]["NestedBox"]["root"]>().toEqualTypeOf<
      NestedNode | undefined
    >();
    expectTypeOf<components["schemas"]["NullableEnum"]>().toEqualTypeOf<"cat" | null>();
    expectTypeOf<components["schemas"]["NullableTypedEnum"]>().toEqualTypeOf<"cat" | "dog">();
    expectTypeOf<components["schemas"]["ClosedStringEnum"]>().toEqualTypeOf<"cat" | "dog">();
    expectTypeOf<components["schemas"]["OpenStringEnum"]>().toEqualTypeOf<"cat" | "dog">();
    expectTypeOf<"other">().not.toExtend<components["schemas"]["OpenStringEnum"]>();
    expectTypeOf<components["schemas"]["QuotedWords"]>().toEqualTypeOf<"don't" | "a,b" | 'can"t'>();
    expectTypeOf<components["schemas"]["TaggedWords"]>().toEqualTypeOf<
      "true" | "1.0" | "null" | "a,b" | ""
    >();
    expectTypeOf<components["schemas"]["EscapedWords"]>().toEqualTypeOf<"A" | "🐈" | "\u0085">();
    expectTypeOf<components["schemas"]["NumberEnum"]>().toEqualTypeOf<5 | 16 | 8 | 0.5 | 100>();
    expectTypeOf<components["schemas"]["LongEnum"]>().toEqualTypeOf<
      "red" | "orange" | "yellow" | "green" | "blue" | "purple" | "gray" | "猫"
    >();
    expectTypeOf<components["schemas"]["LongChoice"]>().toEqualTypeOf<
      "a" | "b" | "c" | "d" | "e" | "f" | "g" | { last: boolean }
    >();
    expectTypeOf<components["schemas"]["CombinedPrimitives"]>().toBeNever();
    expectTypeOf<components["schemas"]["CombinedAllOf"]>().toBeNever();
    const combined: components["schemas"]["CombinedObjects"] = { a: 1, marker: "yes" };
    // @ts-expect-error object composition requires the oneOf branch
    const incomplete: components["schemas"]["CombinedObjects"] = { a: 1 };
    void [combined, incomplete];
    expectTypeOf<components["schemas"]["NestedEnum"]>().toEqualTypeOf<["cat", 1] | ["dog", 2]>();
    expectTypeOf<components["schemas"]["MultilineEnum"]>().toEqualTypeOf<
      "red" | "blue" | "green"
    >();
    expectTypeOf<components["schemas"]["PlainLines"]>().toEqualTypeOf<
      "this is a longer value" | "another value"
    >();
    expectTypeOf<components["schemas"]["MultilineQuoted"]>().toEqualTypeOf<
      "hello world" | "joinedwords"
    >();
    expectTypeOf<
      webhooks["pet.created"]["post"]["requestBody"]["content"]["application/json"]
    >().toEqualTypeOf<{ id: string }>();
  });
  it("resolves recursive and transitive external references", () => {
    type UserWithDefs =
      ExternalPaths["/user-with-definitions"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Extract<keyof UserWithDefs, "$defs">>().toBeNever();
    expectTypeOf<UserWithDefs["large"]>().toEqualTypeOf<9007199254740993 | -9007199254740993>();

    type Augmented =
      ExternalPaths["/augmented-user"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Augmented["id"]>().toEqualTypeOf<number>();
    expectTypeOf<Augmented["active"]>().toEqualTypeOf<boolean>();
    const augmented: Augmented = { id: 1, active: true };
    // @ts-expect-error the sibling property is required
    const missingActive: Augmented = { id: 1 };
    void [augmented, missingActive];

    type Tags =
      ExternalPaths["/restricted-tags"]["get"]["responses"][200]["content"]["application/json"];

    const tags: Tags = ["red"];
    // @ts-expect-error sibling items restrict the external array schema
    const invalidTags: Tags = ["green"];

    type NullableTags =
      ExternalPaths["/nullable-tags"]["get"]["responses"][200]["content"]["application/json"];

    const nullableTags: NullableTags = null;
    const validNullableTags: NullableTags = ["blue"];
    // @ts-expect-error the array branch still excludes green
    const invalidNullableTags: NullableTags = ["green"];

    type ComposedTags =
      ExternalPaths["/composed-tags"]["get"]["responses"][200]["content"]["application/json"];

    const composedTags: ComposedTags = null;
    const validComposedTags: ComposedTags = ["red"];
    // @ts-expect-error the composed array branch excludes green
    const invalidComposedTags: ComposedTags = ["green"];

    type ArrayOrObject =
      ExternalPaths["/array-or-object"]["get"]["responses"][200]["content"]["application/json"];

    const object: ArrayOrObject = { id: "1" };
    const array: ArrayOrObject = ["red"];
    const empty: ArrayOrObject = null;
    // @ts-expect-error the object branch requires id
    const noId: ArrayOrObject = {};
    // @ts-expect-error the array branch excludes green
    const badArray: ArrayOrObject = ["green"];
    const response = createClient<ExternalPaths>()("/array-or-object", { method: "GET" });
    expectTypeOf<Json<typeof response>>().toEqualTypeOf<ArrayOrObject>();
    void [
      tags,
      invalidTags,
      nullableTags,
      validNullableTags,
      invalidNullableTags,
      composedTags,
      validComposedTags,
      invalidComposedTags,
      object,
      array,
      empty,
      noId,
      badArray,
    ];
    expectTypeOf<keyof ExternalPaths>().toEqualTypeOf<
      | "/categories"
      | "/animal"
      | "/user-with-definitions"
      | "/augmented-user"
      | "/restricted-tags"
      | "/nullable-tags"
      | "/composed-tags"
      | "/array-or-object"
    >();
    expectTypeOf<keyof ExternalPaths["/categories"]["get"]["responses"]>().toEqualTypeOf<200>();

    type Category =
      ExternalPaths["/categories"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Category["name"]>().toEqualTypeOf<string>();
    expectTypeOf<Category["children"]>().toEqualTypeOf<Category[] | undefined>();
    expectTypeOf<NonNullable<Category["owner"]>["id"]>().toEqualTypeOf<number>();

    type Animal = ExternalPaths["/animal"]["get"]["responses"][200]["content"]["application/json"];

    expectTypeOf<Animal["kind"]>().toEqualTypeOf<"feline" | "canine">();
    expectTypeOf<Extract<Animal, { kind: "feline" }>["lives"]>().toEqualTypeOf<number>();
    expectTypeOf<Extract<Animal, { kind: "canine" }>["barks"]>().toEqualTypeOf<boolean>();
  });
  it("resolves cycles across external documents", () => {
    type A = CyclicPaths["/graph"]["get"]["responses"][200]["content"]["application/json"];

    type B = NonNullable<A["next"]>;

    expectTypeOf<A["id"]>().toEqualTypeOf<string>();
    expectTypeOf<B["count"]>().toEqualTypeOf<number>();
    expectTypeOf<B["next"]>().toEqualTypeOf<A | undefined>();
    const graph: A = { id: "a", next: { count: 1, next: { id: "again" } } };
    // @ts-expect-error the second document requires a numeric count
    const invalid: A = { id: "a", next: { count: "one" } };
    void [graph, invalid];
  });
  it("narrows oneOf variants by discriminator mappings", () => {
    type Animal = components["schemas"]["Animal"];

    expectTypeOf<Animal["kind"]>().toEqualTypeOf<"feline" | "puppy" | "canine">();
    expectTypeOf<Extract<Animal, { kind: "feline" }>["lives"]>().toEqualTypeOf<number>();
    expectTypeOf<Extract<Animal, { kind: "puppy" }>["barks"]>().toEqualTypeOf<boolean>();
    const dog: Animal = { kind: "canine", barks: true };
    // @ts-expect-error feline values require cat properties
    const bad: Animal = { kind: "feline", barks: true };
    void [dog, bad];
  });
  it("narrows discriminator variants referenced by anchors", () => {
    type Animal = components["schemas"]["AnchoredAnimal"];

    expectTypeOf<Animal["kind"]>().toEqualTypeOf<"feline" | "canine" | "kitty">();
    expectTypeOf<Extract<Animal, { kind: "feline" }>["lives"]>().toEqualTypeOf<number>();
    expectTypeOf<Extract<Animal, { kind: "canine" }>["barks"]>().toEqualTypeOf<boolean>();
    // @ts-expect-error the feline variant requires cat properties
    const invalid: Animal = { kind: "feline", barks: true };
    void invalid;
  });
  it("narrows anyOf variants using implicit discriminator names", () => {
    type Animal = components["schemas"]["AnimalAny"];

    expectTypeOf<Animal["kind"]>().toEqualTypeOf<"Cat" | "Dog">();
    expectTypeOf<Extract<Animal, { kind: "Cat" }>["lives"]>().toEqualTypeOf<number>();
    expectTypeOf<Extract<Animal, { kind: "Dog" }>["barks"]>().toEqualTypeOf<boolean>();
    // @ts-expect-error Cat variants do not accept Dog properties
    const wrong: Animal = { kind: "Cat", barks: true };
    void wrong;
  });
  it("matches equivalent encoded discriminator pointers", () => {
    type Encoded = components["schemas"]["EncodedAnimal"];

    expectTypeOf<Encoded["kind"]>().toEqualTypeOf<"feline">();
    expectTypeOf<Encoded["lives"]>().toEqualTypeOf<number>();
  });
  it("narrows exact, range and default responses by status and ok", async () => {
    const client = createClient<DefaultPaths>();
    const fallback = await client("/fallback", { method: "GET" });
    expectTypeOf(await fallback.json()).toEqualTypeOf<string>();
    if (fallback.ok) {
      expectTypeOf(await fallback.json()).toEqualTypeOf<string>();
    } else {
      expectTypeOf(await fallback.json()).toEqualTypeOf<string>();
    }
    const mixed = await client("/mixed", { method: "GET" });
    if (mixed.status === 200) {
      expectTypeOf(await mixed.json()).toEqualTypeOf<number>();
    }
    if (mixed.status === 201) {
      expectTypeOf(await mixed.json()).toEqualTypeOf<string>();
    }
    if (!mixed.ok) {
      expectTypeOf(await mixed.json()).toEqualTypeOf<string>();
    }
    const range = await client("/range", { method: "GET" });
    if (range.ok) {
      expectTypeOf(await range.json()).toEqualTypeOf<boolean>();
    } else {
      expectTypeOf(await range.json()).toEqualTypeOf<string>();
    }
    if (range.status === 204) {
      expectTypeOf(await range.json()).toBeNever();
    }
    const noContent = await client("/no-content", { method: "GET" });
    expectTypeOf(await noContent.json()).toBeNever();
    const representations = await client("/representations", { method: "GET" });
    if (representations.ok) {
      expectTypeOf(await representations.json()).toEqualTypeOf<string | { code: number }>();
    } else {
      expectTypeOf(await representations.json()).toEqualTypeOf<number | boolean>();
    }
    expectTypeOf(await representations.text()).toEqualTypeOf<string>();
    expectTypeOf(representations.body).toEqualTypeOf<Response["body"]>();
  });
  it("accepts each declared request media type", () => {
    const client = createClient<BodyPaths>();
    void client("/messages", { method: "POST", body: { message: "hello" } });
    void client("/messages", {
      method: "POST",
      headers: { "content-type": "text/plain" },
      body: "hello",
    });
    // @ts-expect-error a number matches neither declared media type
    void client("/messages", { method: "POST", body: 42 });
  });
  it("uses boolean schemas and unspecified media schemas", () => {
    type Post = BodyPaths["/boolean-schemas"]["post"];

    expectTypeOf<Post["requestBody"]["content"]["application/json"]>().toEqualTypeOf<unknown>();
    expectTypeOf<Post["responses"][200]["content"]["application/json"]>().toEqualTypeOf<unknown>();
    expectTypeOf<Post["responses"][400]["content"]["application/json"]>().toEqualTypeOf<never>();
    expectTypeOf<
      Post["responses"][415]["content"]["application/octet-stream"]
    >().toEqualTypeOf<unknown>();
    void createClient<BodyPaths>()("/boolean-schemas", {
      method: "POST",
      body: { arbitrary: ["value"] },
    });
  });
  it("preserves body and response types through component references", () => {
    type Post = BodyPaths["/referenced"]["post"];

    expectTypeOf<Post["requestBody"]>().toEqualTypeOf<BodyComponents["requestBodies"]["Message"]>();
    expectTypeOf<Post["responses"][200]>().toEqualTypeOf<BodyComponents["responses"]["Receipt"]>();
    expectTypeOf<Post["requestBody"]["content"]["application/json"]>().toEqualTypeOf<{
      message?: string;
    }>();
    expectTypeOf<Post["responses"][200]["content"]["application/json"]>().toEqualTypeOf<{
      accepted?: boolean;
    }>();
    const client = createClient<BodyPaths>();
    void client("/referenced", { method: "POST", body: {} });
    // @ts-expect-error the referenced request body is required
    void client("/referenced", { method: "POST" });
  });
  it("applies parent required keys to allOf properties", () => {
    type Combined = components["schemas"]["RequiredComposition"];

    expectTypeOf<Combined["id"]>().toEqualTypeOf<string>();
    expectTypeOf<Combined["label"]>().toEqualTypeOf<string | undefined>();
    expectTypeOf<Combined["local"]>().toEqualTypeOf<boolean>();
    expectTypeOf<Combined["own"]>().toEqualTypeOf<number>();
    const valid: Combined = { id: "id", local: true, own: 1 };
    // @ts-expect-error the referenced id is required by the parent
    const missing: Combined = { local: true, own: 1 };
    void [valid, missing];
  });
  it("applies required keys through nested allOf references", () => {
    type Nested = components["schemas"]["NestedRequired"];

    expectTypeOf<Nested["id"]>().toEqualTypeOf<string>();
    expectTypeOf<Nested["label"]>().toEqualTypeOf<string | undefined>();
    const valid: Nested = { id: "1" };
    // @ts-expect-error id is required even through the intermediate reference
    const invalid: Nested = {};
    void [valid, invalid];
  });
  it("applies required alongside a schema reference", () => {
    type Referenced = components["schemas"]["RequiredReference"];

    expectTypeOf<Referenced["id"]>().toEqualTypeOf<string>();
    expectTypeOf<Referenced["label"]>().toEqualTypeOf<string | undefined>();
    expectTypeOf<Referenced["extra"]>().toEqualTypeOf<boolean>();
    // @ts-expect-error id is required by the reference sibling
    const missing: Referenced = {};
    void missing;
  });
  it("keeps definitions beside schema references out of payload types", () => {
    type Reference = components["schemas"]["ReferenceWithDefs"];

    type RequiredReference = components["schemas"]["RequiredReferenceWithDefs"];

    expectTypeOf<Extract<keyof Reference, "$defs">>().toBeNever();
    expectTypeOf<Extract<keyof RequiredReference, "$defs">>().toBeNever();
    const reference: Reference = {};
    const required: RequiredReference = { id: "a" };
    expectTypeOf<RequiredReference["id"]>().toEqualTypeOf<string>();
    // @ts-expect-error the referenced id is required
    const missing: RequiredReference = {};
    void [reference, required, missing];
  });
  it("applies array constraints beside references to array schemas", () => {
    type Restricted = components["schemas"]["RestrictedList"];

    type Tuple = components["schemas"]["RestrictedTuple"];

    const allowed: Restricted = ["red", "blue"];
    // @ts-expect-error the sibling items schema excludes green
    const rejected: Restricted = ["green"];
    const tuple: Tuple = ["red"];
    // @ts-expect-error the first tuple item is restricted to red
    const badTuple: Tuple = ["blue"];

    type Nullable = components["schemas"]["RestrictedNullableList"];

    type Mixed = components["schemas"]["RestrictedStringOrList"];

    const nullable: Nullable = null;
    const nullableArray: Nullable = ["red"];
    const mixed: Mixed = "other";
    const mixedArray: Mixed = ["blue"];
    // @ts-expect-error the array branch is still restricted
    const invalidNullable: Nullable = ["green"];
    // @ts-expect-error the array branch is still restricted
    const invalidMixed: Mixed = ["green"];

    type Composed = components["schemas"]["RestrictedComposedList"];

    type WithChoice = components["schemas"]["RestrictedArrayWithChoice"];

    const composedNull: Composed = null;
    const composedString: Composed = "other";
    const composedArray: Composed = ["red"];
    const choiceBoolean: WithChoice = true;
    const choiceArray: WithChoice = ["blue"];
    // @ts-expect-error the composed array branch excludes green
    const badComposed: Composed = ["green"];
    // @ts-expect-error array restrictions do not remove the boolean branch
    const badChoice: WithChoice = ["green"];

    type WithRequired = components["schemas"]["RestrictedComposedWithRequired"];

    const requiredNull: WithRequired = null;
    const requiredString: WithRequired = "other";
    const requiredArray: WithRequired = ["red"];
    // @ts-expect-error the array branch still excludes green
    const requiredInvalidArray: WithRequired = ["green"];

    type ArrayOrObject = components["schemas"]["RequiredArrayOrObject"];

    const objectVariant: ArrayOrObject = { id: "1" };
    const arrayVariant: ArrayOrObject = ["blue"];
    const nullVariant: ArrayOrObject = null;
    // @ts-expect-error required applies to the object branch
    const missingId: ArrayOrObject = {};
    // @ts-expect-error items applies to the array branch
    const badArray: ArrayOrObject = ["green"];
    expectTypeOf<components["schemas"]["ObjectWithItems"]>().toEqualTypeOf<
      components["schemas"]["Base"]
    >();
    void [
      allowed,
      rejected,
      tuple,
      badTuple,
      nullable,
      nullableArray,
      mixed,
      mixedArray,
      invalidNullable,
      invalidMixed,
      composedNull,
      composedString,
      composedArray,
      choiceBoolean,
      choiceArray,
      badComposed,
      badChoice,
      requiredNull,
      requiredString,
      requiredArray,
      requiredInvalidArray,
      objectVariant,
      arrayVariant,
      nullVariant,
      missingId,
      badArray,
    ];
  });
});
