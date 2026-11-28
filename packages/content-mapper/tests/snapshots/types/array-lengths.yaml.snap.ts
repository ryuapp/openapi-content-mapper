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
    "Open": Array<string>;
    "AtLeastTwo": [string, string, ...string[]];
    "AtMostTwo": ([] | [string] | [string, string]);
    "AtMostThree": (
      []
      | [string]
      | [string, string]
      | [string, string, string]
    );
    "Range": ([string] | [string, string]);
    "ExactlyTwo": [string, string];
    "Empty": [];
    "Impossible": never;
    "NoItems": never;
    "Large": Array<string>;
    "LargeWithMin": [string, string, ...string[]];
    "Positional": ([string] | [string, number]);
    "OptionalPrefix": ([string] | [string, number, ...boolean[]]);
    "NumericSequence": Array<number>;
    "OptionalCoordinates": ([] | [number] | [number, number]);
    "TaggedSequence": ([] | [string] | [string, number, ...boolean[]]);
    "ClosedCoordinates": ([] | [number] | [number, number]);
    "BoundedTail": ([string] | [string, number] | [string, number, number]);
    "RecordsWithCursor": ([__ArrayItem0] | [__ArrayItem0, {
      "nextOffset": number;
      "previousOffset": number;
      "partitionName": string;
      "continuationToken": string;
      "finished": boolean;
    }]);
    "NonemptyChoice": ["read" | "write", ...Array<"read" | "write">];
    "RecursiveFinite": (string | __Container1);
    "RecursiveLower": (string | __Container2);
    "Mixed": ([number, ...number[]] | string | null);
    "FromReference": (components["schemas"]["Open"] & ([unknown, ...unknown[]]));
    "FromComposedReference": (components["schemas"]["RecursiveLower"] & ((([] | [unknown])) | Exclude<components["schemas"]["RecursiveLower"], unknown[]>));
    "Defaults": [{
      "limit": number;
    }, ...Array<{
      "limit": number;
    }>];
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/batch": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": [string, ...string[]];
        };
      };
      responses: {
        /**
         * Accepted batch
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": ([string] | [string, string]);
          };
        };
      };
    };
  };
  "/defaults": {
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
         * Records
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
  "#/x-openapi-content-mapper-projections/1": [__externalSchemas["#/x-openapi-content-mapper-projections/2"], ...Array<__externalSchemas["#/x-openapi-content-mapper-projections/2"]>];
  "#/x-openapi-content-mapper-projections/4": [__externalSchemas["#/x-openapi-content-mapper-projections/5"], ...Array<__externalSchemas["#/x-openapi-content-mapper-projections/5"]>];
  "#/x-openapi-content-mapper-projections/2": {
    "limit"?: number;
  };
  "#/x-openapi-content-mapper-projections/5": {
    "limit"?: number;
  };
}
type __ArrayItem0 = {
  "startOffset": number;
  "endOffset": number;
  "originalFilename": string;
  "contentType": string;
  "checksum": string;
};
type __Container1 = ([__ArrayItem3] | [__ArrayItem3, __ArrayItem3]);
type __Container2 = [__ArrayItem4, ...__ArrayItem4[]];
type __ArrayItem3 = components["schemas"]["RecursiveFinite"];
type __ArrayItem4 = components["schemas"]["RecursiveLower"];
