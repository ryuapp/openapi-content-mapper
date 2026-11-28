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
  "/users/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: {
        "page"?: string;
      };
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        path: {
          "id": string;
        };
        query: {
          "page": number;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * User
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/2/User"];
          };
        };
      };
    };
    post: {
      parameters: paths["/users/{id}"]["parameters"];
      responses: {
        /**
         * Updated
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
    delete: {
      parameters: paths["/users/{id}"]["parameters"];
      responses: {
        /**
         * Deleted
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
  "#/x-openapi-content-mapper-documents/2/User": {
    "id": number;
    "large"?: 9007199254740993 | -9007199254740993;
  };
}
