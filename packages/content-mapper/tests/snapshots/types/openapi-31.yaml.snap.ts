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
    "NullableString": (string | null);
    "NullableEnum": "active" | "inactive" | null;
    "NullableArray": (Array<number> | null);
    "Entry": {
      readonly "id": number;
      "name": (string | null);
      "secret"?: string;
      "state"?: components["schemas"]["NullableEnum"];
      "children"?: __Container0;
    };
    "Extended": (components["schemas"]["Entry"]) & ({
      "count": number;
    });
    "Pet": (components["schemas"]["Cat"] | components["schemas"]["Dog"]);
    "Cat": {
      "kind": "cat";
      "meow": boolean;
    };
    "Dog": {
      "kind": "dog";
      "bark": boolean;
    };
  };
  responses: {
    /**
     * Entry
     */
    "Entry": {
      headers: {
        [name: string]: unknown;
        "X-Count"?: number;
      };
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
      };
    };
  };
  parameters: {
    "Filter": (string | null);
  };
  requestBodies: {
    "Entry": {
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
      };
    };
  };
  headers: {
    "Count": number;
  };
  pathItems: never;
}
export interface paths {
  "/entries/{id}": {
    parameters: {
      path: {
        "id": number;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        path: {
          "id": number;
        };
        query?: {
          "filter"?: (string | null);
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Entry"];
      };
    };
    post: {
      parameters: paths["/entries/{id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created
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
  "#/x-openapi-content-mapper-projections/4": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
  "#/x-openapi-content-mapper-projections/1": {
    readonly "id": number;
    "name": (string | null);
    "state"?: components["schemas"]["NullableEnum"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/2"];
  };
  "#/x-openapi-content-mapper-projections/5": {
    "name": (string | null);
    "secret"?: string;
    "state"?: components["schemas"]["NullableEnum"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/6"];
  };
  "#/x-openapi-content-mapper-projections/2": __Container1;
  "#/x-openapi-content-mapper-projections/6": __Container2;
}
interface __Container0 extends Array<components["schemas"]["Entry"]> {}
interface __Container1 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/3"]> {}
interface __Container2 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/7"]> {}
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/3": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/7": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
}
