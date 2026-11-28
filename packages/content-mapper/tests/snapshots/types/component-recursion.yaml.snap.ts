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
    "Before": Array<components["schemas"]["Root"]>;
    "Root": (string | __Container0);
    "Branch": {
      "children"?: __Container1;
      "self"?: components["schemas"]["Branch"];
    };
    "After": Array<components["schemas"]["Root"]>;
    "Dictionary": Record<string, components["schemas"]["Root"] | components["schemas"]["Branch"]>;
    "Derived": (Array<components["schemas"]["Root"]> | null);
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
interface __Container0 extends Array<components["schemas"]["Branch"]> {}
interface __Container1 extends Array<components["schemas"]["Root"]> {}
