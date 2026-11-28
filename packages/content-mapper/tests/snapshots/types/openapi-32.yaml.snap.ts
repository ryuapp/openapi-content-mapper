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
      "id": string;
      "note"?: (string | null);
    };
    "Known": {
      "kind": "known";
      "value": number;
    };
    "Other": {
      "kind"?: string;
      "reason": string;
    };
    "Event": (((components["schemas"]["Known"]) & ({ "reason"?: null | boolean | number | object })) | components["schemas"]["Other"]);
    "NamedFallback": (components["schemas"]["Known"] | components["schemas"]["Other"]);
  };
  responses: never;
  parameters: {
    "Filters": {
      "term": string;
      "active"?: boolean;
    };
  };
  requestBodies: never;
  headers: never;
  pathItems: never;
  mediaTypes: {
    "Text": string;
    "Filters": {
      "term": string;
      "active"?: boolean;
    };
    "Stream": Array<components["schemas"]["Record"]>;
    "StreamAlias": Array<components["schemas"]["Record"]>;
    "Unknown": unknown;
  };
}
export interface paths {
  "/records/{id}": {
    parameters: {
      path: {
        "id": string;
      };
      query?: never;
      header?: never;
      cookie?: never;
    };
    query: {
      parameters: paths["/records/{id}"]["parameters"];
      requestBody: {
        content: {
          "application/json": {
            "limit": number;
          };
        };
      };
      responses: {
        /**
         * Records
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": Array<components["schemas"]["Record"]>;
          };
        };
      };
    };
    additionalOperations: {
      "COPY": {
        parameters: {
          path: {
            "id": string;
          };
          query?: never;
          header: {
            "Destination": string;
          };
          cookie?: never;
        };
        responses: {
          /**
           * Copied
           */
          201: {
            headers: __ResponseHeaders;
            content: {
              "application/json": components["schemas"]["Record"];
            };
          };
        };
      };
      "x-PROBE": {
        parameters: paths["/records/{id}"]["parameters"];
        responses: {
          /**
           * Probed
           */
          204: {
            headers: __ResponseHeaders;
            content?: never;
          };
        };
      };
    };
  };
  "/search": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: never;
        header?: never;
        cookie?: never;
        querystring: {
          "term": string;
          "active"?: boolean;
        };
      };
      responses: {
        /**
         * Found
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": number;
          };
        };
      };
    };
  };
  "/json-search": {
    parameters: __EmptyParameters;
    get: {
      parameters: {
        path?: never;
        query?: never;
        header?: never;
        cookie?: never;
        querystring?: {
          "ids": Array<number>;
        };
      };
      responses: {
        /**
         * Found
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": boolean;
          };
        };
      };
    };
  };
  "/events": {
    parameters: __EmptyParameters;
    get: {
      parameters: __EmptyParameters;
      responses: {
        /**
         * Stream
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/x-ndjson": Array<components["schemas"]["Record"]>;
            "text/event-stream": Array<components["schemas"]["Record"]>;
          };
        };
      };
    };
  };
  "/combined": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/jsonl": (Array<{
            "id": string;
          }>) & Array<{
            "count": number;
          }>;
        };
      };
      responses: {
        /**
         * Stored
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
  "/plain": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody?: {
        content: {
          "text/plain": string;
        };
      };
      responses: {
        /**
         * Stored
         */
        204: {
          headers: __ResponseHeaders;
          content?: never;
        };
      };
    };
  };
}
export interface webhooks {
  "changed": {
    parameters: __EmptyParameters;
    additionalOperations: {
      "NOTIFY": {
        parameters: __EmptyParameters;
        requestBody?: {
          content: {
            "application/json": components["schemas"]["Record"];
          };
        };
        responses: {
          /**
           * Accepted
           */
          204: {
            headers: __ResponseHeaders;
            content?: never;
          };
        };
      };
    };
  };
}
interface __externalSchemas {}
