import { expectTypeOf, test } from "vite-plus/test";
import type * as Pets from "../snapshots/types/pets.yaml.snap.ts";
import type * as RequestBodies from "../snapshots/types/request-bodies.yaml.snap.ts";
import type * as SchemaCombinations from "../snapshots/types/schema-combinations.yaml.snap.ts";
import type * as CompositionCases from "../snapshots/types/composition-cases.yaml.snap.ts";
import type * as SchemaMatrix from "../snapshots/types/schema-matrix.yaml.snap.ts";
import type * as YamlFeatures from "../snapshots/types/yaml-features.yaml.snap.ts";
import type * as FlowRoot from "../snapshots/types/flow-root.yaml.snap.ts";
import type * as Webhooks from "../snapshots/types/webhooks.yaml.snap.ts";
import type * as HeaderParameters from "../snapshots/types/header-parameters.yaml.snap.ts";
import type * as LargeIntegers from "../snapshots/types/large-integers.yaml.snap.ts";
import type * as EmptyComponents from "../snapshots/types/empty-components.yaml.snap.ts";
import type * as DefaultResponses from "../snapshots/types/default-responses.yaml.snap.ts";
import type * as EnumResponses from "../snapshots/types/enum-responses.yaml.snap.ts";
import type * as OperationMatrix from "../snapshots/types/operation-matrix.yaml.snap.ts";
import type * as ParameterCases from "../snapshots/types/parameter-cases.yaml.snap.ts";
import type * as TabSeparators from "../snapshots/types/tab-separators.yaml.snap.ts";
import type * as OpenApi31 from "../snapshots/types/openapi-31.yaml.snap.ts";
import type * as YamlEdgeCases from "../snapshots/types/yaml-edge-cases.yaml.snap.ts";
import type * as DiscriminatorSharing from "../snapshots/types/discriminator-sharing.yaml.snap.ts";
import type * as DiscriminatorInheritance from "../snapshots/types/discriminator-inheritance.yaml.snap.ts";
import type * as LiteralComposition from "../snapshots/types/literal-composition.yaml.snap.ts";

type Keys<T> = [T] extends [never] ? never : keyof T;

type PresentKeys<T> = {
  [K in keyof T]-?: [NonNullable<T[K]>] extends [never] ? never : K;
}[keyof T];

type RequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];

