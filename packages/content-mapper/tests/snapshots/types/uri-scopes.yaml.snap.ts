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
    "Record": {
      "label": __externalSchemas["#/components/schemas/Record/%24defs/Entry"];
      "child": __externalSchemas["#/components/schemas/Record/%24defs/Child"];
      "pointer": __externalSchemas["#/components/schemas/Record/$defs/Entry"];
      "next"?: components["schemas"]["Record"];
      "$id": string;
    };
    "RootEntry": boolean;
    "RootReference": components["schemas"]["RootEntry"];
    "ChildReference": __externalSchemas["#/components/schemas/Record/%24defs/Child"];
    "Unicode/日本~schema": "unicode";
    "UnicodeReference": components["schemas"]["Unicode/日本~schema"];
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/scoped": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Scoped record
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Record"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/components/schemas/Record/%24defs/Entry": {
    "name": string;
  };
  "#/components/schemas/Record/%24defs/Child": number;
  "#/components/schemas/Record/$defs/Entry": {
    "name": string;
  };
}
