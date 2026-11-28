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
    "Tree": {
      "data": string;
      "children"?: Array<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-0"]>;
    };
    "Colored": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-1"], "color"> & ({
      "color": "red" | "blue";
      "data"?: unknown;
      "children"?: unknown;
    }));
    "Tagged": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-2"], "tag"> & ({
      "tag": number;
    }));
    "Fallback": __externalSchemas["#/x-openapi-content-mapper-documents/dynamic-0"];
    "Plain": {
      "name": string;
    };
    "StaticFallback": components["schemas"]["Plain"];
    "StaticAnchor": string;
    "StaticAnchorFallback": components["schemas"]["StaticAnchor"];
    "Both": (components["schemas"]["Plain"] & ((__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-0"])));
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export type paths = Record<string, never>;
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/dynamic-0": {
    "data": string;
    "children"?: __Container0;
  };
  "#/x-openapi-content-mapper-documents/dynamic-1": {
    "data": string;
    "children"?: __Container1;
  };
  "#/x-openapi-content-mapper-documents/dynamic-2": {
    "data": string;
    "children"?: __Container2;
  };
}
interface __Container0 extends Array<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-0"]> {}
interface __Container1 extends Array<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-3"]> {}
interface __Container2 extends Array<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-4"]> {}
interface __externalSchemas {
  "#/x-openapi-content-mapper-documents/dynamic-3": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-1"], "color"> & ({
    "color": "red" | "blue";
    "data"?: unknown;
    "children"?: unknown;
  }));
  "#/x-openapi-content-mapper-documents/dynamic-4": (__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-documents/dynamic-2"], "tag"> & ({
    "tag": number;
  }));
}
