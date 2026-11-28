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
    "Base": {
      "id": string;
    };
    "ObjectAllOf": (components["schemas"]["Base"]) & ({
      "name": string;
    }) & (Record<string, unknown>);
    "ObjectAnyOf": (components["schemas"]["Base"] | {
      "name": string;
    }) & (Record<string, unknown>);
    "ObjectOneOf": (((components["schemas"]["Base"]) & ({ "name"?: null | boolean | number | object })) | (({
      "name": string;
    }) & ({ "id"?: null | boolean | number | object }))) & (Record<string, unknown>);
    "EmptyPropertiesAllOf": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "EmptyPatternsAnyOf": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "EmptyDefsOneOf": (components["schemas"]["Base"]) & (Record<string, unknown>);
    "InferredEmptyAllOf": (components["schemas"]["Base"]);
    "PropertiesAllOf": (__RequiredOnObjects<components["schemas"]["Base"], "enabled">) & ({
      "enabled": boolean;
    });
    "DictionaryAllOf": (components["schemas"]["Base"]) & (Record<string, string>);
    "TypedReference": (components["schemas"]["Base"] & (Record<string, unknown>));
    "EmptyPropertiesReference": (components["schemas"]["Base"] & (Record<string, unknown>));
    "NullableObjectAllOf": (components["schemas"]["Base"]) & ((Record<string, unknown> | null));
    "NullableObjectAnyOf": (components["schemas"]["Base"] | null) & ((Record<string, unknown> | null));
    "TypelessObjectChoice": (({
      "id"?: string;
    }) extends infer Shape ? ((string | {
      "id": unknown;
    })) extends infer T ? unknown extends T ? Shape | unknown[] | string | number | boolean | null : T extends readonly unknown[] ? T : T extends object ? T & Shape : T : never : never);
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/records": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Record
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["ObjectAllOf"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
