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
    "Atoms": (
      null
      | null
      | null
      | true
      | true
      | true
      | false
      | false
      | false
    );
    "Words": (
      "nULL"
      | "tRUE"
      | "fALSE"
      | "nulls"
      | "truex"
      | "falsehood"
      | "NaN"
      | "Infinity"
      | "yes"
      | "off"
    );
    "ForcedStrings": "null" | "true" | "false";
    "Identifiers": {
      "none": "none";
      "time": "none";
      "field": "true";
      "nULL": null;
      "tRUE": true;
      "fALSE": false;
    };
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
