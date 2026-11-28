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
  schemas: never;
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/escaped": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Escaped JSON Pointer tokens
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/definitions/name~1with~0tilde"];
          };
        };
      };
    };
  };
  "/unicode": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * URI encoded schema name
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/definitions/%E7%8C%AB%20name"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/0/definitions/name~1with~0tilde": {
    "message": string;
  };
  "#/x-openapi-content-mapper-documents/0/definitions/%E7%8C%AB%20name": number;
}
