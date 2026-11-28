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
  schemas: never;
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/event": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Record"];
        };
      };
      responses: {
        /**
         * Event
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/1"];
          };
        };
      };
    };
  };
  "/record": {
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
            "application/json": __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Record"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/0/components/schemas/Record": {
    "id": string;
    "detail": __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Detail"];
  };
  "#/x-openapi-content-mapper-documents/1": {
    "payload": __externalSchemas["#/x-openapi-content-mapper-documents/1/$defs/Payload"];
    "part": __externalSchemas["#/x-openapi-content-mapper-documents/1/%24defs/Part"];
    "origin": __externalSchemas["#/x-openapi-content-mapper-documents/0/components/schemas/Record"];
    "next"?: __externalSchemas["#/x-openapi-content-mapper-documents/1"];
  };
  "#/x-openapi-content-mapper-documents/0/components/schemas/Detail": number;
  "#/x-openapi-content-mapper-documents/1/$defs/Payload": {
    "name": string;
  };
  "#/x-openapi-content-mapper-documents/1/%24defs/Part": boolean;
}
