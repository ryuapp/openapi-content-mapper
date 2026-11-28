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
    "Animal": {
      readonly "id": string;
      "kind": string;
    };
    "Cat": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Animal"], "kind">, "kind">) & ({
      "meows": boolean;
    }) & ({
      "kind": "cat" | "feline";
    });
    "Dog": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Animal"], "kind">, "kind">) & ({
      "barks": boolean;
    }) & ({
      "kind": "Dog";
    });
    "Kitten": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Cat"], "kind">, "kind">) & ({
      "age": number;
    }) & ({
      "kind": "kitten";
    });
    "InlineDerived": (__OmitDiscriminator<{
      "tag": string;
      "value": number;
    }, "tag">) & ({
      "name": string;
    }) & ({
      "tag": "InlineDerived";
    });
    "RequiredDerived": __RequiredOnObjects<(__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["OptionalBase"], "label" | "type">, "type">) & ({
      "note"?: string;
    }) & ({
      "type": "RequiredDerived";
    }), "label">;
    "OptionalBase": {
      "label"?: string;
      "type"?: string;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/animals": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Animal variants
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": Array<(components["schemas"]["Cat"] | components["schemas"]["Dog"])>;
          };
        };
      };
    };
  };
  "/kitten": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
        };
      };
      responses: {
        /**
         * Kitten
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Kitten"];
          };
        };
      };
    };
  };
  "/inline": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Inline base
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["InlineDerived"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/1": (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-projections/2"], "kind">, "kind">) & ({
    "age": number;
  }) & ({
    "kind": "kitten";
  });
  "#/x-openapi-content-mapper-projections/2": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
  "#/x-openapi-content-mapper-projections/3": (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-projections/4"], "kind">, "kind">) & ({
    "meows": boolean;
  }) & ({
    "kind": "cat" | "feline";
  });
  "#/x-openapi-content-mapper-projections/4": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
  "#/x-openapi-content-mapper-projections/5": {
    "kind": string;
  };
}
