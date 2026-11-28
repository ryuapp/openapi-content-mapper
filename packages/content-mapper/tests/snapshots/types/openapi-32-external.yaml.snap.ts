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
    "Known": number;
    "Other": string;
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/named": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Named external discriminator
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/NamedEvent"];
          };
        };
      };
    };
  };
  "/external": {
    parameters: __EmptyParameters;
    query: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Stream
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/jsonl": Array<__externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Event"]>;
          };
        };
      };
    };
    additionalOperations: {
      "x-CUSTOM": {
        parameters: __EmptyParameters;
        responses: {
          /**
           * Event
           */
          200: {
            headers: __ResponseHeaders;
            content: {
              "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Event"];
            };
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/0/components/schemas/NamedEvent": (((__externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Known"]) & ({ "reason"?: null | boolean | number | object })) | __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Other"]);
  "#/x-openapi-content-mapper-documents/0/components/schemas/Event": (((__externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Known"]) & ({ "reason"?: null | boolean | number | object })) | __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Other"]);
  "#/x-openapi-content-mapper-documents/0/components/schemas/Known": {
    "kind": "known";
    "value": number;
  };
  "#/x-openapi-content-mapper-documents/0/components/schemas/Other": {
    "kind"?: string;
    "reason": string;
  };
}
