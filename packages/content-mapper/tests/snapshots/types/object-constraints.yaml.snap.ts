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
    "OptionalFilter": (({
      "mode"?: "low" | "high";
    }) | null);
    "Failure": ({
      "code": string;
      "message": string;
      "field": (string | null);
    } | null | Record<string, never>);
    "Task": (({
      "id": string;
      "strategy"?: ({
        "kind": "local" | "remote" | "batch";
      } | null);
      "options"?: (Record<string, unknown> | null);
    }) & ({
      "strategy": {
        "kind": "remote" | "batch";
      };
    } | (Record<"options", unknown> | unknown[] | string | number | boolean | null)));
    "SettingsUpdate": (({
      "label"?: string;
      "tags"?: Record<string, string>;
    }) & __AtLeastOneKey<"label" | "tags">);
    "Entry": {
      "enabled": boolean;
    };
    "NonEmptyDictionary": NonEmptyObject<Record<string, components["schemas"]["Entry"]>>;
    "Configuration": ({
      "preset"?: string;
      "plugins"?: (Array<string> | null);
      "template"?: string;
    }) & (({ "preset"?: never }) | (({ "plugins"?: never }) & ({ "template"?: never })));
    "Action": ((({
      "kind": "keep";
    }) & ({ "value"?: never })) | {
      "kind": "change";
      "value": number;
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
type __AtLeastOneKey<K extends string> = { [P in K]: Record<P, NonNullable<unknown> | null> }[K];
declare const __nonEmptyObject: unique symbol;
type NonEmptyObject<T extends object> = keyof T extends never ? never : T & { readonly [__nonEmptyObject]: never };
