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
  "/categories": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Category tree
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/Category"];
          };
        };
      };
    };
  };
  "/animal": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * An animal
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/2/Animal"];
          };
        };
      };
    };
  };
  "/user-with-definitions": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * User with nested definitions
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/1/User"], "large">);
          };
        };
      };
    };
  };
  "/augmented-user": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * User with a required sibling property
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/1/User"], "active"> & ({
              "active": boolean;
            }));
          };
        };
      };
    };
  };
  "/restricted-tags": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Restricted values from an external array schema
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (__externalSchemas["#/x-openapi-content-mapper-documents/1/TagList"] & (Array<"red" | "blue">));
          };
        };
      };
    };
  };
  "/nullable-tags": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Nullable external array with restricted items
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (__externalSchemas["#/x-openapi-content-mapper-documents/1/NullableTags"] & ((Array<"red" | "blue"> | null)));
          };
        };
      };
    };
  };
  "/composed-tags": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Composed external array with restricted items
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (__externalSchemas["#/x-openapi-content-mapper-documents/1/ComposedTags"] & ((Array<"red" | "blue">) | Exclude<__externalSchemas["#/x-openapi-content-mapper-documents/1/ComposedTags"], unknown[]>));
          };
        };
      };
    };
  };
  "/array-or-object": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * External union with array and object constraints
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/1/ArrayOrObject"], "id"> & ((Array<"red" | "blue">) | Exclude<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/1/ArrayOrObject"], "id">, unknown[]>));
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/0/Category": {
    "name": string;
    "children"?: __Container0;
    "owner"?: __externalSchemas["#/x-openapi-content-mapper-documents/1/User"];
  };
  "#/x-openapi-content-mapper-documents/2/Animal": ((__Discriminated<__externalSchemas["#/x-openapi-content-mapper-documents/2/Cat"], "kind", "feline">) | (__Discriminated<__externalSchemas["#/x-openapi-content-mapper-documents/3/Dog"], "kind", "canine">));
  "#/x-openapi-content-mapper-documents/1/User": {
    "id": number;
    "large"?: 9007199254740993 | -9007199254740993;
  };
  "#/x-openapi-content-mapper-documents/1/TagList": Array<string>;
  "#/x-openapi-content-mapper-documents/1/NullableTags": (Array<string> | null);
  "#/x-openapi-content-mapper-documents/1/ComposedTags": (Array<string> | null);
  "#/x-openapi-content-mapper-documents/1/ArrayOrObject": (Array<string> | {
    "id"?: string;
  } | null);
  "#/x-openapi-content-mapper-documents/2/Cat": {
    "lives": number;
  };
  "#/x-openapi-content-mapper-documents/3/Dog": {
    "barks": boolean;
  };
}
interface __Container0 extends Array<__externalSchemas["#/x-openapi-content-mapper-documents/0/Category"]> {}
