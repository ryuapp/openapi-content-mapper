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
     * A receipt
     */
    "Receipt": {
      headers: __ResponseHeaders;
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
      };
    };
  };
  parameters: never;
  requestBodies: {
    "Message": {
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
      };
    };
  };
  headers: never;
  pathItems: never;
}
export interface paths {
  "/referenced": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
        };
      };
      responses: {
        200: components["responses"]["Receipt"];
      };
    };
  };
  "/boolean-schemas": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": unknown;
        };
      };
      responses: {
        /**
         * Any JSON value
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": unknown;
          };
        };
        /**
         * No value matches
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/json": never;
          };
        };
        /**
         * Unspecified binary data
         */
        415: {
          headers: __ResponseHeaders;
          content: {
            "application/octet-stream": unknown;
          };
        };
      };
    };
  };
  "/messages": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "message": string;
          };
          "text/plain": string;
        };
      };
      responses: {
        /**
         * Accepted
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/uploads": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/2"];
        };
      };
      responses: {
        /**
         * Created
         */
        201: {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
        /**
         * Invalid
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": {
    "accepted"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/1": {
    "message"?: string;
  };
  "#/x-openapi-content-mapper-projections/2": {
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/3"];
    "caption"?: string;
  };
  "#/x-openapi-content-mapper-projections/3": Blob;
}
