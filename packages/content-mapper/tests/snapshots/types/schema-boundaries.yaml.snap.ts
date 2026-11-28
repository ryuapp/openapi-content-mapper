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
    "Base": {
      "id": string;
    };
    "Open": Record<string, unknown>;
    "Closed": Record<string, never>;
    "InlineOpen": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "ReferencedOpen": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "OpenAlias": components["schemas"]["Open"];
    "AliasedOpen": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "ClosedSibling": (components["schemas"]["Base"]) & ((components["schemas"]["Open"] & (Record<string, never> | unknown[] | string | number | boolean | null)));
    "ClosedAlias": (components["schemas"]["Open"] & (Record<string, never> | unknown[] | string | number | boolean | null));
    "AliasedClosure": (components["schemas"]["Base"]) & (components["schemas"]["ClosedAlias"]);
    "ClosedIntersection": (components["schemas"]["Base"]) & (components["schemas"]["Closed"]);
    "ClosedParent": (components["schemas"]["Base"]) & (Record<string, never>);
    "FalseIntersection": (components["schemas"]["Base"]) & (never);
    "NullableIntersection": ((Record<string, unknown> | null)) & (({
      "id": string;
    } | null));
    "NullableOpen": (Record<string, unknown> | null);
    "ClosedNullableSibling": (components["schemas"]["NullableOpen"] & (Record<string, never> | unknown[] | string | number | boolean | null));
    "NullableTypes": ((Record<string, unknown> | null)) & (({
      "id": string;
    } | null));
    "NestedEmpty": (components["schemas"]["Base"]) & ({
      "empty": Record<string, unknown>;
    });
    "Confirmation": {
      "kind": "external" | "redirect";
    };
    "External": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Confirmation"], "kind">, "kind">) & (Record<string, unknown>) & ({
      "kind": "external";
    });
    "Input": {
      "name": __externalSchemas["#/components/schemas/Input/$defs/Name"];
      "node"?: __externalSchemas["#/components/schemas/Input/$defs/Node"];
    };
    "WithMetadata": components["schemas"]["Base"];
    "WithRequiredMetadata": (__RequiredOnObjects<components["schemas"]["Base"], "id">);
    "UnconstrainedMetadata": unknown;
    "MetadataIntersection": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "DataProperty": {
      "$defs": string;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/input": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": components["schemas"]["Input"];
        };
      };
      responses: {
        /**
         * Input
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Input"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/components/schemas/Input/$defs/Name": string;
  "#/components/schemas/Input/$defs/Node": {
    "next"?: __externalSchemas["#/components/schemas/Input/$defs/Node"];
  };
}
