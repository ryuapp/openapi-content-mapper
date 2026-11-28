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
    "SpecialNumber": "-INF" | "INF" | "NaN";
    "NullableScalarChoice": ((((number) | null) & (number)) | (((string) | null) & (string))) & {};
    "FiniteScalarChoice": ((((number) | null) & (number)) | (((null | "INF" | "finite") | null) & ("INF" | "finite") & (null | "finite")) | ((components["schemas"]["SpecialNumber"]) & ("-INF" | "NaN"))) & {};
    "NullableEnumChoice": ((("finite" | "INF") & ("finite")) | (((null | "INF") | null) & (null)));
    "NullableArrayChoice": ((string) | null | (number) | null | (Array<string>) | null) & {};
    "NullableObjectOrString": ((Record<string, unknown>) | null | (string) | null) & {};
    "NullableDictionary": (Record<string, (components["schemas"]["TextEntry"] | components["schemas"]["NumberEntry"]) & {} & (Record<string, unknown> | null)>) | null;
    "TextEntry": ({
      "kind": "text";
      "value": string;
    }) | null;
    "NumberEntry": ({
      "kind": "number";
      "value": number;
    }) | null;
    "SingleNullChoice": ((Array<string>) | null | "text" | (boolean) & (boolean | null));
    "NullableExclusion": (({
      "active": boolean;
      "count"?: (number) | null;
    }) & ({ "count"?: null }));
    "NullableObjectExclusion": (({
      "options"?: (Record<string, unknown>) | null;
    }) & ({ "options"?: null }));
    "NullableNonemptyObjectExclusion": (({
      "options"?: (Record<string, unknown>) | null;
    }) & ({ "options"?: Record<string, never> | null }));
    "NullableLargerObjectExclusion": {
      "options"?: (Record<string, unknown>) | null;
    };
    "Text": (string) | null;
    "Number": (number) | null;
    "Enum": ("active" | "inactive" | null) | null;
    "EnumWithoutNull": "active" | "inactive";
    "Array": (Array<number>) | null;
    "Alias": components["schemas"]["Text"];
    "NonNullable": string;
    "Record": {
      readonly "id": string;
      "name": (string) | null;
      "secret": string;
      "next"?: components["schemas"]["Record"];
      "children"?: (__Container0) | null;
    };
    "Open": (Record<string, unknown>) | null;
    "Closed": (Record<string, never>) | null;
    "Intersection": ((Record<string, unknown> | null)) & (({
      "id": string;
    }) | null);
    "Choice": (string | number);
    "Wrapped": (components["schemas"]["NonNullable"]);
    "Outcome": ("success" | "failure") & (string | null);
    "NullableOutcome": (components["schemas"]["Outcome"]) & (components["schemas"]["Text"]) & (string | null);
    "CommonOutcome": ("success" | "failure") & ("success" | "cancelled");
    "NullableObjectChoice": ((Record<string, unknown>) | null | string) & (Record<string, unknown> | null);
    "NullableEnumIntersection": (string) & ("success" | null);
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
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
          };
        };
      };
    };
  };
  "/result": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Result
         */
        "2XX": {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/10"];
          };
        };
      };
    };
  };
  "/upload": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
        };
      };
      responses: {
        /**
         * Accepted
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/5": __externalSchemas["#/x-openapi-content-mapper-projections/6"];
  "#/x-openapi-content-mapper-projections/10": {
    "value"?: (boolean) | null;
  };
  "#/x-openapi-content-mapper-projections/11": {
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/12"];
  };
  "#/x-openapi-content-mapper-projections/1": {
    "name": (string) | null;
    "secret": string;
    "next"?: __externalSchemas["#/x-openapi-content-mapper-projections/2"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  };
  "#/x-openapi-content-mapper-projections/6": {
    readonly "id": string;
    "name": (string) | null;
    "next"?: __externalSchemas["#/x-openapi-content-mapper-projections/7"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/8"];
  };
  "#/x-openapi-content-mapper-projections/12": (Blob | null);
  "#/x-openapi-content-mapper-projections/2": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/3": (__Container1) | null;
  "#/x-openapi-content-mapper-projections/7": __externalSchemas["#/x-openapi-content-mapper-projections/6"];
  "#/x-openapi-content-mapper-projections/8": (__Container2) | null;
}
interface __Container0 extends Array<components["schemas"]["Record"]> {}
interface __Container1 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/4"]> {}
interface __Container2 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/9"]> {}
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/4": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/9": __externalSchemas["#/x-openapi-content-mapper-projections/6"];
}
