type Method = "get" | "put" | "post" | "delete" | "options" | "head" | "patch" | "trace" | "query";

type WithoutExplode<S extends string> = S extends `${infer Name}*` ? Name : S;
type StyledPath = `${string}{${"." | ";"}${string}}${string}` | `${string}{${string}*}${string}`;

type SchemaTemplate<S extends string> = S extends `${infer Head}{${infer Expr}}${infer Tail}`
  ? `${Head}{${WithoutExplode<Expr extends `${"." | ";"}${infer Name}` ? Name : Expr>}}${SchemaTemplate<Tail>}`
  : S;

type SchemaPath<P, K extends string> = K extends keyof P ? K : SchemaTemplate<K>;

type Responses<O> = O extends { responses: infer R } ? R : never;

type Digit = 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

type StatusRange<C extends number> = `${C}${Digit}${Digit}` extends `${infer S extends number}`
  ? S
  : never;

type HttpStatus = StatusRange<1 | 2 | 3 | 4 | 5>;

type Status<K> = K extends number
  ? K
  : K extends `${infer S extends number}`
    ? S
    : K extends `${infer C extends 1 | 2 | 3 | 4 | 5}XX`
      ? StatusRange<C>
      : never;

type ExplicitStatuses<R> = Status<Exclude<keyof R, "default" | `${number}XX`>>;

// Keep status groups disjoint so exact codes take precedence over ranges and default.
type ResponseStatuses<R, K> = K extends "default"
  ? Exclude<HttpStatus, Status<keyof R>>
  : K extends `${number}XX`
    ? Exclude<Status<K>, ExplicitStatuses<R>>
    : Status<K>;

type Whitespace = " " | "\t";

type TrimMediaType<S extends string> = S extends
  | `${Whitespace}${infer T}`
  | `${infer T}${Whitespace}`
  ? TrimMediaType<T>
  : S;

type MediaType<K> = K extends string
  ? Lowercase<TrimMediaType<K extends `${infer T};${string}` ? T : K>>
  : never;

type JsonContent<R> = R extends { content: infer C }
  ? keyof C extends "application/json"
    ? C[keyof C]
    : Extract<MediaType<keyof C>, `${string}/json` | `${string}+json` | "*/*"> extends never
      ? unknown
      : {
          [K in keyof C]: MediaType<K> extends `${string}/json` | `${string}+json` | "*/*"
            ? C[K]
            : never;
        }[keyof C]
  : never;

type TextContent<R> = R extends { content: infer C }
  ? keyof C extends never
    ? ""
    : keyof C extends "application/json" | "application/problem+json"
      ? string
      : Exclude<MediaType<keyof C>, `text/${string}`> extends never
        ? [C[keyof C]] extends [string]
          ? C[keyof C]
          : string
        : string
  : "";

interface TypedResponse<T, S extends number, Text extends string = string> extends Response {
  /** Check the status code to narrow the body to a specific documented response. */
  readonly status: S;
  /** True for HTTP status codes 200 through 299. */
  readonly ok: number extends S ? boolean : [S] extends [StatusRange<2>] ? true : false;
  /** Parses the body as JSON without validating it against the schema. */
  json(): Promise<T>;
  /** Reads the body as text, preserving string literals declared for text responses. */
  text(): Promise<Text>;
  /** Creates a copy with the same response types so you can read the body twice. */
  clone(): TypedResponse<T, S, Text>;
}

type ResponseGroup<T, S extends number, Text extends string = string> = [S] extends [never]
  ? never
  : TypedResponse<T, S, Text>;

type ResponseVariant<R, S extends number, M extends string> =
  | ResponseGroup<
      M extends "head" | "HEAD" ? never : JsonContent<R>,
      Exclude<Extract<S, StatusRange<2>>, 204 | 205>,
      M extends "head" | "HEAD" ? "" : TextContent<R>
    >
  | ResponseGroup<
      M extends "head" | "HEAD" ? never : JsonContent<R>,
      Exclude<S, StatusRange<2> | 304>,
      M extends "head" | "HEAD" ? "" : TextContent<R>
    >
  | ResponseGroup<never, Extract<S, 204 | 205>, "">
  | ResponseGroup<never, Extract<S, 304>, "">;

type CodeResponse<R, S extends number, M extends string> = TypedResponse<
  M extends "head" | "HEAD" ? never : S extends 204 | 205 | 304 ? never : JsonContent<R>,
  S,
  M extends "head" | "HEAD" ? "" : S extends 204 | 205 | 304 ? "" : TextContent<R>
