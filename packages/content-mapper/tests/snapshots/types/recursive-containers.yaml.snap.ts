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
    "JsonValue": (
      string
      | number
      | boolean
      | null
      | __Container0
      | __Container1
    );
    "RecursiveTuple": (string | __Container2);
    "MutualA": (string | __Container3);
    "MutualB": (number | __Container4);
    "PatternValue": (string | __Container5);
    "DeferredReference": (string | __Container6);
    "WithProperties": (string | ({
      "known": string;
    } & __Container7));
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/json": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * JSON value
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["JsonValue"];
          };
        };
      };
    };
  };
  "/external": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * External recursive union
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface $defs {
  "Leaf": (string | number);
}
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/0": (string | __Container8);
}
interface __Container0 extends Array<components["schemas"]["JsonValue"]> {}
interface __Container1 {
  [key: string]: components["schemas"]["JsonValue"];
}
type __Container2 = ([] | [__ArrayItem9, ...unknown[]]);
interface __Container3 extends Array<components["schemas"]["MutualB"]> {}
interface __Container4 extends Array<components["schemas"]["MutualA"]> {}
interface __Container5 {
  [key: string]: components["schemas"]["PatternValue"];
}
interface __Container6 extends Array<(components["schemas"]["DeferredReference"] | __externalSchemas["#/$defs/Leaf/oneOf/1"])> {}
interface __Container7 {
  [key: string]: components["schemas"]["WithProperties"];
}
interface __Container8 extends Array<__externalSchemas["#/x-openapi-content-mapper-documents/0"]> {}
type __ArrayItem9 = components["schemas"]["RecursiveTuple"];
interface __externalSchemas {
  "#/$defs/Leaf/oneOf/1": number;
}
