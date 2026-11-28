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
    "Pet": {
      "id": string;
      "name": "猫🐾";
      "link": "https://example.com/*pet*/";
      "age"?: (number | null);
    };
    "UniqueIds": ([] | [0] | [1] | [0, 1] | [1, 0]);
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/pets/{id}": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path: {
          "id": string;
        };
        query?: never;
        header?: never;
        cookie?: never;
      };
      responses: {
        /**
         * A pet
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Pet"];
          };
        };
        /**
         * Missing pet
         */
        404: {
          headers: __ResponseHeaders;
          content: {
            "application/json": "not found";
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {}
