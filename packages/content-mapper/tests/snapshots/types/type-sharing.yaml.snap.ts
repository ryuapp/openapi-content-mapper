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
      readonly "id": string;
      "name": string;
      "名前🐾"?: string;
      "secret": string;
      "children"?: __Container0;
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/pets/00": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/01": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/02": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/03": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/04": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/05": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/06": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": {
              "message": "Invalid filter";
            };
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
        };
      };
      responses: {
        /**
         * Created.
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
          };
        };
      };
    };
  };
  "/pets/07": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: {
          /**
           * The page of pets to retrieve.
           */
          "page"?: number;
          /**
           * Filter pets by kind and labels.
           */
          "filter"?: {
            "kind": "cat" | "dog";
            "labels"?: Array<string>;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
          };
        };
        /**
         * Invalid filter.
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/problem+json": __Type6;
          };
        };
      };
    };
    post: __Type5;
  };
  "/pets/08": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/09": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/10": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/11": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/12": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/13": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/14": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/15": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/16": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/17": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/18": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/19": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/20": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/21": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/22": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/23": {
    parameters: __EmptyParameters;
    get: __Type15;
    post: __Type5;
  };
  "/pets/different": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query: {
          "page": string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A plain text response.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "different";
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/4": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
  "#/x-openapi-content-mapper-projections/8": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/1": {
    readonly "id": string;
    "name": string;
    "名前🐾"?: string;
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/2"];
  };
  "#/x-openapi-content-mapper-projections/5": {
    "name": string;
    "名前🐾"?: string;
    "secret": string;
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/6"];
  };
  "#/x-openapi-content-mapper-projections/2": __Container1;
  "#/x-openapi-content-mapper-projections/6": __Container2;
}
interface __Container0 extends Array<components["schemas"]["Pet"]> {}
interface __Container1 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/3"]> {}
interface __Container2 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/7"]> {}
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/3": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/7": __externalSchemas["#/x-openapi-content-mapper-projections/5"];
}
type __Type0 = {
  "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/8"];
};
type __Type1 = {
  headers: __ResponseHeaders;
  content: __Type0;
};
type __Type2 = {
  /**
   * Created.
   */
  201: __Type1;
};
type __Type3 = {
  "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
};
type __Type4 = {
  content: __Type3;
};
type __Type5 = {
  parameters: __EmptyParameters;
  requestBody: __Type4;
  responses: __Type2;
};
type __Type6 = {
  "message": "Invalid filter";
};
type __Type7 = {
  "application/problem+json": __Type6;
};
type __Type8 = {
  headers: __ResponseHeaders;
  content: __Type7;
};
type __Type9 = {
  "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
};
type __Type10 = {
  headers: __ResponseHeaders;
  content: __Type9;
};
type __Type11 = {
  /**
   * A pet.
   */
  200: __Type10;
  /**
   * Invalid filter.
   */
  400: __Type8;
};
type __Type12 = {
  "kind": "cat" | "dog";
  "labels"?: Array<string>;
};
type __Type13 = {
  /**
   * The page of pets to retrieve.
   */
  "page"?: number;
  /**
   * Filter pets by kind and labels.
   */
  "filter"?: __Type12;
};
type __Type14 = {
  path?: never;
  query?: __Type13;
  header?: never;
  cookie?: never;
};
type __Type15 = {
  parameters: __Type14;
  responses: __Type11;
};