>;

type OperationResponse<O, M extends string, R = Responses<O>> = [
  Status<keyof R> | Extract<keyof R, "default">,
] extends [never]
  ? TypedResponse<unknown, number>
  : {
      [K in keyof R]: K extends number | `${number}`
        ? CodeResponse<R[K], Status<K>, M>
        : ResponseVariant<R[K], ResponseStatuses<R, K>, M>;
    }[keyof R];

type RequiredKeys<T> = { [K in keyof T]-?: {} extends Pick<T, K> ? never : K }[keyof T];

type OperationParams<O> = O extends { parameters: infer P }
  ? P
  : O extends { parameters?: infer P }
    ? NonNullable<P>
    : never;

type Params<O> = Omit<OperationParams<O>, "header" | "cookie">;

type ParamsOption<O> = [OperationParams<O>] extends [never]
  ? { params?: never }
  : RequiredKeys<Params<O>> extends never
    ? {
        /** Path and query parameters for this operation. Pass headers and cookies in `headers`. */
        params?: Params<O>;
      }
    : {
        /** Path and query parameters for this operation. Pass headers and cookies in `headers`. */
        params: Params<O>;
      };

type StrictParams<O, I> = I extends { params: infer A }
  ? A extends object
    ? {
        params: {
          [K in keyof A]: K extends keyof Params<O>
            ? K extends "querystring"
              ? A[K]
              : A[K] extends object
                ? A[K] & Record<Exclude<keyof A[K], keyof NonNullable<Params<O>[K]>>, never>
                : A[K]
            : never;
        };
      }
    : unknown
  : unknown;

type BodyContent<B> = B extends { content: infer C }
  ? {
      [K in keyof C]: MediaType<K> extends "multipart/form-data"
        ? FormData
        : MediaType<K> extends "application/x-www-form-urlencoded"
          ? URLSearchParams | string
          : C[K];
    }[keyof C]
  : never;

type BodySchema<B> = B extends { content: infer C } ? C[keyof C] : never;

type BodyInput<B, Required extends boolean> = Required extends true
  ? {
      /** The required request body. Use `FormData` for multipart uploads. */
      body: B;
    }
  : {
      /** An optional request body. Use `FormData` for multipart uploads. */
      body?: B;
    };

type BodySerialization<B, Required extends boolean = true> =
  | (BodyInput<BodyContent<B>, Required> & { bodySerializer?: never })
  | (BodyInput<BodySchema<B>, Required> & {
      /** Converts the schema value to a fetch body. Set the content type in `headers` if needed. */
      bodySerializer: (body: BodySchema<B>) => BodyInit | null | undefined;
    });

type BodyOption<O> = O extends { requestBody: infer B }
  ? BodySerialization<B>
  : O extends { requestBody?: infer B }
    ? [NonNullable<B>] extends [never]
      ? { body?: never; bodySerializer?: never }
      : BodySerialization<NonNullable<B>, false>
    : { body?: never; bodySerializer?: never };

type ParameterGroup<O, K extends PropertyKey> = [OperationParams<O>] extends [never]
  ? Record<string, never>
  : K extends keyof Params<O>
    ? [Exclude<Params<O>[K], undefined>] extends [never]
      ? Record<string, never>
      : Exclude<Params<O>[K], undefined>
    : Record<string, never>;

type PathSerializer<P = Record<string, unknown>> = (path: string, params: P) => string;

type QuerySerializer<O, K extends "query" | "querystring" = "query"> = (
  value: ParameterGroup<O, K>,
) => string;

type QueryOption<O> = [OperationParams<O>] extends [never]
  ? {
      /** Returns a query string with or without a leading `?`. */
      querySerializer?: QuerySerializer<O>;
    }
  : "querystring" extends keyof Params<O>
    ? {} extends Pick<Params<O>, Extract<"querystring", keyof Params<O>>>
      ? | { params?: { querystring?: never }; querySerializer?: never }
        | {
            params: { querystring: ParameterGroup<O, "querystring"> };
            /** Serializes the entire OpenAPI 3.2 `params.querystring` value. */
            querySerializer: QuerySerializer<O, "querystring">;
          }
      : {
          /** Serializes the entire OpenAPI 3.2 `params.querystring` value. */
          querySerializer: QuerySerializer<O, "querystring">;
        }
    : {
        /** Converts `params.query` to a query string with or without a leading `?`. */
        querySerializer?: QuerySerializer<O>;
      };

