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
    "QuotedRecord": {
      "it's: field": "it's # literal" | "it's, literal" | "it's: literal";
      "it's, field": "it's [literal]";
      "it's # field": "it's {literal}";
      "continued"?: "first second's # literal";
      "emptyLiteral"?: "";
      "emptyFolded"?: "";
      "emptyKept"?: "\n";
      "numericString"?: "001";
      "flagString"?: "true";
      "escapes"?: "A猫🐱";
    };
    "MultiFlow": "it's # literal" | "it's, literal" | "it's: literal";
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/quotes": {
    parameters: __EmptyParameters;
    /**
     * It's a description # not a comment
     */
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * A folded description with another line.
         * A new paragraph.
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["QuotedRecord"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
