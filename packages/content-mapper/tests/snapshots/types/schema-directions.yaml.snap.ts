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
    "ServerId": string;
    "Secret": string;
    "User": {
      "id": components["schemas"]["ServerId"];
      "name": string;
      "password": components["schemas"]["Secret"];
      "profile"?: components["schemas"]["Profile"];
      "children"?: __Container0;
      "byName"?: __Container1;
      "pair"?: __Container2;
    };
    "Profile": {
      readonly "createdAt": string;
      "token": string;
      "enabled": boolean;
    };
    "Composed": (components["schemas"]["User"]) & ({
      readonly "trace": string;
      "key": string;
    });
    "Binary": string;
    "Encoded": string;
    "Upload": {
      readonly "id"?: string;
      "file": components["schemas"]["Binary"];
      "raw": unknown;
      "encoded": components["schemas"]["Encoded"];
      "files"?: Array<components["schemas"]["Binary"]>;
      "optionalFile"?: (string | null);
      "mixedFile"?: (string | number | null);
    };
  };
  responses: never;
  parameters: never;
  requestBodies: never;
  headers: never;
  pathItems: never;
}
export interface paths {
  "/users": {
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
         * User
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/10"];
          };
        };
      };
    };
  };
  "/composed": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/20"];
        };
      };
      responses: {
        /**
         * Composed
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/24"];
          };
        };
      };
    };
  };
  "/upload": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "multipart/form-data": __externalSchemas["#/x-openapi-content-mapper-projections/28"];
        };
      };
      responses: {
        /**
         * Upload
         */
        200: {
          headers: __ResponseHeaders;
          content: {
            "application/json": components["schemas"]["Upload"];
          };
        };
      };
    };
  };
  "/upload-json": {
    parameters: __EmptyParameters;
    post: {
      parameters: __EmptyParameters;
      requestBody: {
        content: {
          "application/json": __externalSchemas["#/x-openapi-content-mapper-projections/37"];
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
}
export type webhooks = Record<string, never>;
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/0": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/10": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
  "#/x-openapi-content-mapper-projections/20": __externalSchemas["#/x-openapi-content-mapper-projections/21"];
  "#/x-openapi-content-mapper-projections/24": __externalSchemas["#/x-openapi-content-mapper-projections/25"];
  "#/x-openapi-content-mapper-projections/28": __externalSchemas["#/x-openapi-content-mapper-projections/29"];
  "#/x-openapi-content-mapper-projections/37": __externalSchemas["#/x-openapi-content-mapper-projections/38"];
  "#/x-openapi-content-mapper-projections/1": {
    "name": string;
    "password": components["schemas"]["Secret"];
    "profile"?: __externalSchemas["#/x-openapi-content-mapper-projections/2"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/3"];
    "byName"?: __externalSchemas["#/x-openapi-content-mapper-projections/4"];
    "pair"?: __externalSchemas["#/x-openapi-content-mapper-projections/5"];
  };
  "#/x-openapi-content-mapper-projections/11": {
    "id": components["schemas"]["ServerId"];
    "name": string;
    "profile"?: __externalSchemas["#/x-openapi-content-mapper-projections/12"];
    "children"?: __externalSchemas["#/x-openapi-content-mapper-projections/13"];
    "byName"?: __externalSchemas["#/x-openapi-content-mapper-projections/14"];
    "pair"?: __externalSchemas["#/x-openapi-content-mapper-projections/15"];
  };
  "#/x-openapi-content-mapper-projections/21": (__externalSchemas["#/x-openapi-content-mapper-projections/22"]) & (__externalSchemas["#/x-openapi-content-mapper-projections/23"]);
  "#/x-openapi-content-mapper-projections/25": (__externalSchemas["#/x-openapi-content-mapper-projections/26"]) & (__externalSchemas["#/x-openapi-content-mapper-projections/27"]);
  "#/x-openapi-content-mapper-projections/29": {
    "file": __externalSchemas["#/x-openapi-content-mapper-projections/30"];
    "raw": __externalSchemas["#/x-openapi-content-mapper-projections/31"];
    "encoded": components["schemas"]["Encoded"];
    "files"?: __externalSchemas["#/x-openapi-content-mapper-projections/32"];
    "optionalFile"?: __externalSchemas["#/x-openapi-content-mapper-projections/33"];
    "mixedFile"?: __externalSchemas["#/x-openapi-content-mapper-projections/34"];
  };
  "#/x-openapi-content-mapper-projections/38": {
    "file": components["schemas"]["Binary"];
    "raw": unknown;
    "encoded": components["schemas"]["Encoded"];
    "files"?: Array<components["schemas"]["Binary"]>;
    "optionalFile"?: (string | null);
    "mixedFile"?: (string | number | null);
  };
  "#/x-openapi-content-mapper-projections/2": __externalSchemas["#/x-openapi-content-mapper-projections/6"];
  "#/x-openapi-content-mapper-projections/3": __Container3;
  "#/x-openapi-content-mapper-projections/4": __Container4;
  "#/x-openapi-content-mapper-projections/5": __Container5;
  "#/x-openapi-content-mapper-projections/12": __externalSchemas["#/x-openapi-content-mapper-projections/16"];
  "#/x-openapi-content-mapper-projections/13": __Container6;
  "#/x-openapi-content-mapper-projections/14": __Container7;
  "#/x-openapi-content-mapper-projections/15": __Container8;
  "#/x-openapi-content-mapper-projections/22": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/23": {
    "key": string;
  };
  "#/x-openapi-content-mapper-projections/26": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
  "#/x-openapi-content-mapper-projections/27": {
    readonly "trace": string;
  };
  "#/x-openapi-content-mapper-projections/30": __externalSchemas["#/x-openapi-content-mapper-projections/35"];
  "#/x-openapi-content-mapper-projections/31": Blob;
  "#/x-openapi-content-mapper-projections/32": Array<__externalSchemas["#/x-openapi-content-mapper-projections/36"]>;
  "#/x-openapi-content-mapper-projections/33": (Blob | null);
  "#/x-openapi-content-mapper-projections/34": (Blob | number | null);
  "#/x-openapi-content-mapper-projections/6": {
    "token": string;
    "enabled"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/16": {
    readonly "createdAt": string;
    "enabled"?: boolean;
  };
  "#/x-openapi-content-mapper-projections/35": Blob;
  "#/x-openapi-content-mapper-projections/36": __externalSchemas["#/x-openapi-content-mapper-projections/35"];
}
interface __Container0 extends Array<components["schemas"]["User"]> {}
interface __Container1 {
  [key: string]: components["schemas"]["User"];
}
type __Container2 = ([] | [__ArrayItem9] | [__ArrayItem9, number, ...unknown[]]);
interface __Container3 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/7"]> {}
interface __Container4 {
  [key: string]: __externalSchemas["#/x-openapi-content-mapper-projections/8"];
}
type __Container5 = ([] | [__ArrayItem10] | [__ArrayItem10, number, ...unknown[]]);
interface __Container6 extends Array<__externalSchemas["#/x-openapi-content-mapper-projections/17"]> {}
interface __Container7 {
  [key: string]: __externalSchemas["#/x-openapi-content-mapper-projections/18"];
}
type __Container8 = ([] | [__ArrayItem11] | [__ArrayItem11, number, ...unknown[]]);
type __ArrayItem9 = components["schemas"]["User"];
type __ArrayItem10 = __externalSchemas["#/x-openapi-content-mapper-projections/9"];
type __ArrayItem11 = __externalSchemas["#/x-openapi-content-mapper-projections/19"];
interface __externalSchemas {
  "#/x-openapi-content-mapper-projections/7": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/8": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/17": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
  "#/x-openapi-content-mapper-projections/18": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
  "#/x-openapi-content-mapper-projections/9": __externalSchemas["#/x-openapi-content-mapper-projections/1"];
  "#/x-openapi-content-mapper-projections/19": __externalSchemas["#/x-openapi-content-mapper-projections/11"];
}
