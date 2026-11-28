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
    /**
     * A companion animal.
     */
    "Pet": {
      "id": string;
      /**
       * The pet's display name.
       */
      "name": string;
      "age"?: (number | null);
      "active": boolean;
      "species"?: "cat" | "dog";
    };
  };
  responses: never;
  parameters: {
    "SharedPage": string;
    "RequiredPage": number;
  };
  requestBodies: never;
  headers: {
    "RateLimit": number;
  };
  pathItems: {
    "SharedItem": {
      parameters: {
        path: {
          "id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      get: {
        parameters: components["pathItems"]["SharedItem"]["parameters"];
        responses: {
          /**
           * Found
           */
          200: {
            headers: __ResponseHeaders;
            content: {
              "application/json": string;
            };
          };
        };
      };
    };
  };
}
export interface paths {
  "/inherited/{toString}": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path: {
          "toString": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * Done
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/reference/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/reference/{id}"]["parameters"];
      responses: {
        /**
         * Found
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
      };
    };
    post: {
      parameters: paths["/reference/{id}"]["parameters"];
      responses: {
        /**
         * Created
         */
        201: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/override/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: {
        "page"?: string;
      };
      header?: {
        "page"?: boolean;
      };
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
        header?: {
          "page"?: boolean;
        };
        cookie?: never;
      };
      responses: {
        /**
         * Done
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
    delete: {
      parameters: paths["/override/{id}"]["parameters"];
      responses: {
        /**
         * Done
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/items/{ids}/{filter}": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path: {
          "ids": Array<string>;
          "filter": {
            "state": string;
          };
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * Done
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/pets/{id}": {
    parameters: {
      path: {
        /**
         * Pet identifier
         */
        "id": string;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    /**
     * Find a pet
     * Returns a pet. The marker * / must stay inside the comment.
     * @deprecated
     */
    get: {
      parameters: {
        path: {
          /**
           * Pet identifier
           */
          "id": string;
        };
        query?: {
          "includeOwner"?: boolean;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet
         */
        200: {
          headers: {
            [name: string]: unknown;
            "X-RateLimit"?: number;
          };
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Missing
         */
        404: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/empty": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "*/*"?: never;
        };
      };
      responses: {
        /**
         * No content
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/ping": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Healthy
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/defaults": {
    parameters: __EmptyParameters;
    post: {
      parameters: {
        path?: never;
        query?: {
          "filter"?: __externalSchemas["#/x-openapi-content-mapper-projections/2"];
        };
        header?: never;
        cookie?: never;
      };
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
        };
      };
      responses: {
        /**
         * Defaults
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/2": {
    "limit"?: number;
  };
  "#/x-openapi-content-mapper-projections/3": {
    "label"?: string;
  };
  "#/x-openapi-content-mapper-projections/4": {
    "count"?: number;
  };
  "#/x-openapi-content-mapper-projections/1": {
    "id": string;
    /**
     * The pet's display name.
     */
    "name": string;
    "age"?: (number | null);
    "active"?: boolean;
    "species"?: "cat" | "dog";
  };
}
