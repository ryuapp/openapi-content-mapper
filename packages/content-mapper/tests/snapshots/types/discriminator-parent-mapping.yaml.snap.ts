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
    "Child": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Base"], "kind">, "kind">) & (__OmitDiscriminator<{
      "kind": string;
      "value": number;
      "next"?: components["schemas"]["Child"];
    }, "kind">) & ({
      "kind": "#sample.Child" | "child/alias~#%";
    });
    "ChildAlias": components["schemas"]["Child"];
    "Leaf": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Child"], "kind">, "kind">) & (__OmitDiscriminator<{
      "kind": string;
      "detail": string;
    }, "kind">) & ({
      "kind": "#sample.Leaf";
    });
    "OwnDiscriminator": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Base"], "kind">, "kind">) & ({
      "kind": "#sample.Own";
    });
    "Standalone": {
      readonly "kind": "#sample.Standalone";
    };
    "Base": {
      readonly "id": string;
      "kind": string;
    };
    "Left": {
      "kind": "#sample.Left";
      "next"?: components["schemas"]["Right"];
    };
    "Right": {
      "kind": "#sample.Right";
      "next"?: components["schemas"]["Left"];
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/children": {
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
         * Child
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/6"];
          };
        };
      };
    };
  };
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/6": __externalSchemas["#/x-openapi-content-mapper-projections/7"];
  "#/x-openapi-content-mapper-projections/1": (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-projections/2"], "kind">, "kind">) & (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-projections/3"], "kind">, "kind">) & ({
    "kind": "#sample.Child" | "child/alias~#%";
  });
  "#/x-openapi-content-mapper-projections/7": (__OmitDiscriminator<__RequiredOnObjects<components["schemas"]["Base"], "kind">, "kind">) & (__OmitDiscriminator<__RequiredOnObjects<__externalSchemas["#/x-openapi-content-mapper-projections/8"], "kind">, "kind">) & ({
    "kind": "#sample.Child" | "child/alias~#%";
  });
  "#/x-openapi-content-mapper-projections/2": __externalSchemas["#/x-openapi-content-mapper-projections/4"];
  "#/x-openapi-content-mapper-projections/3": {
    "kind": string;
    "value": number;
    "next"?: __externalSchemas["#/x-openapi-content-mapper-projections/5"];
  };
  "#/x-openapi-content-mapper-projections/8": {
    "kind": string;
    "value": number;
    "next"?: __externalSchemas["#/x-openapi-content-mapper-projections/9"];
  };
  "#/x-openapi-content-mapper-projections/4": {
    "kind": string;
  };
  "#/x-openapi-content-mapper-projections/5": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/9": __externalSchemas["#/x-openapi-content-mapper-projections/7"];
}
