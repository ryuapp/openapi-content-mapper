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
  responses: {
    /**
     * Record
     */
    "Record": {
      headers: __ResponseHeaders;
      content: {
        "application/json": {
          "id": string;
          "state": "active" | "archived";
        };
      };
    };
  };
  parameters: {
    "RecordId": string;
  };
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/records/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: {
        "version"?: number;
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
          "version": "current" | "previous";
        };
        header?: {
          "version"?: number;
        };
        cookie?: never;
      };
      responses: {
        200: components["responses"]["Record"];
        /**
         * Missing
         */
        404: {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
      };
    };
    delete: {
      parameters: paths["/records/{id}"]["parameters"];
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
interface __externalSchemas {}
