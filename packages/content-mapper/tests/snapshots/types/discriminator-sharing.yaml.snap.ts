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
    "Account": ((__Discriminated<components["schemas"]["Public"], "view", "public"> | __Discriminated<components["schemas"]["Public"], "view", "guest">) | (__Discriminated<components["schemas"]["Private"], "view", "private">));
    "Public": {
      readonly "id": string;
      "view"?: string;
      "name"?: string;
    };
    "Private": ({
      "id": string;
    }) & ({
      "secret": string;
    });
    "Archive": {
      "owner": components["schemas"]["Public"];
      "contributors": Array<components["schemas"]["Private"]>;
    };
    "Directory": Array<string>;
    "File": {
      "name": string;
    };
    "Content": ((__Discriminated<components["schemas"]["Directory"], "kind", "directory">) | (__Discriminated<components["schemas"]["File"], "kind", "file">));
    "NullableRecord": ({
      "value": number;
    } | null);
    "Optional": ((__Discriminated<components["schemas"]["NullableRecord"], "kind", "nullable">));
    "Text": "first" | "second";
    "ScalarOrRecord": ((__Discriminated<components["schemas"]["Text"], "kind", "text">) | (__Discriminated<components["schemas"]["File"], "kind", "file">));
    "ExampleData": Record<string, unknown>;
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/accounts": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Account
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Account"];
          };
        };
      };
    };
  };
  "/public": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Direct model reference
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Public"];
          };
        };
      };
    };
  };
  "/archives": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Nested model reference
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Archive"];
          };
        };
      };
    };
  };
  "/content": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Array or object
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Content"];
          };
        };
      };
    };
  };
  "/optional": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Nullable discriminated object
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Optional"];
          };
        };
      };
    };
  };
  "/scalar": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Primitive or object
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["ScalarOrRecord"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
