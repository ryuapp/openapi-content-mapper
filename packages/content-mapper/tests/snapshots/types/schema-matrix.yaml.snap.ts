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
    "Type_string": string;
    "Nullable_string": (string | null);
    "Type_integer": number;
    "Nullable_integer": (number | null);
    "Type_number": number;
    "Nullable_number": (number | null);
    "Type_boolean": boolean;
    "Nullable_boolean": (boolean | null);
    "Type_object": Record<string, unknown>;
    "Nullable_object": (Record<string, unknown> | null);
    "Type_array": Array<unknown>;
    "Nullable_array": (Array<unknown> | null);
    "Type_null": null;
    "Anything": unknown;
    "Nothing": never;
    "Unspecified": unknown;
    "InferredEmptyObject": unknown;
    "ExplicitEmptyObject": Record<string, unknown>;
    "ObjectOptional": {
      "id"?: string;
      "count"?: number;
    };
    "ObjectRequired": {
      "id": string;
      "count"?: number;
    };
    "ObjectReadonly": {
      readonly "id"?: string;
      "count"?: number;
    };
    "ObjectDefaults": {
      "flag": boolean;
      "count": number;
      "name": string;
    };
    "DictionaryUnknown": Record<string, unknown>;
    "DictionaryString": Record<string, string>;
    "DictionaryClosed": Record<string, never>;
    "PatternDictionary": Record<string, string | number>;
    "StringArray": Array<string>;
    "NestedArray": Array<Array<string>>;
    "Tuple": ([] | [string] | [string, number, ...unknown[]]);
    "ObjectArray": Array<components["schemas"]["ObjectRequired"]>;
    "EnumString": "a" | "b";
    "EnumNullable": "a" | "b";
    "EnumBoolean": false | true;
    "EnumObject": {
      "id": "a";
    } | {
      "count": 1;
    };
    "ConstArray": ["a", 1, false];
    "ConstObject": {
      "id": "a";
      "flags": [false, true];
    };
    "allOf_EnumString": "red" | "blue";
    "allOf_EnumNumber": 1 | 2;
    "allOf_EnumBoolean": false;
    "allOf_EnumReference": "a" | "b";
    "allOf_ConstString": "fixed";
    "allOf_ConstObject": {
      "kind": "fixed";
      "count": 1;
    };
    "allOf_ConstArray": [1, "two"];
    "allOf_Objects": ({
      "a": string;
    }) & ({
      "b": number;
    });
    "allOf_Typed_Objects": ({
      "a": string;
    }) & ({
      "b": number;
    }) & (Record<string, unknown>);
    "allOf_Primitives": (string) & (number);
    "allOf_Typed_Primitives": (string) & (number) & (Record<string, unknown>);
    "allOf_Nullable": ({
      "a": string;
    }) & (null);
    "allOf_Typed_Nullable": ({
      "a": string;
    }) & (null) & (Record<string, unknown>);
    "allOf_References": (components["schemas"]["ObjectOptional"]) & ({
      "b": number;
    });
    "allOf_Typed_References": (components["schemas"]["ObjectOptional"]) & ({
      "b": number;
    }) & (Record<string, unknown>);
    "allOf_RequiredReference": __RequiredOnObjects<(__RequiredOnObjects<components["schemas"]["ObjectOptional"], "id">), "id">;
    "allOf_Properties": ({
      "a": string;
    }) & ({
      "enabled": boolean;
    });
    "allOf_NullableString": (string) & ((string | null));
    "allOf_Core_string_Objects": ({
      "a": string;
    }) & ({
      "b": number;
    }) & (string);
    "allOf_Core_string_Primitives": (string) & (number) & (string);
    "allOf_Core_string_References": (components["schemas"]["ObjectRequired"]) & ({
      "b": number;
    }) & (string);
    "allOf_Core_integer_Objects": ({
      "a": string;
    }) & ({
      "b": number;
    }) & (number);
    "allOf_Core_integer_Primitives": (string) & (number) & (number);
    "allOf_Core_integer_References": (components["schemas"]["ObjectRequired"]) & ({
      "b": number;
    }) & (number);
    "allOf_Core_boolean_Objects": ({
      "a": string;
    }) & ({
      "b": number;
    }) & (boolean);
    "allOf_Core_boolean_Primitives": (string) & (number) & (boolean);
    "allOf_Core_boolean_References": (components["schemas"]["ObjectRequired"]) & ({
      "b": number;
    }) & (boolean);
    "allOf_Core_array_Objects": ({
      "a": string;
    }) & ({
      "b": number;
    }) & (Array<unknown>);
    "allOf_Core_array_Primitives": (string) & (number) & (Array<unknown>);
    "allOf_Core_array_References": (components["schemas"]["ObjectRequired"]) & ({
      "b": number;
    }) & (Array<unknown>);
    "allOf_Nested_allOf": (({
      "a": string;
    }) & ({
      "b": number;
    })) & ({
      "marker": boolean;
    });
    "allOf_Nested_anyOf": (({
      "a": string;
    } | {
      "b": number;
    })) & ({
      "marker": boolean;
    });
    "allOf_Nested_oneOf": (({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object })))) & ({
      "marker": boolean;
    });
    "anyOf_EnumString": "red" | "blue";
    "anyOf_EnumNumber": 1 | 2;
    "anyOf_EnumBoolean": false;
    "anyOf_EnumReference": "a" | "b";
    "anyOf_ConstString": "fixed";
    "anyOf_ConstObject": {
      "kind": "fixed";
      "count": 1;
    };
    "anyOf_ConstArray": [1, "two"];
    "anyOf_Objects": ({
      "a": string;
    } | {
      "b": number;
    });
    "anyOf_Typed_Objects": ({
      "a": string;
    } | {
      "b": number;
    }) & (Record<string, unknown>);
    "anyOf_Primitives": (string | number);
    "anyOf_Typed_Primitives": (string | number) & (Record<string, unknown>);
    "anyOf_Nullable": ({
      "a": string;
    } | null);
    "anyOf_Typed_Nullable": ({
      "a": string;
    } | null) & (Record<string, unknown>);
    "anyOf_References": (components["schemas"]["ObjectOptional"] | {
      "b": number;
    });
    "anyOf_Typed_References": (components["schemas"]["ObjectOptional"] | {
      "b": number;
    }) & (Record<string, unknown>);
    "anyOf_RequiredReference": (components["schemas"]["ObjectOptional"]);
    "anyOf_Properties": ({
      "a": string;
    }) & ({
      "enabled": boolean;
    });
    "anyOf_NullableString": (string) & ((string | null));
    "anyOf_Core_string_Objects": ({
      "a": string;
    } | {
      "b": number;
    }) & (string);
    "anyOf_Core_string_Primitives": (string | number) & (string);
    "anyOf_Core_string_References": (components["schemas"]["ObjectRequired"] | {
      "b": number;
    }) & (string);
    "anyOf_Core_integer_Objects": ({
      "a": string;
    } | {
      "b": number;
    }) & (number);
    "anyOf_Core_integer_Primitives": (string | number) & (number);
    "anyOf_Core_integer_References": (components["schemas"]["ObjectRequired"] | {
      "b": number;
    }) & (number);
    "anyOf_Core_boolean_Objects": ({
      "a": string;
    } | {
      "b": number;
    }) & (boolean);
    "anyOf_Core_boolean_Primitives": (string | number) & (boolean);
    "anyOf_Core_boolean_References": (components["schemas"]["ObjectRequired"] | {
      "b": number;
    }) & (boolean);
    "anyOf_Core_array_Objects": ({
      "a": string;
    } | {
      "b": number;
    }) & (Array<unknown>);
    "anyOf_Core_array_Primitives": (string | number) & (Array<unknown>);
    "anyOf_Core_array_References": (components["schemas"]["ObjectRequired"] | {
      "b": number;
    }) & (Array<unknown>);
    "anyOf_Nested_allOf": (({
      "a": string;
    }) & ({
      "b": number;
    }) | {
      "marker": boolean;
    });
    "anyOf_Nested_anyOf": ({
      "a": string;
    } | {
      "b": number;
    } | {
      "marker": boolean;
    });
    "anyOf_Nested_oneOf": (({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) | {
      "marker": boolean;
    });
    "oneOf_EnumString": (string) & ("red" | "blue");
    "oneOf_EnumNumber": (number) & (1 | 2);
    "oneOf_EnumBoolean": (boolean) & (false);
    "oneOf_EnumReference": (components["schemas"]["EnumString"]) & ("a" | "b");
    "oneOf_ConstString": (string) & ("fixed");
    "oneOf_ConstObject": ({
      "kind"?: string;
      "count"?: number;
    }) & ({
      "kind": "fixed";
      "count": 1;
    });
    "oneOf_ConstArray": (Array<unknown>) & ([1, "two"]);
    "oneOf_Objects": ({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object })));
    "oneOf_Typed_Objects": ({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) & (Record<string, unknown>);
    "oneOf_Primitives": (string | number);
    "oneOf_Typed_Primitives": (string | number) & (Record<string, unknown>);
    "oneOf_Nullable": ({
      "a": string;
    } | null);
    "oneOf_Typed_Nullable": ({
      "a": string;
    } | null) & (Record<string, unknown>);
    "oneOf_References": (components["schemas"]["ObjectOptional"] | (({
      "b": number;
    }) & ({ "id": null | boolean | number | object } | { "count": unknown })));
    "oneOf_Typed_References": (components["schemas"]["ObjectOptional"] | (({
      "b": number;
    }) & ({ "id": null | boolean | number | object } | { "count": unknown }))) & (Record<string, unknown>);
    "oneOf_RequiredReference": (components["schemas"]["ObjectOptional"]);
    "oneOf_Properties": ({
      "a": string;
    }) & ({
      "enabled": boolean;
    });
    "oneOf_NullableString": (string) & ((string | null));
    "oneOf_Core_string_Objects": ({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) & (string);
    "oneOf_Core_string_Primitives": (string | number) & (string);
    "oneOf_Core_string_References": (components["schemas"]["ObjectRequired"] | (({
      "b": number;
    }) & ({ "id"?: null | boolean | number | object } | { "count": unknown }))) & (string);
    "oneOf_Core_integer_Objects": ({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) & (number);
    "oneOf_Core_integer_Primitives": (string | number) & (number);
    "oneOf_Core_integer_References": (components["schemas"]["ObjectRequired"] | (({
      "b": number;
    }) & ({ "id"?: null | boolean | number | object } | { "count": unknown }))) & (number);
    "oneOf_Core_boolean_Objects": ({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) & (boolean);
    "oneOf_Core_boolean_Primitives": (string | number) & (boolean);
    "oneOf_Core_boolean_References": (components["schemas"]["ObjectRequired"] | (({
      "b": number;
    }) & ({ "id"?: null | boolean | number | object } | { "count": unknown }))) & (boolean);
    "oneOf_Core_array_Objects": ({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) & (Array<unknown>);
    "oneOf_Core_array_Primitives": (string | number) & (Array<unknown>);
    "oneOf_Core_array_References": (components["schemas"]["ObjectRequired"] | (({
      "b": number;
    }) & ({ "id"?: null | boolean | number | object } | { "count": unknown }))) & (Array<unknown>);
    "oneOf_Nested_allOf": (((({
      "a": string;
    }) & ({
      "b": number;
    })) & ({ "marker"?: null | string | number | object })) | {
      "marker": boolean;
    });
    "oneOf_Nested_anyOf": (({
      "a": string;
    } | {
      "b": number;
    }) | {
      "marker": boolean;
    });
    "oneOf_Nested_oneOf": (({
      "a": string;
    } | (({
      "b": number;
    }) & ({ "a"?: null | boolean | number | object }))) | {
      "marker": boolean;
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
