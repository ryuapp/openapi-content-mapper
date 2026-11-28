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
    "Named": {
      "name": string;
    };
    "Numbered": {
      "id": number;
    };
    "Common": {
      "enabled"?: boolean;
    };
    "Exclusive": ((((components["schemas"]["Named"]) & (components["schemas"]["Common"])) & ({ "id"?: null | boolean | string | object })) | (((components["schemas"]["Numbered"]) & (components["schemas"]["Common"])) & ({ "name"?: null | boolean | number | object })));
    "Exclusion": (({
      "group": string;
      "include"?: boolean;
      "exclude"?: boolean;
    }) & ({ "include"?: never }) & ({ "exclude"?: never }));
    "ChannelSettings": {
      "enabled": boolean;
      "label"?: string;
    };
    "UpdateSettings": (((({
      "first"?: components["schemas"]["ChannelSettings"];
      "second"?: (components["schemas"]["ChannelSettings"]);
      "label"?: string;
    }) & __AtLeastOneKey<"first" | "second" | "label">)) & ({ "first"?: ({ "enabled": true }) } | { "second"?: ({ "enabled": true }) }));
    "OptionalSettings": (({
      "channel"?: {
        "enabled"?: boolean;
      };
    }) & ({ "channel"?: ({ "enabled"?: true }) }));
    "FiniteItems": (0 | 1) & (number);
    "UniqueReference": (([0] | [1] | [0, 1] | [1, 0]) | null);
    "UniqueEnum": ([] | ["a"] | ["b"] | ["c"] | ["d"] | ["a", "b"] | ["a", "c"] | ["a", "d"] | ["b", "a"] | ["b", "c"] | ["b", "d"] | ["c", "a"] | ["c", "b"] | ["c", "d"] | ["d", "a"] | ["d", "b"] | ["d", "c"]);
    "ImpossibleUnique": never;
    "LargeUnique": ([] | ["a" | "b" | "c" | "d" | "e"] | ["a" | "b" | "c" | "d" | "e", "a" | "b" | "c" | "d" | "e"]);
    "UpToTen": (
      []
      | [string]
      | [string, string]
      | [string, string, string]
      | [string, string, string, string]
      | [string, string, string, string, string]
      | [string, string, string, string, string, string]
      | [string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string, string]
      | [string, string, string, string, string, string, string, string, string, string]
    );
    "ExactlyTen": [string, string, string, string, string, string, string, string, string, string];
    "UpToEleven": Array<string>;
    "NonemptyName": string;
    "Dictionary": ((Record<string, string>) & { ""?: never });
    "ImplicitDictionary": (((Record<string, unknown>) & { ""?: never }) | unknown[] | string | number | boolean | null);
    "RefinedDictionary": (components["schemas"]["Named"] & ((((Record<string, unknown>) & { ""?: never }) | unknown[] | string | number | boolean | null)));
    "RequiredEmptyName": (({
      "": boolean;
    }) & { ""?: never });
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
type __AtLeastOneKey<K extends string> = { [P in K]: Record<P, NonNullable<unknown> | null> }[K];
