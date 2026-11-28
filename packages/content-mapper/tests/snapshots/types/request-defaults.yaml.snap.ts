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
    "Alias": components["schemas"]["Record"];
    "Record": {
      "name": string;
      "active": boolean;
      "kind": "basic" | "advanced";
      "count": number;
      "nullable": (string | null);
      "nested"?: components["schemas"]["Nested"];
      "children"?: __Container0;
      "byName"?: __Container1;
      "pair"?: __Container2;
    };
    "Nested": {
      "enabled": boolean;
    };
    "ClientEvent": (components["schemas"]["UpdateRecord"] | components["schemas"]["DeleteRecord"]);
    "UpdateRecord": {
      "type": "update";
      "record": components["schemas"]["Record"];
    };
    "DeleteRecord": {
      "type": "delete";
    };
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
      parameters: {
        path?: never;
        query?: {
          "filter"?: __externalSchemas["#/x-openapi-content-mapper-projections/0"];
        };
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/10"];
        };
      };
      responses: {
        /**
         * Record
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/12"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/10": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
  "#/x-openapi-content-mapper-projections/12": __externalSchemas["#/x-openapi-content-mapper-projections/13"];
  "#/x-openapi-content-mapper-projections/1": {
    "name": string;
    "active": boolean;
    "kind"?: "basic" | "advanced";
    "count"?: number;
    "nullable"?: (string | null);
    "nested"?: __externalSchemas["#/x-openapi-content-mapper-projections/2"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/3"];
    "byName"?: __externalSchemas["#/x-openapi-content-mapper-projections/4"];
    "pair"?: __externalSchemas["#/x-openapi-content-mapper-projections/5"];
  };
  "#/x-openapi-content-mapper-projections/11": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/13": {
    "name": string;
    "active": boolean;
    "kind"?: "basic" | "advanced";
    "count"?: number;
    "nullable"?: (string | null);
    "nested"?: __externalSchemas["#/x-openapi-content-mapper-projections/14"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/15"];
    "byName"?: __externalSchemas["#/x-openapi-content-mapper-projections/16"];
    "pair"?: __externalSchemas["#/x-openapi-content-mapper-projections/17"];
  };
  "#/x-openapi-content-mapper-projections/2": __externalSchemas["#/x-openapi-content-mapper-projections/6"];
  "#/x-openapi-content-mapper-projections/3": __Container3;
  "#/x-openapi-content-mapper-projections/4": __Container4;
  "#/x-openapi-content-mapper-projections/5": __Container5;
  "#/x-openapi-content-mapper-projections/14": __externalSchemas["#/x-openapi-content-mapper-projections/18"];
  "#/x-openapi-content-mapper-projections/15": __Container6;
  "#/x-openapi-content-mapper-projections/16": __Container7;
  "#/x-openapi-content-mapper-projections/17": __Container8;
  "#/x-openapi-content-mapper-projections/6": {
    "enabled"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/18": {
    "enabled"?: boolean;
  };
}
interface __Container0 extends Array<components["schemas"]["Record"]> {}
interface __Container1 {
  [key: string]: components["schemas"]["Record"];
}
type __Container2 = ([] | [__ArrayItem9]);
interface __Container3 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/7"]> {}
interface __Container4 {
  [key: string]: __externalSchemas["#/x-openapi-content-mapper-projections/8"];
}
type __Container5 = ([] | [__ArrayItem10]);
interface __Container6 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/19"]> {}
interface __Container7 {
  [key: string]: __externalSchemas["#/x-openapi-content-mapper-projections/20"];
}
type __Container8 = ([] | [__ArrayItem11]);
type __ArrayItem9 = components["schemas"]["Record"];
type __ArrayItem10 = __externalSchemas["#/x-openapi-content-mapper-projections/9"];
type __ArrayItem11 = __externalSchemas["#/x-openapi-content-mapper-projections/21"];
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/7": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/8": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/19": __externalSchemas["#/x-openapi-content-mapper-projections/13"];
  "#/x-openapi-content-mapper-projections/20": __externalSchemas["#/x-openapi-content-mapper-projections/13"];
  "#/x-openapi-content-mapper-projections/9": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/21": __externalSchemas["#/x-openapi-content-mapper-projections/13"];
}
