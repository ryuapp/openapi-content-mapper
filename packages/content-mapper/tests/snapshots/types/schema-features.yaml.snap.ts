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
    "UnderscoreAnchor": string;
    "UnderscoreReference": __externalSchemas["#_node"];
    "AnchoredNode": {
      "value"?: string;
      "next"?: __externalSchemas["#treeNode"];
    };
    "AnchorReference": __externalSchemas["#tree%4Eode"];
    "EmptyInferred": unknown;
    "EmptyExplicit": Record<string, unknown>;
    "EmptyPatterns": unknown;
    "EmptyDefs": unknown;
    "AdditionalFalse": unknown;
    "NestedBox": {
      "root"?: __externalSchemas["#/components/schemas/NestedBox/$defs/Node"];
    };
    "Node": {
      "next"?: components["schemas"]["Node"];
      "label"?: string;
    };
    "PatternMap": Record<string, string | number>;
    "OpenDictionary": Record<string, unknown>;
    "ClosedDictionary": {
      "id": string;
    };
    "MixedDictionary": Record<string, string | number | never>;
    "OpenObject": ({
      "id": string;
    } & Record<string, unknown>);
    "Choice": (string | number);
    "LongEnum": (
      "red"
      | "orange"
      | "yellow"
      | "green"
      | "blue"
      | "purple"
      | "gray"
      | "猫"
    );
    "LongChoice": (
      "a"
      | "b"
      | "c"
      | "d"
      | "e"
      | "f"
      | "g"
      | {
        "last": boolean;
      }
    );
    "CombinedPrimitives": (boolean) & (number) & (string);
    "CombinedNull": (null | number) & (string);
    "CombinedNullAndAny": (null) & (boolean) & (string);
    "CombinedFalse": (never | number) & (string);
    "CombinedFalseAndAny": (never) & (boolean) & (string);
    "CombinedTrue": (unknown) & (string);
    "CombinedAllOf": (number) & ("cat" | "dog") & (string);
    "CombinedObjects": ({
      "marker": "yes";
    }) & ({
      "a": number;
    } | {
      "b": boolean;
    });
    "Animal": ((__Discriminated<components["schemas"]["Cat"], "kind", "feline">) | (__Discriminated<components["schemas"]["Dog"], "kind", "puppy"> | __Discriminated<components["schemas"]["Dog"], "kind", "canine">));
    "AnimalAny": ((__Discriminated<components["schemas"]["Cat"], "kind", "Cat">) | (__Discriminated<components["schemas"]["Dog"], "kind", "Dog">));
    "AnchoredAnimal": ((__Discriminated<__externalSchemas["#catAnchor"], "kind", "feline"> | __Discriminated<__externalSchemas["#catAnchor"], "kind", "kitty">) | (__Discriminated<components["schemas"]["Dog"], "kind", "canine">));
    "EncodedAnimal": ((__Discriminated<components["schemas"]["Cat/Name"], "kind", "feline">));
    "Cat/Name": {
      "lives": number;
    };
    "Cat": {
      "lives": number;
    };
    "Dog": {
      "barks": boolean;
    };
    "NullableEnum": "cat" | null;
    "NullableTypedEnum": "cat" | "dog";
    "OpenStringEnum": "cat" | "dog";
    "ClosedStringEnum": "cat" | "dog";
    "QuotedWords": "don't" | "a,b" | "can\"t";
    "TaggedWords": "true" | "1.0" | "null" | "a,b" | "";
    "EscapedWords": "A" | "🐈" | "";
    "NumberEnum": 5 | 16 | 8 | 0.5 | 1e2;
    "PreciseFloat": 1.0000000000000001 | -0.5 | 2.0 | 1e400;
    "NestedEnum": ["cat", 1] | ["dog", 2];
    "MultilineEnum": "red" | "blue" | "green";
    "PlainLines": "this is a longer value" | "another value";
    "MultilineQuoted": "hello world" | "joinedwords";
    "Exact": {
      "kind": "cat";
      "values": [1, true];
    };
    "EmptyArrayConst": Array<never>;
    "EmptyArrayEnum": Array<never> | [1];
    "EmptyEnum": never;
    "EmptyNullableEnum": never;
    "EmptyOpenEnum": never;
    "Tuple": ([] | [string] | [string, number, ...unknown[]]);
    "StringList": Array<string>;
    "RestrictedList": (components["schemas"]["StringList"] & (Array<"red" | "blue">));
    "RestrictedTuple": (components["schemas"]["StringList"] & (([] | ["red", ...unknown[]])));
    "NullableStringList": (Array<string> | null);
    "RestrictedNullableList": (components["schemas"]["NullableStringList"] & ((Array<"red" | "blue"> | null)));
    "StringOrList": (Array<string> | string);
    "RestrictedStringOrList": (components["schemas"]["StringOrList"] & ((Array<"red" | "blue"> | string)));
    "ComposedStringOrList": (Array<string> | string | null);
    "RestrictedComposedList": (components["schemas"]["ComposedStringOrList"] & ((Array<"red" | "blue">) | Exclude<components["schemas"]["ComposedStringOrList"], unknown[]>));
    "RestrictedComposedWithRequired": (__RequiredOnObjects<components["schemas"]["ComposedStringOrList"], "id"> & ((Array<"red" | "blue">) | Exclude<__RequiredOnObjects<components["schemas"]["ComposedStringOrList"], "id">, unknown[]>));
    "ArrayOrObject": (Array<string> | {
      "id"?: string;
    } | null);
    "RequiredArrayOrObject": (__RequiredOnObjects<components["schemas"]["ArrayOrObject"], "id"> & ((Array<"red" | "blue">) | Exclude<__RequiredOnObjects<components["schemas"]["ArrayOrObject"], "id">, unknown[]>));
    "ArrayWithAdditionalChoice": (Array<string> | boolean);
    "RestrictedArrayWithChoice": (components["schemas"]["ArrayWithAdditionalChoice"] & ((Array<"red" | "blue">) | Exclude<components["schemas"]["ArrayWithAdditionalChoice"], unknown[]>));
    "Base": {
      "id"?: string;
      "label"?: string;
    };
    "ObjectWithItems": components["schemas"]["Base"];
    "RequiredTypedReference": (__RequiredOnObjects<components["schemas"]["Base"], "id"> & (Record<string, unknown>));
    "NullableObjectOneOf": (components["schemas"]["RequiredTypedReference"]) & ((Record<string, unknown> | null));
    "ObjectStringOrArray": (
      components["schemas"]["Base"]
      | string
      | Array<string>
      | null
    );
    "TypedObjectUnion": (components["schemas"]["ObjectStringOrArray"] & (Record<string, unknown>));
    "RequiredTypedObjectUnion": (__RequiredOnObjects<components["schemas"]["ObjectStringOrArray"], "id"> & (Record<string, unknown>));
    "Intermediate": (components["schemas"]["Base"]);
    "NestedRequired": __RequiredOnObjects<(__RequiredOnObjects<components["schemas"]["Intermediate"], "id" | "missing">), "id" | "missing">;
    "RequiredReference": (__RequiredOnObjects<components["schemas"]["Base"], "id" | "extra"> & ({
      "extra": boolean;
      "id": unknown;
    }));
    "ReferenceWithDefs": components["schemas"]["Base"];
    "RequiredReferenceWithDefs": (__RequiredOnObjects<components["schemas"]["Base"], "id">);
    "RequiredComposition": __RequiredOnObjects<(__RequiredOnObjects<components["schemas"]["Base"], "id" | "local" | "absent">) & ({
      "local": boolean;
      "own": number;
    }), "id" | "local" | "absent">;
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#_node": string;
  "#treeNode": {
    "value"?: string;
    "next"?: __externalSchemas["#treeNode"];
  };
  "#tree%4Eode": {
    "value"?: string;
    "next"?: __externalSchemas["#treeNode"];
  };
  "#/components/schemas/NestedBox/$defs/Node": {
    "child"?: __externalSchemas["#/components/schemas/NestedBox/$defs/Node"];
  };
  "#catAnchor": {
    "lives": number;
  };
}
