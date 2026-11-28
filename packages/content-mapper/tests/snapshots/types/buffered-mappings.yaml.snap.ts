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
     * Shared defaults
     */
    "Defaults": Record<string, never>;
    /**
     * Shared defaults
     */
    "Data": {
      "zero": "zero";
      "one"?: number;
      "two"?: boolean;
      "three"?: string;
      "four"?: string;
      "five"?: string;
      "six"?: string;
      "seven"?: string;
      "eight": "eight";
      "nine"?: string;
      "ten"?: string;
      "eleven"?: string;
      "twelve"?: string;
      "thirteen"?: string;
      "fourteen"?: string;
      "fifteen"?: string;
      "sixteen": "sixteen";
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/buffered/{id}": {
    parameters: {
      path: {
        "id": number;
      };
      query?: {
        "limit"?: string;
      };
      header?: never;
      cookie?: never;
    };
    get: {
      parameters: {
        path: {
          "id": number;
        };
        query: {
          "limit": number;
        };
        header?: {
          "token"?: string;
        };
        cookie?: {
          "session"?: string;
        };
      };
      responses: {
        /**
         * Buffered 猫🐾
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Data"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
