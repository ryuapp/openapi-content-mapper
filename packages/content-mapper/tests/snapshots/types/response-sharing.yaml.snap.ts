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
    "Model": {
      readonly "id": number;
      "secret": string;
    };
  };
  responses: {
    "Alias": components["responses"]["Success"];
    /**
     * Success
     */
    "Success": {
      headers: {
        [name: string]: unknown;
        "X-Count": number;
        "X-Optional"?: string;
      };
      content: {
        "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
      };
    };
    /**
     * Missing
     */
    "NotFound": {
      headers: __ResponseHeaders;
      content: {
        "application/problem+json": {
          "error": "missing";
        };
      };
    };
    /**
     * Escaped name
     */
    "With/Slash~Tilde": {
      headers: __ResponseHeaders;
      content: {
        "text/plain": "escaped";
      };
    };
    /**
     * Percent-encoded name
     */
    "Encoded Name": {
      headers: __ResponseHeaders;
      content: {
        "text/plain": "encoded";
      };
    };
  };
  parameters: never;
  requestBodies: never;
  headers: {
    "Count": number;
    "Optional": string;
  };
  pathItems: never;
}
export interface paths {
  "/shared": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: components["responses"]["Alias"];
        404: components["responses"]["NotFound"];
      };
    };
  };
  "/escaped": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "escaped";
          };
        };
        201: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "encoded";
          };
        };
        202: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "nested";
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/1": {
    readonly "id": number;
  };
}
