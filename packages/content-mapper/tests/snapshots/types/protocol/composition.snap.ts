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
    Choice: 1.5 | 2.5 | null;
    BlockEnum: "cat" | "small dog";
    OptionalText: (string | null);
    Dictionary: Record<string, number>;
    PatternDictionary: Record<string, string | number>;
    PatternAndAdditional: ({
      id?: string;
    } & Record<string, boolean | number>);
    MixedDictionary: ({
      label?: string;
    } & Record<string, unknown>);
    Closed: {
      label?: string;
    };
    SchemaBase: (string | null);
    MergedSchema: string;
    Always: unknown;
    Never: never;
    Exact: "cat";
    ExactObject: {
      "kind": "cat";
      "values": [1, true, null];
      "nested": {
        "name": "Demo";
      };
    };
    ComplexEnum: {
      "kind": "cat";
    } | {
      "kind": "dog";
    } | [1, 2] | Record<string, never>;
    Text: string;
    NamedChoice: (components["schemas"]["Text"] & ("cat" | "dog"));
    Base: string;
    Alias: string;
    Anything: unknown;
    UnspecifiedArray: Array<unknown>;
    Pair: ([] | [string] | [string, number, ...unknown[]]);
    LegacyTuple: [boolean, string];
    AnyOfWithCore: (number | boolean) & (string);
    OneOfWithCore: (number | boolean) & (string);
    AnyOfWithAllOf: (number) & (string) & ("cat" | "dog");
    ReadOnlyPet: {
      readonly id?: number;
    };
    Named: ({
      id?: number;
    }) & ({
      name: string;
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
