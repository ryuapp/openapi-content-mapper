import { expectTypeOf, test } from "vite-plus/test";
import type { components } from "../snapshots/types/schema-matrix.yaml.snap.ts";

type Schemas = components["schemas"];

type A = { a: string };

type B = { b: number };

type Marker = { marker: boolean };

type OptionalRecord = { id?: string; count?: number };

type RequiredRecord = { id: string; count?: number };

interface Primitives {
  string: string;
  integer: number;
  number: number;
  boolean: boolean;
  object: Record<string, unknown>;
  array: unknown[];
  null: null;
}

type PrimitiveCases = { [K in keyof Primitives as `Type_${K}`]: Primitives[K] } & {
  [K in Exclude<keyof Primitives, "null"> as `Nullable_${K}`]: Primitives[K] | null;
};

interface BasicCases {
  Anything: unknown;
  Nothing: never;
  Unspecified: unknown;
  InferredEmptyObject: unknown;
  ExplicitEmptyObject: Record<string, unknown>;
  ObjectOptional: OptionalRecord;
  ObjectRequired: RequiredRecord;
  ObjectReadonly: { readonly id?: string; count?: number };
  ObjectDefaults: { flag: boolean; count: number; name: string };
  DictionaryUnknown: Record<string, unknown>;
  DictionaryString: Record<string, string>;
  DictionaryClosed: Record<string, never>;
  PatternDictionary: Record<string, string | number>;
  StringArray: string[];
  NestedArray: string[][];
  Tuple: [] | [string] | [string, number, ...unknown[]];
  ObjectArray: RequiredRecord[];
  EnumString: "a" | "b";
  EnumNullable: "a" | "b";
  EnumBoolean: boolean;
  EnumObject: { id: "a" } | { count: 1 };
  ConstArray: ["a", 1, false];
  ConstObject: { id: "a"; flags: [false, true] };
}

interface Literals {
  EnumString: "red" | "blue";
  EnumNumber: 1 | 2;
  EnumBoolean: false;
  EnumReference: "a" | "b";
  ConstString: "fixed";
  ConstObject: { kind: "fixed"; count: 1 };
  ConstArray: [1, "two"];
}

interface IntersectionCases {
  Objects: A & B;
  Primitives: never;
  Nullable: never;
  References: OptionalRecord & B;
}

interface UnionCases {
  Objects: A | B;
  Primitives: string | number;
  Nullable: A | null;
  References: OptionalRecord | B;
}

type Prefix<P extends string, T> = { [K in keyof T & string as `${P}_${K}`]: T[K] };

type CoreTypes = Pick<Primitives, "string" | "integer" | "boolean" | "array">;

type IntersectionCore = {
  [K in keyof CoreTypes as `Core_${K}_Objects`]: CoreTypes[K] & A & B;
} & {
  [K in keyof CoreTypes as `Core_${K}_Primitives`]: never;
} & {
  [K in keyof CoreTypes as `Core_${K}_References`]: CoreTypes[K] & RequiredRecord & B;
};

type UnionCore = {
  [K in keyof CoreTypes as `Core_${K}_Objects`]: CoreTypes[K] & (A | B);
} & {
  [K in keyof CoreTypes as `Core_${K}_Primitives`]: CoreTypes[K] & (string | number);
} & {
  [K in keyof CoreTypes as `Core_${K}_References`]: CoreTypes[K] & (RequiredRecord | B);
};

type WithObjectType<Cases> = { [K in keyof Cases]: Cases[K] & Record<string, unknown> };

type AllOf = Literals &
  IntersectionCases &
  Prefix<"Typed", WithObjectType<IntersectionCases>> &
  IntersectionCore & {
    RequiredReference: RequiredRecord;
    Properties: A & { enabled: boolean };
    NullableString: string;
    Nested_allOf: A & B & Marker;
    Nested_anyOf: (A | B) & Marker;
    Nested_oneOf: (A | B) & Marker;
  };

type AnyOf = Literals &
  UnionCases &
  Prefix<"Typed", WithObjectType<UnionCases>> &
  UnionCore & {
    RequiredReference: OptionalRecord;
    Properties: A & { enabled: boolean };
    NullableString: string;
    Nested_allOf: (A & B) | Marker;
    Nested_anyOf: A | B | Marker;
    Nested_oneOf: A | B | Marker;
  };

type OneOf = Literals &
  Omit<UnionCases, "References"> &
  Prefix<"Typed", WithObjectType<Omit<UnionCases, "References">>> &
  UnionCore & {
    References: OneOfReferences;
    Typed_References: OneOfReferences & Record<string, unknown>;
    RequiredReference: OptionalRecord;
    Properties: A & { enabled: boolean };
    NullableString: string;
    Nested_allOf: (A & B) | Marker;
    Nested_anyOf: A | B | Marker;
    Nested_oneOf: A | B | Marker;
  };

type OneOfReferences =
  | OptionalRecord
  | (B & ({ id: null | boolean | number | object } | { count: unknown }));

type Expected = PrimitiveCases &
  BasicCases &
  Prefix<"allOf", AllOf> &
  Prefix<"anyOf", AnyOf> &
  Prefix<"oneOf", OneOf>;

type Equal<Left, Right> = [Left] extends [Right] ? ([Right] extends [Left] ? true : false) : false;

type Mismatches<Actual, Target> = {
  [K in keyof Target]: K extends keyof Actual
    ? Equal<Actual[K], Target[K]> extends true
      ? never
      : K
    : K;
}[keyof Target];

test("every matrix schema has an independently specified type", () => {
  expectTypeOf<keyof Schemas>().toEqualTypeOf<keyof Expected>();
  expectTypeOf<Mismatches<Schemas, Expected>>().toBeNever();
  expectTypeOf<
    { [K in keyof Schemas]: 0 extends 1 & Schemas[K] ? K : never }[keyof Schemas]
  >().toBeNever();
});

test("matrix objects preserve optional, required and readonly properties", () => {
  expectTypeOf<Schemas["ObjectReadonly"]>().toEqualTypeOf<BasicCases["ObjectReadonly"]>();
  expectTypeOf<Schemas["ObjectDefaults"]>().toEqualTypeOf<BasicCases["ObjectDefaults"]>();
  const record = {} as Schemas["ObjectReadonly"];
  // @ts-expect-error readonly properties cannot be assigned
  record.id = "changed";
  // @ts-expect-error required properties survive references
  const missing: Schemas["allOf_RequiredReference"] = {};
  // @ts-expect-error tuple item types and lengths stay fixed
  const tuple: Schemas["Tuple"] = [1, "wrong"];
  void [record, missing, tuple];
});
