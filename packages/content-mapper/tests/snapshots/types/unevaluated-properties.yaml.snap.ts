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
    "Dictionary": Record<string, string>;
    "Open": Record<string, unknown>;
    "Empty": Record<string, never>;
    "Base": {
      "id": number;
    };
    "Closed": (components["schemas"]["Base"]) & ({
      "name": string;
    }) & ({
      "name"?: unknown;
      "id"?: unknown;
    });
    "Reference": (components["schemas"]["Base"] & ({
      "id"?: unknown;
    }));
    "Mixed": (components["schemas"]["Base"]) & (({
      "id"?: unknown;
    } & Record<string, (string | number)>));
    "AlreadyEvaluated": (Record<string, number>);
    "Nested": {
      "value": components["schemas"]["Closed"];
    };
    "Conditional": (components["schemas"]["Base"] | {
      "name": string;
    });
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
interface __externalSchemas {}
