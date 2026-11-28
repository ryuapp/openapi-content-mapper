type __EmptyParameters = {
  path?: never;
  query?: never;
  header?: never;
  cookie?: never;
};
type __ResponseHeaders = {
  [name: string]: unknown;
};
type __RequiredOnObjects<T, K extends PropertyKey> =
  T extends readonly unknown[]
    ? T
    : T extends object
      ? T & { [P in keyof T as P extends K ? P : never]-?: Exclude<T[P], undefined> }
      : T;
type __DistributiveOmit<T, K extends PropertyKey> = T extends unknown ? Omit<T, K> : never;
type __OmitDiscriminator<T, K extends PropertyKey> =
  T extends readonly unknown[]
    ? T
    : T extends object
      ? Omit<T, K>
      : T;
type __Discriminated<T, K extends PropertyKey, V> =
  T extends readonly unknown[]
    ? T
    : T extends object
      ? __DistributiveOmit<T, K> & { [P in K]: V }
      : T;

export interface components {
  schemas: {
    "Finite": ((("red" | "green") & ("red")) | (("green" | "blue") & ("blue") & ("green")));
    "Boolean": (((boolean) & (false)));
    "WithEnum": ((("red" | "green") & ("red")) | (("green" | "orange") & ("orange"))) & ("red" | "green" | "blue");
    "Required": ((((Record<"name", unknown> | unknown[] | string | number | boolean | null)) & ({ "score"?: never })) | (((Record<"score", unknown> | unknown[] | string | number | boolean | null)) & ({ "name"?: never }))) & (Record<string, unknown>);
    "Object": ((({
      "name": string;
    }) & ({ "score"?: null | boolean | string | object })) | (({
      "score": number;
    }) & ({ "name"?: null | boolean | number | object })));
    "Repeated": (never);
    "RepeatedArray": (string);
    "TaggedArray": Array<components["schemas"]["ObjectBranch"]>;
    "ObjectBranch": {
      "name": string;
      "active"?: boolean;
    };
    "Optional": ((({
      "name": string;
    }) & ({ "active": null | string | number | object })));
    "Inclusive": ({
      "name": string;
    } | {
      "score": number;
    });
    "DocumentSource": ((({
      "text": string;
      "url"?: string;
    }) & ({ "url"?: never })) | (({
      "text"?: string;
      "url": string;
    }) & ({ "text"?: never }))) & ({
      "text"?: string;
      "url"?: string;
    });
    "Summary": {
      "label": string;
    };
    "AnnotatedSummary": {
      "label": string;
      "detail": string;
    };
    "SummaryChoice": (((components["schemas"]["Summary"]) & ({ "detail"?: null | boolean | number | object })));
    "ArrayChoice": (
      string
      | [string, ...string[]]
      | [components["schemas"]["Summary"], ...Array<components["schemas"]["Summary"]>]
      | [boolean, ...boolean[]]
    );
    "ReferencedArrayChoice": (((components["schemas"]["TextArray"]) & (readonly [unknown, ...unknown[]] | null)) | [number, ...number[]]);
    "TextArray": Array<string>;
    "SingleEmptyArray": (components["schemas"]["TextArray"] | [number, ...number[]] | Array<boolean>);
    "BoundedArrayChoice": (never | ([number] | [number, number]));
    "RecursiveArrayChoice": ([string, ...string[]] | __Container0);
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
interface __externalSchemas {}
type __Container0 = [__ArrayItem1, ...__ArrayItem1[]];
type __ArrayItem1 = components["schemas"]["RecursiveArrayChoice"];
