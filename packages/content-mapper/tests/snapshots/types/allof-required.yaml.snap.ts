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
    "Fields": {
      "name"?: string;
      "count"?: number;
      "other"?: boolean;
    };
    "RequiredName": {
      "name": unknown;
    };
    "OpenRequired": {
      "transactionIds"?: Array<string>;
      "streamIds": unknown;
    };
    "DictionaryRequired": ({
      "count": number;
    } & Record<string, number>);
    "ClosedRequired": {
      "id": never;
    };
    "Alias": components["schemas"]["RequiredName"];
    "Referenced": __RequiredOnObjects<(components["schemas"]["Fields"]) & (Record<string, unknown>), "name">;
    "Inline": __RequiredOnObjects<({
      "name"?: string;
    }) & (Record<string, unknown>), "name">;
    "RequiredFromOpenBranch": __RequiredOnObjects<({
      "name"?: string;
    }) & (Record<string, unknown>), "name">;
    "OwnProperties": __RequiredOnObjects<(Record<string, unknown>) & ({
      "name"?: string;
    }), "name">;
    "PageBase": {
      "total"?: number;
      "items": unknown;
      "next": unknown;
    };
    "Page": __RequiredOnObjects<(components["schemas"]["PageBase"]) & ({
      "items"?: Array<string>;
      "next"?: (string | null);
    }), "items" | "next">;
    "Nested": __RequiredOnObjects<(components["schemas"]["Fields"]) & (__RequiredOnObjects<(Record<string, unknown>) & (unknown), "count" | "name">), "count" | "name">;
    "Nullable": __RequiredOnObjects<(({
      "name"?: string;
    } | null)) & (unknown), "name">;
    "Choice": __RequiredOnObjects<(({
      "name"?: string;
      "kind": "a";
    } | {
      "name"?: number;
      "kind": "b";
    })) & (unknown), "name">;
    "BranchLocal": (components["schemas"]["Fields"]) & (((Record<"name", unknown> | unknown[] | string | number | boolean | null) | (Record<"count", unknown> | unknown[] | string | number | boolean | null)));
    "Reading": {
      "unit": string;
      "value"?: number;
    };
    "RecordedReading": __RequiredOnObjects<(__RequiredOnObjects<components["schemas"]["Reading"], "value">) & (Record<string, unknown>), "value">;
    "DraftReading": (components["schemas"]["Reading"]);
    "TemperatureReading": ((__Discriminated<components["schemas"]["Reading"], "unit", "celsius">));
    "Directional": __RequiredOnObjects<({
      "name"?: string;
      readonly "id"?: string;
      "secret"?: string;
    }) & (Record<string, unknown>), "name" | "id" | "secret">;
    "Recursive": __RequiredOnObjects<({
      "name"?: string;
      "next"?: components["schemas"]["Recursive"];
    }) & (unknown), "name">;
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/records": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
        };
      };
      responses: {
        /**
         * Record
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/3": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
  "#/x-openapi-content-mapper-projections/1": __RequiredOnObjects<(__externalSchemas["#/x-openapi-content-mapper-projections/2"]) & (Record<string, unknown>), "name" | "id" | "secret">;
  "#/x-openapi-content-mapper-projections/4": __RequiredOnObjects<(__externalSchemas["#/x-openapi-content-mapper-projections/5"]) & (Record<string, unknown>), "name" | "id" | "secret">;
  "#/x-openapi-content-mapper-projections/2": {
    "name"?: string;
    "secret"?: string;
  };
  "#/x-openapi-content-mapper-projections/5": {
    "name"?: string;
    readonly "id"?: string;
  };
}
