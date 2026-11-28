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
    "Codes": "USD" | "EUR";
    "Alias": components["schemas"]["Codes"];
    "Settings": Partial<Record<components["schemas"]["Alias"], boolean>>;
    "Mixed": Partial<Record<Extract<"USD" | 1 | null, string>, unknown>>;
    "Declared": ({
      "USD": string;
      "ZZZ"?: never;
    } & Partial<Record<Exclude<components["schemas"]["Codes"], "USD" | "ZZZ">, number>>);
    "Impossible": never;
    "Recursive": __Container0;
    "NoStringNames": Record<string, never>;
    "ImplicitObject": (Partial<Record<components["schemas"]["Codes"], unknown>> | unknown[] | string | number | boolean | null);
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
interface __Container0 {
  "USD"?: components["schemas"]["Recursive"];
  "EUR"?: components["schemas"]["Recursive"];
}
