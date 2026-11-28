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
  "/literal": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Status
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "ok" | "ng";
          };
        };
        /**
         * Error
         */
        400: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "bad";
          };
        };
      };
    };
  };
  "/constant": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Ready
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "ready";
          };
        };
      };
    };
  };
  "/ranges": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Exact
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "exact";
          };
        };
        /**
         * Other successes
         */
        "2XX": {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "accepted";
          };
        };
        /**
         * Fallback
         */
        "default": {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "unexpected";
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
         * Multiple representations
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "ok";
            "application/json": {
              "ok": boolean;
            };
          };
        };
      };
    };
  };
  "/text-formats": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Text representations
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "Text/Plain; charset=utf-8": "plain";
            "text/csv": "csv";
          };
        };
      };
    };
  };
  "/unknown": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Unspecified text
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": unknown;
          };
        };
      };
    };
  };
  "/non-string": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * A serialized number
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": number;
          };
        };
      };
    };
  };
  "/empty": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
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
    head: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Headers only
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/plain": "ready";
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
