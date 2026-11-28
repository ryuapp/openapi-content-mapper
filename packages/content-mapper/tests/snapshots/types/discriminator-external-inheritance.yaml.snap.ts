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
    "Child": (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/0/Base"], "kind">, "kind">) & ({
      "count": number;
    }) & ({
      "kind": "Child";
    });
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/child": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Locally extended schema
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Child"];
          };
        };
      };
    };
  };
  "/special": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Externally extended schema
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/Special"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/0/Base": {
    readonly "id": number;
    "kind": string;
  };
  "#/x-openapi-content-mapper-documents/0/Special": (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/0/Base"], "kind">, "kind">) & ({
    "name": string;
  }) & ({
    "kind": "external" | "special";
  });
}
