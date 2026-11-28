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
    "Channel": (components["schemas"]["Mail"] | components["schemas"]["Stream"]) & ({
      "kind": string;
    });
    "Mail": {
      "kind": "mail";
      "address": string;
    };
    "Stream": {
      "kind": "stream";
      "topic": string;
    };
    "Delivery": (components["schemas"]["Channel"]);
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/delivery": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Selected channel
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": (components["schemas"]["Channel"]);
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
