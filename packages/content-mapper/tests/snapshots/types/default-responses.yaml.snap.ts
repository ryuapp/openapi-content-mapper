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
  "/no-content": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Reset content
         */
        205: {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
      };
    };
  };
  "/representations": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Successful representations
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
            "application/vnd.example+json": {
              "code": number;
            };
          };
        };
        /**
         * Error representations
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "application/json": number;
            "application/problem+json": boolean;
          };
        };
      };
    };
  };
  "/fallback": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Used for any unspecified status
         */
        "default": {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
      };
    };
  };
  "/mixed": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Known success
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": number;
          };
        };
        /**
         * Other statuses
         */
        "default": {
          headers: __ResponseHeaders;
          content: {
            "application/json": string;
          };
        };
      };
    };
  };
  "/range": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Any success
         */
        "2XX": {
          headers: __ResponseHeaders;
          content: {
            "application/json": boolean;
          };
        };
        /**
         * Other statuses
         */
        "default": {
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
interface __externalSchemas {}
