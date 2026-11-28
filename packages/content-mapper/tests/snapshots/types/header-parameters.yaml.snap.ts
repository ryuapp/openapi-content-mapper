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
  "/search": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: never;
        header: {
          "X-Ids": Array<number>;
          "X-Filter"?: {
            "role": string;
            "active"?: boolean;
          };
        };
        cookie?: never;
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
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
