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
    "Pet/Name": string;
  };
  responses: {
    "Pet": {
      headers: __ResponseHeaders;
      content: {
        "application/json": components["schemas"]["Pet/Name"];
      };
    };
  };
  parameters: {
    "PetId": number;
  };
  requestBodies: {
    "NewPet": {
      content: {
        "application/json": string;
      };
    };
  };
  headers: {
    "Rate": number;
  };
  pathItems: {
    "Pets": {
      parameters: __EmptyParameters;
      get: {
        parameters: __EmptyParameters;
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
  /**
   * A pet
   */
  "/pets/{id}": {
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
          "id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Pet"];
      };
    };
    delete: {
      parameters: paths["/pets/{id}"]["parameters"];
      responses: {
        /**
         * No content
         */
        204: {
          headers: {
            [name: string]: unknown;
            "X-RateLimit": number;
          };
          content?: never;
        };
      };
    };
  };
  "/other/{id}": {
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
          "id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Pet"];
      };
    };
    delete: {
      parameters: paths["/other/{id}"]["parameters"];
      responses: {
        /**
         * No content
         */
        204: {
          headers: {
            [name: string]: unknown;
            "X-RateLimit": number;
          };
          content?: never;
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
