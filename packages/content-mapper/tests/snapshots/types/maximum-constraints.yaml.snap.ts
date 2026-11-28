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
    "Integers": -2 | -1 | 0 | 1 | 2;
    "ExclusiveIntegers": -1 | 0 | 1;
    "EightIntegers": 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
    "NineIntegers": number;
    "UpperOnly": number;
    "Fractions": number;
    "Singleton": 2.5e-1;
    "ImpossibleInteger": never;
    "ImpossibleNumber": never;
    "PreciseEndpoint": number;
    "LiteralNumbers": 0 | 0.5 | "text";
    "ImpossibleString": never;
    "ShortStrings": "a" | "🌟" | 1 | null;
    "PlainString": string;
    "LongConstant": never;
    "IntOrNull": (0 | 1 | null);
    "ArrayLimit": (([] | [unknown] | [unknown, unknown]) | Record<string, unknown> | string | number | boolean | null);
    "ArrayAllOf": (Array<string>) & ((([] | [unknown] | [unknown, unknown]) | Record<string, unknown> | string | number | boolean | null));
    "ArrayLiterals": Array<never> | ["a", "b"] | "text";
    "CountAllItems": ([string] | [string, string]);
    "CountTypedItems": ([string] | [string, string]);
    "ContainsLiterals": ["a", "b"] | false;
    "ImpossibleContains": never;
    "ClosedObject": (({
      "id": number;
      "left"?: string;
      "right"?: boolean;
    }) & (Partial<Record<"right", never>> | Partial<Record<"left", never>>));
    "Labels": "red" | "green" | "blue";
    "FiniteDictionary": ((Partial<Record<components["schemas"]["Labels"], string>>) & (Partial<Record<"green" | "blue", never>> | Partial<Record<"red" | "blue", never>> | Partial<Record<"red" | "green", never>>));
    "SaturatedObject": {
      "id": string;
      "extra"?: never;
    };
    "BaseObject": {
      "id"?: string;
      "extra"?: string;
    };
    "OpenObject": (({
      "id"?: string;
      "extra"?: string;
    }) & (Partial<Record<"extra", never>> | Partial<Record<"id", never>>));
    "Target": (Record<string, never> | __OnlyObjectKeys<__RequiredOnObjects<(__RequiredOnObjects<components["schemas"]["BaseObject"], "id">), "id">, "id">);
    "ImpossibleObject": never;
    "ObjectLiterals": Record<string, never> | {
      "a": 1;
    } | false;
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
type __OnlyObjectKeys<T, K extends string> = T extends readonly unknown[] ? T : T extends object ? Pick<T, Extract<K, keyof T>> & Record<Exclude<K, keyof T>, unknown> & Partial<Record<string extends keyof T ? never : Exclude<keyof T, K>, never>> : T;
