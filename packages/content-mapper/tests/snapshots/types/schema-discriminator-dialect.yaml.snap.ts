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
    "Message": {
      "type"?: "message";
      "content": string;
      "metadata": string;
    };
    "Input": (components["schemas"]["Message"]);
    "Created": {
      "type": "response.created";
      "id": string;
    };
    "Event": (components["schemas"]["Created"]);
    "Image": (((Record<"image_url", unknown> | unknown[] | string | number | boolean | null) | (Record<"file_id", unknown> | unknown[] | string | number | boolean | null)) & ({
      "image_url"?: string;
      "file_id"?: string;
    })) & ({ "image_url"?: never } | { "file_id"?: never });
    "Files": ((Record<"ids", unknown> | unknown[] | string | number | boolean | null) | (Record<"count", unknown> | unknown[] | string | number | boolean | null)) & (({
      "ids"?: Array<string>;
      "count"?: number;
    } | null));
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/responses": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/0"];
        };
      };
      responses: {
        /**
         * Stream
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "text/event-stream": components["schemas"]["Event"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": Array<__externalSchemas["#/x-openapi-content-mapper-projections/1"]>;
  "#/x-openapi-content-mapper-projections/1": __externalSchemas["#/x-openapi-content-mapper-projections/2"];
  "#/x-openapi-content-mapper-projections/2": (__externalSchemas["#/x-openapi-content-mapper-projections/3"]);
  "#/x-openapi-content-mapper-projections/3": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
  "#/x-openapi-content-mapper-projections/4": {
    "type"?: "message";
    "content": string;
    "metadata"?: string;
  };
}
