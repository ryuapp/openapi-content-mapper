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
    "Pet": {
      "name": string;
      "kind": string;
      "address": {
        "city": string;
      };
      "tags": Array<{
        "label": string;
      }>;
      "dash-name"?: string;
    };
    "Alias": components["schemas"]["Pet"];
    "NodeAlias": $defs["Node"];
    "Variant": ((__Discriminated<components["schemas"]["Pet"], "kind", "pet">));
    "Other": {
      "name": boolean;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/inline": {
    parameters: __EmptyParameters;
    post: {
      parameters: {
        path?: never;
        query?: {
          "filter"?: {
            "queryField": string;
          };
        };
        header?: never;
        cookie?: never;
      };
      requestBody?: {
        content: {
          "application/json": {
            "bodyField": string;
          };
        };
      };
      responses: {
        /**
         * Inline object
         */
        201: {
          headers: {
            [name: string]: unknown;
            "X-Meta"?: {
              "headerField": string;
            };
          };
          content: {
            "application/json": {
              "inlineField": string;
            };
          };
        };
      };
    };
  };
  "/pets": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Pet
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Pet"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface $defs {
  "Node": {
    "nodeField": string;
  };
}
interface __externalSchemas {}