test("pets exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<Pets.paths>>().toEqualTypeOf<
    | "/inherited/{toString}"
    | "/reference/{id}"
    | "/override/{id}"
    | "/items/{ids}/{filter}"
    | "/pets/{id}"
    | "/empty"
    | "/ping"
    | "/defaults"
  >();
  expectTypeOf<PresentKeys<Pets.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Pets.components["schemas"]>>().toEqualTypeOf<"Pet">();
  expectTypeOf<Keys<Pets.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Pets.components["parameters"]>>().toEqualTypeOf<
    "SharedPage" | "RequiredPage"
  >();
  expectTypeOf<Keys<Pets.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Pets.components["headers"]>>().toEqualTypeOf<"RateLimit">();
  expectTypeOf<Keys<Pets.components["pathItems"]>>().toEqualTypeOf<"SharedItem">();
  expectTypeOf<
    Exclude<PresentKeys<Pets.paths["/inherited/{toString}"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"toString">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"toString">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/inherited/{toString}"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/inherited/{toString}"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/inherited/{toString}"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/inherited/{toString}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/inherited/{toString}"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof Pets.paths["/inherited/{toString}"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof Pets.paths["/inherited/{toString}"]["get"]["responses"]
  >().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<
      NonNullable<Pets.paths["/inherited/{toString}"]["get"]["responses"][204]["content"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<Exclude<PresentKeys<Pets.paths["/reference/{id}"]>, "parameters">>().toEqualTypeOf<
    "get" | "post"
  >();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof Pets.paths["/reference/{id}"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof Pets.paths["/reference/{id}"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/reference/{id}"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/reference/{id}"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof Pets.paths["/reference/{id}"]["post"], "requestBody">>().toBeNever();
  expectTypeOf<keyof Pets.paths["/reference/{id}"]["post"]["responses"]>().toEqualTypeOf<201>();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/reference/{id}"]["post"]["responses"][201]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<Exclude<PresentKeys<Pets.paths["/override/{id}"]>, "parameters">>().toEqualTypeOf<
    "get" | "delete"
  >();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"page">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"page">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<"page">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof Pets.paths["/override/{id}"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof Pets.paths["/override/{id}"]["get"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/override/{id}"]["get"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["delete"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["query"]>>
  >().toEqualTypeOf<"page">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["delete"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["header"]>>
  >().toEqualTypeOf<"page">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["delete"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/override/{id}"]["delete"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/override/{id}"]["delete"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof Pets.paths["/override/{id}"]["delete"], "requestBody">>().toBeNever();
  expectTypeOf<keyof Pets.paths["/override/{id}"]["delete"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/override/{id}"]["delete"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<Pets.paths["/items/{ids}/{filter}"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"ids" | "filter">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"ids" | "filter">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/items/{ids}/{filter}"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof Pets.paths["/items/{ids}/{filter}"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof Pets.paths["/items/{ids}/{filter}"]["get"]["responses"]
  >().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<
      NonNullable<Pets.paths["/items/{ids}/{filter}"]["get"]["responses"][204]["content"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<Pets.paths["/pets/{id}"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<Pets.paths["/pets/{id}"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"includeOwner">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/pets/{id}"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/pets/{id}"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/pets/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/pets/{id}"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof Pets.paths["/pets/{id}"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof Pets.paths["/pets/{id}"]["get"]["responses"]>().toEqualTypeOf<200 | 404>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/pets/{id}"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/pets/{id}"]["get"]["responses"][404]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<Exclude<PresentKeys<Pets.paths["/empty"]>, "parameters">>().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/empty"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/empty"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/empty"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/empty"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/empty"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/empty"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/empty"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<never>();
  expectTypeOf<keyof Pets.paths["/empty"]["post"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/empty"]["post"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<Exclude<PresentKeys<Pets.paths["/ping"]>, "parameters">>().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/ping"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/ping"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/ping"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/ping"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/ping"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof Pets.paths["/ping"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof Pets.paths["/ping"]["get"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<Pets.paths["/ping"]["get"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<Pets.paths["/defaults"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/defaults"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<"filter">();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/defaults"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/defaults"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Pets.paths["/defaults"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/defaults"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<Pets.paths["/defaults"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/defaults"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<keyof Pets.paths["/defaults"]["post"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<Pets.paths["/defaults"]["post"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("request-bodies exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<RequestBodies.paths>>().toEqualTypeOf<
    "/referenced" | "/boolean-schemas" | "/messages" | "/uploads"
  >();
  expectTypeOf<PresentKeys<RequestBodies.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<RequestBodies.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<RequestBodies.components["responses"]>>().toEqualTypeOf<"Receipt">();
  expectTypeOf<Keys<RequestBodies.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<RequestBodies.components["requestBodies"]>>().toEqualTypeOf<"Message">();
  expectTypeOf<Keys<RequestBodies.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<RequestBodies.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<RequestBodies.paths["/referenced"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/referenced"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/referenced"]["post"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/referenced"]["post"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/referenced"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/referenced"]["post"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/referenced"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/referenced"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    keyof RequestBodies.paths["/referenced"]["post"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/referenced"]["post"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<RequestBodies.paths["/boolean-schemas"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["query"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/boolean-schemas"]["post"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/boolean-schemas"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<keyof RequestBodies.paths["/boolean-schemas"]["post"]["responses"]>().toEqualTypeOf<
    200 | 400 | 415
  >();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["responses"][400]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/boolean-schemas"]["post"]["responses"][415]["content"]>>
  >().toEqualTypeOf<"application/octet-stream">();
  expectTypeOf<
    Exclude<PresentKeys<RequestBodies.paths["/messages"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/messages"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/messages"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/messages"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/messages"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/messages"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/messages"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/messages"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json" | "text/plain">();
  expectTypeOf<keyof RequestBodies.paths["/messages"]["post"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<RequestBodies.paths["/messages"]["post"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<RequestBodies.paths["/uploads"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/uploads"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/uploads"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/uploads"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<RequestBodies.paths["/uploads"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/uploads"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<RequestBodies.paths["/uploads"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"multipart/form-data">();
  expectTypeOf<keyof RequestBodies.paths["/uploads"]["post"]["responses"]>().toEqualTypeOf<
    201 | 400
  >();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["responses"][201]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<RequestBodies.paths["/uploads"]["post"]["responses"][400]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("schema-combinations exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<SchemaCombinations.paths>>().toEqualTypeOf<never>();
  expectTypeOf<PresentKeys<SchemaCombinations.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaCombinations.components["schemas"]>>().toEqualTypeOf<
    | "CombinedNull"
    | "CombinedNullAndAny"
    | "CombinedFalse"
    | "CombinedFalseAndAny"
    | "CombinedTrue"
    | "EmptyArrayConst"
    | "EmptyArrayEnum"
    | "EmptyEnum"
    | "EmptyNullableEnum"
    | "EmptyOpenEnum"
    | "OpenDictionary"
    | "ClosedDictionary"
    | "MixedDictionary"
    | "OpenObject"
  >();
  expectTypeOf<Keys<SchemaCombinations.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaCombinations.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaCombinations.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaCombinations.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaCombinations.components["pathItems"]>>().toEqualTypeOf<never>();
});

test("composition-cases exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<CompositionCases.paths>>().toEqualTypeOf<"/records">();
  expectTypeOf<PresentKeys<CompositionCases.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<CompositionCases.components["schemas"]>>().toEqualTypeOf<
    | "Base"
    | "ObjectAllOf"
    | "ObjectAnyOf"
    | "ObjectOneOf"
    | "EmptyPropertiesAllOf"
    | "EmptyPatternsAnyOf"
    | "EmptyDefsOneOf"
    | "InferredEmptyAllOf"
    | "PropertiesAllOf"
    | "DictionaryAllOf"
    | "TypedReference"
    | "EmptyPropertiesReference"
    | "NullableObjectAllOf"
    | "NullableObjectAnyOf"
    | "TypelessObjectChoice"
  >();
  expectTypeOf<Keys<CompositionCases.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<CompositionCases.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<CompositionCases.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<CompositionCases.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<CompositionCases.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<CompositionCases.paths["/records"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<CompositionCases.paths["/records"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<CompositionCases.paths["/records"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<CompositionCases.paths["/records"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<CompositionCases.paths["/records"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<CompositionCases.paths["/records"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof CompositionCases.paths["/records"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<keyof CompositionCases.paths["/records"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<CompositionCases.paths["/records"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("schema-matrix exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<SchemaMatrix.paths>>().toEqualTypeOf<never>();
  expectTypeOf<PresentKeys<SchemaMatrix.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaMatrix.components["schemas"]>>().toEqualTypeOf<
    | "Type_string"
    | "Nullable_string"
    | "Type_integer"
    | "Nullable_integer"
    | "Type_number"
    | "Nullable_number"
    | "Type_boolean"
    | "Nullable_boolean"
    | "Type_object"
    | "Nullable_object"
    | "Type_array"
    | "Nullable_array"
    | "Type_null"
    | "Anything"
    | "Nothing"
    | "Unspecified"
    | "InferredEmptyObject"
    | "ExplicitEmptyObject"
    | "ObjectOptional"
    | "ObjectRequired"
    | "ObjectReadonly"
    | "ObjectDefaults"
    | "DictionaryUnknown"
    | "DictionaryString"
    | "DictionaryClosed"
    | "PatternDictionary"
    | "StringArray"
    | "NestedArray"
    | "Tuple"
    | "ObjectArray"
    | "EnumString"
    | "EnumNullable"
    | "EnumBoolean"
    | "EnumObject"
    | "ConstArray"
    | "ConstObject"
    | "allOf_EnumString"
    | "allOf_EnumNumber"
    | "allOf_EnumBoolean"
    | "allOf_EnumReference"
    | "allOf_ConstString"
    | "allOf_ConstObject"
    | "allOf_ConstArray"
    | "allOf_Objects"
    | "allOf_Typed_Objects"
    | "allOf_Primitives"
    | "allOf_Typed_Primitives"
    | "allOf_Nullable"
    | "allOf_Typed_Nullable"
    | "allOf_References"
    | "allOf_Typed_References"
    | "allOf_RequiredReference"
    | "allOf_Properties"
    | "allOf_NullableString"
    | "allOf_Core_string_Objects"
    | "allOf_Core_string_Primitives"
    | "allOf_Core_string_References"
    | "allOf_Core_integer_Objects"
    | "allOf_Core_integer_Primitives"
    | "allOf_Core_integer_References"
    | "allOf_Core_boolean_Objects"
    | "allOf_Core_boolean_Primitives"
    | "allOf_Core_boolean_References"
    | "allOf_Core_array_Objects"
    | "allOf_Core_array_Primitives"
    | "allOf_Core_array_References"
    | "allOf_Nested_allOf"
    | "allOf_Nested_anyOf"
    | "allOf_Nested_oneOf"
    | "anyOf_EnumString"
    | "anyOf_EnumNumber"
    | "anyOf_EnumBoolean"
    | "anyOf_EnumReference"
    | "anyOf_ConstString"
    | "anyOf_ConstObject"
    | "anyOf_ConstArray"
    | "anyOf_Objects"
    | "anyOf_Typed_Objects"
    | "anyOf_Primitives"
    | "anyOf_Typed_Primitives"
    | "anyOf_Nullable"
    | "anyOf_Typed_Nullable"
    | "anyOf_References"
    | "anyOf_Typed_References"
    | "anyOf_RequiredReference"
    | "anyOf_Properties"
    | "anyOf_NullableString"
    | "anyOf_Core_string_Objects"
    | "anyOf_Core_string_Primitives"
    | "anyOf_Core_string_References"
    | "anyOf_Core_integer_Objects"
    | "anyOf_Core_integer_Primitives"
    | "anyOf_Core_integer_References"
    | "anyOf_Core_boolean_Objects"
    | "anyOf_Core_boolean_Primitives"
    | "anyOf_Core_boolean_References"
    | "anyOf_Core_array_Objects"
    | "anyOf_Core_array_Primitives"
    | "anyOf_Core_array_References"
    | "anyOf_Nested_allOf"
    | "anyOf_Nested_anyOf"
    | "anyOf_Nested_oneOf"
    | "oneOf_EnumString"
    | "oneOf_EnumNumber"
    | "oneOf_EnumBoolean"
    | "oneOf_EnumReference"
    | "oneOf_ConstString"
    | "oneOf_ConstObject"
    | "oneOf_ConstArray"
    | "oneOf_Objects"
    | "oneOf_Typed_Objects"
    | "oneOf_Primitives"
    | "oneOf_Typed_Primitives"
    | "oneOf_Nullable"
    | "oneOf_Typed_Nullable"
    | "oneOf_References"
    | "oneOf_Typed_References"
    | "oneOf_RequiredReference"
    | "oneOf_Properties"
    | "oneOf_NullableString"
    | "oneOf_Core_string_Objects"
    | "oneOf_Core_string_Primitives"
    | "oneOf_Core_string_References"
    | "oneOf_Core_integer_Objects"
    | "oneOf_Core_integer_Primitives"
    | "oneOf_Core_integer_References"
    | "oneOf_Core_boolean_Objects"
    | "oneOf_Core_boolean_Primitives"
    | "oneOf_Core_boolean_References"
    | "oneOf_Core_array_Objects"
    | "oneOf_Core_array_Primitives"
    | "oneOf_Core_array_References"
    | "oneOf_Nested_allOf"
    | "oneOf_Nested_anyOf"
    | "oneOf_Nested_oneOf"
  >();
  expectTypeOf<Keys<SchemaMatrix.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaMatrix.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaMatrix.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaMatrix.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<SchemaMatrix.components["pathItems"]>>().toEqualTypeOf<never>();
});

test("yaml-features exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<YamlFeatures.paths>>().toEqualTypeOf<"/search">();
  expectTypeOf<PresentKeys<YamlFeatures.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlFeatures.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlFeatures.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlFeatures.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlFeatures.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlFeatures.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlFeatures.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<YamlFeatures.paths["/search"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlFeatures.paths["/search"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"q" | "other">();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlFeatures.paths["/search"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlFeatures.paths["/search"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlFeatures.paths["/search"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlFeatures.paths["/search"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof YamlFeatures.paths["/search"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof YamlFeatures.paths["/search"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<YamlFeatures.paths["/search"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("flow-root exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<FlowRoot.paths>>().toEqualTypeOf<"/ping">();
  expectTypeOf<PresentKeys<FlowRoot.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<FlowRoot.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<FlowRoot.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<FlowRoot.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<FlowRoot.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<FlowRoot.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<FlowRoot.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<FlowRoot.paths["/ping"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<FlowRoot.paths["/ping"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<FlowRoot.paths["/ping"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<FlowRoot.paths["/ping"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<FlowRoot.paths["/ping"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<FlowRoot.paths["/ping"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof FlowRoot.paths["/ping"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof FlowRoot.paths["/ping"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<FlowRoot.paths["/ping"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("webhooks exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<Webhooks.paths>>().toEqualTypeOf<never>();
  expectTypeOf<PresentKeys<Webhooks.webhooks>>().toEqualTypeOf<"pet.created">();
  expectTypeOf<Keys<Webhooks.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Webhooks.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Webhooks.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Webhooks.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Webhooks.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<Webhooks.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<Webhooks.webhooks["pet.created"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Webhooks.webhooks["pet.created"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Webhooks.webhooks["pet.created"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Webhooks.webhooks["pet.created"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<Webhooks.webhooks["pet.created"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<Webhooks.webhooks["pet.created"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Webhooks.webhooks["pet.created"]["post"]["requestBody"]["content"]["application/json"]
  >().toEqualTypeOf<{ id: string }>();
  expectTypeOf<keyof Webhooks.webhooks["pet.created"]["post"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<Webhooks.webhooks["pet.created"]["post"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
});

test("header-parameters exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<HeaderParameters.paths>>().toEqualTypeOf<"/search">();
  expectTypeOf<PresentKeys<HeaderParameters.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<HeaderParameters.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<HeaderParameters.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<HeaderParameters.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<HeaderParameters.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<HeaderParameters.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<HeaderParameters.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<HeaderParameters.paths["/search"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<HeaderParameters.paths["/search"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<HeaderParameters.paths["/search"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<"X-Ids" | "X-Filter">();
  expectTypeOf<
    RequiredKeys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<"X-Ids">();
  expectTypeOf<
    {} extends Pick<HeaderParameters.paths["/search"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<HeaderParameters.paths["/search"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<HeaderParameters.paths["/search"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof HeaderParameters.paths["/search"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<keyof HeaderParameters.paths["/search"]["get"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<HeaderParameters.paths["/search"]["get"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
});

test("large-integers exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<LargeIntegers.paths>>().toEqualTypeOf<"/large">();
  expectTypeOf<PresentKeys<LargeIntegers.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LargeIntegers.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LargeIntegers.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LargeIntegers.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LargeIntegers.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LargeIntegers.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LargeIntegers.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<LargeIntegers.paths["/large"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LargeIntegers.paths["/large"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LargeIntegers.paths["/large"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LargeIntegers.paths["/large"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LargeIntegers.paths["/large"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LargeIntegers.paths["/large"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof LargeIntegers.paths["/large"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof LargeIntegers.paths["/large"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<LargeIntegers.paths["/large"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("empty-components exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<EmptyComponents.paths>>().toEqualTypeOf<never>();
  expectTypeOf<PresentKeys<EmptyComponents.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EmptyComponents.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EmptyComponents.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EmptyComponents.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EmptyComponents.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EmptyComponents.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EmptyComponents.components["pathItems"]>>().toEqualTypeOf<never>();
});

test("default-responses exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<DefaultResponses.paths>>().toEqualTypeOf<
    "/no-content" | "/representations" | "/fallback" | "/mixed" | "/range"
  >();
  expectTypeOf<PresentKeys<DefaultResponses.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DefaultResponses.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DefaultResponses.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DefaultResponses.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DefaultResponses.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DefaultResponses.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DefaultResponses.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<DefaultResponses.paths["/no-content"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/no-content"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/no-content"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/no-content"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/no-content"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DefaultResponses.paths["/no-content"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DefaultResponses.paths["/no-content"]["get"]["responses"]
  >().toEqualTypeOf<205>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/no-content"]["get"]["responses"][205]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DefaultResponses.paths["/representations"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["path"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/representations"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["query"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/representations"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/representations"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DefaultResponses.paths["/representations"]["get"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/representations"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DefaultResponses.paths["/representations"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DefaultResponses.paths["/representations"]["get"]["responses"]
  >().toEqualTypeOf<200 | 400>();
  expectTypeOf<
    Keys<
      NonNullable<DefaultResponses.paths["/representations"]["get"]["responses"][200]["content"]>
    >
  >().toEqualTypeOf<"application/json" | "application/vnd.example+json">();
  expectTypeOf<
    Keys<
      NonNullable<DefaultResponses.paths["/representations"]["get"]["responses"][400]["content"]>
    >
  >().toEqualTypeOf<"application/json" | "application/problem+json">();
  expectTypeOf<
    Exclude<PresentKeys<DefaultResponses.paths["/fallback"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/fallback"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/fallback"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/fallback"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/fallback"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DefaultResponses.paths["/fallback"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DefaultResponses.paths["/fallback"]["get"]["responses"]
  >().toEqualTypeOf<"default">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/fallback"]["get"]["responses"]["default"]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DefaultResponses.paths["/mixed"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/mixed"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/mixed"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/mixed"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/mixed"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof DefaultResponses.paths["/mixed"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof DefaultResponses.paths["/mixed"]["get"]["responses"]>().toEqualTypeOf<
    200 | "default"
  >();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/mixed"]["get"]["responses"]["default"]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DefaultResponses.paths["/range"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/range"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/range"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/range"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DefaultResponses.paths["/range"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DefaultResponses.paths["/range"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof DefaultResponses.paths["/range"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof DefaultResponses.paths["/range"]["get"]["responses"]>().toEqualTypeOf<
    "2XX" | "default"
  >();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/range"]["get"]["responses"]["2XX"]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<DefaultResponses.paths["/range"]["get"]["responses"]["default"]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("enum-responses exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<EnumResponses.paths>>().toEqualTypeOf<"/empty" | "/nullable">();
  expectTypeOf<PresentKeys<EnumResponses.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EnumResponses.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EnumResponses.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EnumResponses.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EnumResponses.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EnumResponses.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<EnumResponses.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<Exclude<PresentKeys<EnumResponses.paths["/empty"]>, "parameters">>().toEqualTypeOf<
    "get" | "post"
  >();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof EnumResponses.paths["/empty"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof EnumResponses.paths["/empty"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/empty"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/empty"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/empty"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<keyof EnumResponses.paths["/empty"]["post"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<EnumResponses.paths["/empty"]["post"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<EnumResponses.paths["/nullable"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/nullable"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/nullable"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/nullable"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<EnumResponses.paths["/nullable"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<EnumResponses.paths["/nullable"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof EnumResponses.paths["/nullable"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof EnumResponses.paths["/nullable"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<EnumResponses.paths["/nullable"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("operation-matrix exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<OperationMatrix.paths>>().toEqualTypeOf<"/records/{id}">();
  expectTypeOf<PresentKeys<OperationMatrix.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<OperationMatrix.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<OperationMatrix.components["responses"]>>().toEqualTypeOf<"Record">();
  expectTypeOf<Keys<OperationMatrix.components["parameters"]>>().toEqualTypeOf<"RecordId">();
  expectTypeOf<Keys<OperationMatrix.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<OperationMatrix.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<OperationMatrix.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<OperationMatrix.paths["/records/{id}"]>, "parameters">
  >().toEqualTypeOf<"get" | "delete">();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"version">();
  expectTypeOf<
    RequiredKeys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"version">();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<"version">();
  expectTypeOf<
    RequiredKeys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof OperationMatrix.paths["/records/{id}"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<keyof OperationMatrix.paths["/records/{id}"]["get"]["responses"]>().toEqualTypeOf<
    200 | 404
  >();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["get"]["responses"][404]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<
      NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["path"]>
    >
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["query"]>>
  >().toEqualTypeOf<"version">();
  expectTypeOf<
    RequiredKeys<
      NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["query"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OperationMatrix.paths["/records/{id}"]["delete"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof OperationMatrix.paths["/records/{id}"]["delete"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof OperationMatrix.paths["/records/{id}"]["delete"]["responses"]
  >().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<
      NonNullable<OperationMatrix.paths["/records/{id}"]["delete"]["responses"][204]["content"]>
    >
  >().toEqualTypeOf<never>();
});

test("parameter-cases exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<ParameterCases.paths>>().toEqualTypeOf<"/search/{id}">();
  expectTypeOf<PresentKeys<ParameterCases.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<ParameterCases.components["schemas"]>>().toEqualTypeOf<"Result" | "Problem">();
  expectTypeOf<Keys<ParameterCases.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<ParameterCases.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<ParameterCases.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<ParameterCases.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<ParameterCases.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<ParameterCases.paths["/search/{id}"]>, "parameters">
  >().toEqualTypeOf<"get" | "post">();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"mode" | "limit" | "active" | "tags">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"mode">();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<"X-Request-ID">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<"X-Request-ID">();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<"token" | "session">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<"token">();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Extract<keyof ParameterCases.paths["/search/{id}"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<keyof ParameterCases.paths["/search/{id}"]["get"]["responses"]>().toEqualTypeOf<
    200 | 400 | "default"
  >();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["get"]["responses"][400]["content"]>>
  >().toEqualTypeOf<"application/problem+json">();
  expectTypeOf<
    PresentKeys<
      NonNullable<ParameterCases.paths["/search/{id}"]["get"]["responses"]["default"]["content"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["post"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<"mode">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["post"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["post"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<"token">();
  expectTypeOf<
    RequiredKeys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<"token">();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["post"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    {} extends Pick<ParameterCases.paths["/search/{id}"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<keyof ParameterCases.paths["/search/{id}"]["post"]["responses"]>().toEqualTypeOf<
    201 | 204
  >();
  expectTypeOf<
    Keys<NonNullable<ParameterCases.paths["/search/{id}"]["post"]["responses"][201]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    PresentKeys<
      NonNullable<ParameterCases.paths["/search/{id}"]["post"]["responses"][204]["content"]>
    >
  >().toEqualTypeOf<never>();
});

test("tab-separators exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<TabSeparators.paths>>().toEqualTypeOf<"/tabs">();
  expectTypeOf<PresentKeys<TabSeparators.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<TabSeparators.components["schemas"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<TabSeparators.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<TabSeparators.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<TabSeparators.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<TabSeparators.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<TabSeparators.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<TabSeparators.paths["/tabs"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<TabSeparators.paths["/tabs"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<TabSeparators.paths["/tabs"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<TabSeparators.paths["/tabs"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<TabSeparators.paths["/tabs"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<TabSeparators.paths["/tabs"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof TabSeparators.paths["/tabs"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof TabSeparators.paths["/tabs"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<TabSeparators.paths["/tabs"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("openapi-31 exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<OpenApi31.paths>>().toEqualTypeOf<"/entries/{id}">();
  expectTypeOf<PresentKeys<OpenApi31.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<OpenApi31.components["schemas"]>>().toEqualTypeOf<
    | "NullableString"
    | "NullableEnum"
    | "NullableArray"
    | "Entry"
    | "Extended"
    | "Pet"
    | "Cat"
    | "Dog"
  >();
  expectTypeOf<Keys<OpenApi31.components["responses"]>>().toEqualTypeOf<"Entry">();
  expectTypeOf<Keys<OpenApi31.components["parameters"]>>().toEqualTypeOf<"Filter">();
  expectTypeOf<Keys<OpenApi31.components["requestBodies"]>>().toEqualTypeOf<"Entry">();
  expectTypeOf<Keys<OpenApi31.components["headers"]>>().toEqualTypeOf<"Count">();
  expectTypeOf<Keys<OpenApi31.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<OpenApi31.paths["/entries/{id}"]>, "parameters">
  >().toEqualTypeOf<"get" | "post">();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"filter">();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof OpenApi31.paths["/entries/{id}"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof OpenApi31.paths["/entries/{id}"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<"id">();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["post"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["post"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["post"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["post"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<OpenApi31.paths["/entries/{id}"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<keyof OpenApi31.paths["/entries/{id}"]["post"]["responses"]>().toEqualTypeOf<204>();
  expectTypeOf<
    PresentKeys<NonNullable<OpenApi31.paths["/entries/{id}"]["post"]["responses"][204]["content"]>>
  >().toEqualTypeOf<never>();
});

test("yaml-edge-cases exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<YamlEdgeCases.paths>>().toEqualTypeOf<"/quotes">();
  expectTypeOf<PresentKeys<YamlEdgeCases.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlEdgeCases.components["schemas"]>>().toEqualTypeOf<
    "QuotedRecord" | "MultiFlow"
  >();
  expectTypeOf<Keys<YamlEdgeCases.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlEdgeCases.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlEdgeCases.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlEdgeCases.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<YamlEdgeCases.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<YamlEdgeCases.paths["/quotes"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlEdgeCases.paths["/quotes"]["get"]["parameters"], "path"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlEdgeCases.paths["/quotes"]["get"]["parameters"], "query"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlEdgeCases.paths["/quotes"]["get"]["parameters"], "header"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<YamlEdgeCases.paths["/quotes"]["get"]["parameters"], "cookie"> ? true : false
  >().toEqualTypeOf<true>();
  expectTypeOf<Extract<keyof YamlEdgeCases.paths["/quotes"]["get"], "requestBody">>().toBeNever();
  expectTypeOf<keyof YamlEdgeCases.paths["/quotes"]["get"]["responses"]>().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<YamlEdgeCases.paths["/quotes"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("discriminator-sharing exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<DiscriminatorSharing.paths>>().toEqualTypeOf<
    "/accounts" | "/public" | "/archives" | "/content" | "/optional" | "/scalar"
  >();
  expectTypeOf<PresentKeys<DiscriminatorSharing.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorSharing.components["schemas"]>>().toEqualTypeOf<
    | "Account"
    | "Public"
    | "Private"
    | "Archive"
    | "Directory"
    | "File"
    | "Content"
    | "NullableRecord"
    | "Optional"
    | "Text"
    | "ScalarOrRecord"
    | "ExampleData"
  >();
  expectTypeOf<Keys<DiscriminatorSharing.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorSharing.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorSharing.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorSharing.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorSharing.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorSharing.paths["/accounts"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/accounts"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorSharing.paths["/accounts"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorSharing.paths["/accounts"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/accounts"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorSharing.paths["/public"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/public"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/public"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/public"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/public"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorSharing.paths["/public"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorSharing.paths["/public"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/public"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorSharing.paths["/archives"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/archives"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/archives"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/archives"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/archives"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorSharing.paths["/archives"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorSharing.paths["/archives"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/archives"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorSharing.paths["/content"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/content"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/content"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/content"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/content"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorSharing.paths["/content"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorSharing.paths["/content"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/content"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorSharing.paths["/optional"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/optional"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/optional"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/optional"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/optional"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorSharing.paths["/optional"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorSharing.paths["/optional"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/optional"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorSharing.paths["/scalar"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorSharing.paths["/scalar"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorSharing.paths["/scalar"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorSharing.paths["/scalar"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorSharing.paths["/scalar"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("discriminator-inheritance exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<DiscriminatorInheritance.paths>>().toEqualTypeOf<
    "/animals" | "/kitten" | "/inline"
  >();
  expectTypeOf<PresentKeys<DiscriminatorInheritance.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorInheritance.components["schemas"]>>().toEqualTypeOf<
    "Animal" | "Cat" | "Dog" | "Kitten" | "InlineDerived" | "RequiredDerived" | "OptionalBase"
  >();
  expectTypeOf<Keys<DiscriminatorInheritance.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorInheritance.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorInheritance.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorInheritance.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<DiscriminatorInheritance.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorInheritance.paths["/animals"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["path"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["query"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/animals"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorInheritance.paths["/animals"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorInheritance.paths["/animals"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<
      NonNullable<DiscriminatorInheritance.paths["/animals"]["get"]["responses"][200]["content"]>
    >
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorInheritance.paths["/kitten"]>, "parameters">
  >().toEqualTypeOf<"post">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["path"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["query"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/kitten"]["post"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/kitten"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    keyof DiscriminatorInheritance.paths["/kitten"]["post"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<
      NonNullable<DiscriminatorInheritance.paths["/kitten"]["post"]["responses"][200]["content"]>
    >
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Exclude<PresentKeys<DiscriminatorInheritance.paths["/inline"]>, "parameters">
  >().toEqualTypeOf<"get">();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["path"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["query"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["header"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<
      NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"]["cookie"]>
    >
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<DiscriminatorInheritance.paths["/inline"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof DiscriminatorInheritance.paths["/inline"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof DiscriminatorInheritance.paths["/inline"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<DiscriminatorInheritance.paths["/inline"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});

test("literal-composition exposes all declared roots, operations and parameter requirements", () => {
  expectTypeOf<PresentKeys<LiteralComposition.paths>>().toEqualTypeOf<"/literal">();
  expectTypeOf<PresentKeys<LiteralComposition.webhooks>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LiteralComposition.components["schemas"]>>().toEqualTypeOf<
    | "EnumAnyOf"
    | "EnumAllOf"
    | "EnumOneOf"
    | "ConstString"
    | "ConstObject"
    | "ConstArray"
    | "EmptyString"
    | "NullableEmptyString"
    | "ImpossibleString"
    | "ShortString"
    | "StringOrNumber"
    | "EmptyStringOrNumber"
    | "UntypedLength"
    | "EmptyLiteralFromEnum"
    | "ImpossibleConst"
    | "EmptyIntersection"
    | "EmptyReferenceIntersection"
    | "ExclusiveEmpty"
    | "EmptyOrMode"
  >();
  expectTypeOf<Keys<LiteralComposition.components["responses"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LiteralComposition.components["parameters"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LiteralComposition.components["requestBodies"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LiteralComposition.components["headers"]>>().toEqualTypeOf<never>();
  expectTypeOf<Keys<LiteralComposition.components["pathItems"]>>().toEqualTypeOf<never>();
  expectTypeOf<
    Exclude<PresentKeys<LiteralComposition.paths["/literal"]>, "parameters">
  >().toEqualTypeOf<"get" | "post">();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["get"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"mode">();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["query"]>>
  >().toEqualTypeOf<"mode">();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["get"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["get"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["get"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["get"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Extract<keyof LiteralComposition.paths["/literal"]["get"], "requestBody">
  >().toBeNever();
  expectTypeOf<
    keyof LiteralComposition.paths["/literal"]["get"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["get"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["path"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["post"]["parameters"], "path">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["query"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["post"]["parameters"], "query">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["header"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["post"]["parameters"], "header">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    RequiredKeys<NonNullable<LiteralComposition.paths["/literal"]["post"]["parameters"]["cookie"]>>
  >().toEqualTypeOf<never>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["post"]["parameters"], "cookie">
      ? true
      : false
  >().toEqualTypeOf<true>();
  expectTypeOf<
    {} extends Pick<LiteralComposition.paths["/literal"]["post"], "requestBody"> ? true : false
  >().toEqualTypeOf<false>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["post"]["requestBody"]>["content"]>
  >().toEqualTypeOf<"application/json">();
  expectTypeOf<
    keyof LiteralComposition.paths["/literal"]["post"]["responses"]
  >().toEqualTypeOf<200>();
  expectTypeOf<
    Keys<NonNullable<LiteralComposition.paths["/literal"]["post"]["responses"][200]["content"]>>
  >().toEqualTypeOf<"application/json">();
});
