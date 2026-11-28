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
    "Result": {
      "id": number;
      "name": string;
      "score"?: (number | null);
    };
    "Problem": {
      "title": string;
      "status"?: number;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/search/{id}": {
    parameters: {
      path: {
        "id": number;
      };
      query?: {
        "mode"?: string;
      };
      header?: never;
      cookie: {
        "token": string;
      };
    };
    get: {
      parameters: {
        path: {
          "id": number;
        };
        query: {
          "mode": "exact" | "fuzzy";
          "limit"?: number;
          "active"?: boolean;
          "tags"?: Array<string>;
        };
        header: {
          "X-Request-ID": string;
        };
        cookie: {
          "token": string;
          "session"?: string;
        };
      };
      responses: {
        /**
         * OK
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": Array<components["schemas"]["Result"]>;
          };
        };
        /**
         * Invalid
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": components["schemas"]["Problem"];
          };
        };
        /**
         * Other error
         */
        "default": {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
    post: {
      parameters: paths["/search/{id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": components["schemas"]["Result"];
        };
      };
      responses: {
        /**
         * Created
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Result"];
          };
        };
        /**
         * Empty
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
interface __externalSchemas {}
