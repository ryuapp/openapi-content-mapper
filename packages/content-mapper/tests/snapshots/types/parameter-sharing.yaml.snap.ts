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
  parameters: {
    "BatchIds": Array<string>;
  };
  requestBodies: never;
  headers: never;
  pathItems: {
    "Shared": {
      parameters: {
        path: {
          "id": number;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      get: {
        parameters: components["pathItems"]["Shared"]["parameters"];
        responses: {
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
  };
}
export interface paths {
  "/pets/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: {
        "search"?: string;
      };
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/pets/{id}"]["parameters"];
      responses: {
        /**
         * Empty
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
    post: {
      parameters: paths["/pets/{id}"]["parameters"];
      responses: {
        /**
         * Empty
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
    put: {
      parameters: {
        path: {
          "id": number;
        };
        query?: {
          "search"?: string;
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * Empty
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
    additionalOperations: {
      "COPY": {
        parameters: paths["/pets/{id}"]["parameters"];
        responses: {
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
  };
  "/shared/{id}": {
    parameters: {
      path: {
        "id": number;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/shared/{id}"]["parameters"];
      responses: {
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
  "/selector": {
    parameters: {
      path?: never;
      query?: never;
      header?: never;
      cookie?: never;
      querystring: string;
    };
    get: {
      parameters: paths["/selector"]["parameters"];
      responses: {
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
  "/empty-operation/{id}": {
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
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {};
    };
  };
  "/batch(ids={ids})": {
    parameters: {
      path: {
        "ids": Array<string>;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        path: {
          "ids": Array<string>;
        };
        query?: {
          "options"?: {
            "limit"?: number;
          };
        };
        header?: never;
        cookie?: never;
      };
      responses: {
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
  "/pets/\"quoted🐾/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: paths["/pets/\"quoted🐾/{id}"]["parameters"];
      responses: {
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
export interface webhooks {
  "petUpdated": {
    parameters: {
      path?: never;
      query: {
        "event": "updated";
      };
      header?: never;
      cookie?: never;
    };
    post: {
      parameters: webhooks["petUpdated"]["parameters"];
      responses: {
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
interface __externalSchemas {}
