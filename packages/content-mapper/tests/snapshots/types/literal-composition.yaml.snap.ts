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
    "EnumAnyOf": "red" | "blue";
    "EnumAllOf": "red" | "blue";
    "EnumOneOf": (string | number) & ("red" | "blue");
    "ConstString": "fixed";
    "ConstObject": {
      "kind": "fixed";
      "count": 1;
    };
    "ConstArray": [1, "two"];
    "EmptyString": "";
    "NullableEmptyString": ("" | null);
    "ImpossibleString": never;
    "ShortString": string;
    "StringOrNumber": (string | number);
    "EmptyStringOrNumber": ((components["schemas"]["StringOrNumber"]) & ("" | number | boolean | null | object));
    "UntypedLength": ("" | number | boolean | null | object);
    "EmptyLiteralFromEnum": "" | 1;
    "ImpossibleConst": never;
    "EmptyIntersection": (((string)) & ("" | number | boolean | null | object));
    "EmptyReferenceIntersection": (((components["schemas"]["StringOrNumber"]) & ("" | number | boolean | null | object)));
    "ExclusiveEmpty": ((("" | "full") & ("full")));
    "EmptyOrMode": ("" | "fast" | "slow");
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/literal": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query: {
          "mode": components["schemas"]["EnumAnyOf"];
        };
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * Constant payload
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["ConstObject"];
          };
        };
      };
    };
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": {
            "mode": components["schemas"]["EnumAnyOf"];
          };
        };
      };
      responses: {
        /**
         * Exact string
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["ConstString"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