type DeclaredGroup<O, K extends "header" | "cookie"> = [OperationParams<O>] extends [never]
  ? never
  : K extends keyof OperationParams<O>
    ? NonNullable<OperationParams<O>[K]>
    : never;

type RequestHeaderFields<O, H = DeclaredGroup<O, "header">> = ([H] extends [never] ? {} : H) & {
  /** A Cookie header string or declared cookie values. Browsers manage this header themselves. */
  cookie?: string | DeclaredGroup<O, "cookie">;
};

type HeaderSpelling<K, A> = {
  [P in keyof A]-?: Lowercase<P & string> extends Lowercase<K & string> ? P : never;
}[keyof A];

type HeaderRecord<H, A, Cookies> = {
  [K in keyof H as [HeaderSpelling<K, A>] extends [never] ? K : HeaderSpelling<K, A>]: H[K];
} & {
  [K in keyof A]: Lowercase<K & string> extends "cookie"
    ? A[K] extends object
      ? Record<Exclude<keyof A[K], keyof Cookies>, never>
      : unknown
    : Lowercase<K & string> extends Lowercase<keyof H & string>
      ? unknown
      : string;
};

type NativeHeaderList = Exclude<HeadersInit, Record<string, string>>;

type HeaderOption<
  O,
  I,
  H = RequestHeaderFields<O>,
  A = I extends { headers?: infer T } ? NonNullable<T> : {},
  Fields = HeaderRecord<H, A, DeclaredGroup<O, "cookie">>,
> =
  RequiredKeys<H> extends never
    ? {
        /** Request headers as an object, a `Headers` instance, or a list of name-value pairs. */
        headers?: NativeHeaderList | Fields;
      }
    : {
        /** An object containing all required headers. Header names are case-insensitive. */
        headers: Fields;
      };

type Options<O, I = {}> = Omit<RequestInit, "method" | "body" | "headers"> &
  HeaderOption<O, I> &
  ParamsOption<O> &
  BodyOption<O> &
  QueryOption<O> & {
    /** Expands the path template and `params.path` into a path starting with a single slash. */
    pathSerializer?: PathSerializer<ParameterGroup<O, "path">>;
  };

type RouteOperations<R> = {
  [
    K in keyof R as K extends Method
      ? {} extends Pick<R, K>
        ? never
        : [R[K]] extends [never]
          ? never
          : Uppercase<K>
      : never
  ]: R[K];
} & (R extends { additionalOperations: infer A } ? A : {});

type Operations<P, K extends string> = RouteOperations<P[SchemaPath<P, K> & keyof P]>;

type CallOptions<Ops, M extends keyof Ops, I> = M extends unknown
  ? {
      /** Selects the operation for this path. Use uppercase for standard methods such as `GET`. */
      method: M;
    } & Options<Ops[M], I> &
      StrictParams<Ops[M], I> &
      Record<Exclude<keyof I, keyof Options<Ops[M]> | "method">, never>
  : never;

/** A fetch client for the operations in an OpenAPI `paths` type. */
export type Client<P> = {
  /**
   * Sends a request and returns a native `Response`. Check `res.status` or `res.ok`
   * before calling `res.json()` to narrow the response body type.
   *
   * @param path - The schema path template, such as `/pets/{id}`.
   * @param options - The HTTP method, operation parameters, and fetch options.
   */
  request: <
    K extends (keyof P & string) | StyledPath,
    M extends keyof Operations<P, K> & string,
    I,
  >(
    path: K,
    options: { method: M } & I & CallOptions<Operations<P, K>, NoInfer<M>, I>,
  ) => Promise<OperationResponse<Operations<P, K>[M], M>>;
};

/** Defaults shared by requests made through this client. */
export type ClientOptions = {
  /** URL prefix for each request. Defaults to an empty string for relative URLs. */
  baseUrl?: string;
  /** Sends the serialized request. Defaults to `globalThis.fetch`. */
  fetch?: typeof fetch;
};

export type RuntimeOptions = Omit<RequestInit, "method" | "body" | "headers"> & {
  headers?: NativeHeaderList | Record<string, unknown>;
  params?: {
    path?: Record<string, unknown>;
    query?: Record<string, unknown>;
    querystring?: unknown;
  };
  body?: unknown;
  bodySerializer?: (body: unknown) => BodyInit | null | undefined;
  querySerializer?: (value: unknown) => string;
  pathSerializer?: PathSerializer;
};
