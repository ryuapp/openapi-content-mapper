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
    "Values": "red" | "blue" | 1 | "1" | false | null;
    "Direct": Exclude<"red" | "blue" | 1 | "1" | false | null, "blue" | 1 | null>;
    "Numeric": Exclude<1 | 2 | 2.5, 2>;
    "WideFilter": string;
    "ReferencedIntersection": Exclude<(components["schemas"]["Values"]) & ((components["schemas"]["WideFilter"]) & (unknown)), "blue" | "red" | "1">;
    "ReferenceSibling": Exclude<components["schemas"]["Values"], "blue" | null>;
    "Empty": Exclude<"red" | "blue", "red" | "blue">;
    "Colors": "red" | "blue";
    "Alternative": (Exclude<"red", "red"> | "red" | "blue");
    "Unmatched": "red" | "blue";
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
