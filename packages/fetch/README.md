# @openapi-content-mapper/fetch

The official Fetch API client for [`openapi-content-mapper`](https://github.com/ryuapp/openapi-content-mapper).

## Installation

```sh
npm i @openapi-content-mapper/fetch
```

## Usage

Pass a schema path and `method` to `api.request()` to get a typed native `Response`.

```ts
import type { paths } from "./api.openapi.yaml";
import { createClient } from "@openapi-content-mapper/fetch";

const api = createClient<paths>({ baseUrl: "https://example.com" });

const res = await api.request("/pets/{id}", {
  method: "GET",
  params: { path: { id: "1" } },
});

if (res.status === 200) {
  const pet = await res.json();
}
```

## Options

Pass `baseUrl` and `fetch` to `createClient`. Pass request options to `api.request(path, options)`. Use uppercase standard methods such as `GET` and `QUERY`.

### `baseUrl`

`baseUrl` is the URL prefix for every request. You can use it to point the client at your API. It defaults to `""`, allowing relative URLs in browsers.

```ts
const api = createClient<paths>({ baseUrl: "https://example.com" });
```

### `fetch`

`fetch` is the function the client calls to send requests. You can use it to supply a custom implementation.

```ts
const api = createClient<paths>({
  baseUrl: "https://example.com",
  fetch(input, init) {
    const headers = new Headers(init?.headers);
    if (!headers.has("X-Request-ID")) {
      headers.set("X-Request-ID", crypto.randomUUID());
    }
    return globalThis.fetch(input, { ...init, headers });
  },
});
```

### `params`

`params` is an object typed from the operation's parameters. You can use it to fill path placeholders and pass query values. Include any parameters the operation requires.

| Property      | Description                                                                                                                                                          |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `path`        | Values for path placeholders, such as `{ id: "1" }` for `/pets/{id}`.                                                                                                |
| `query`       | Query parameters. Arrays repeat the key (`tag=cat&tag=dog`); objects expand into their property names (`name=cat&age=3`). `null` and `undefined` values are omitted. |
| `querystring` | The whole query value for an OpenAPI 3.2 `in: querystring` parameter. Requires `querySerializer` and cannot be combined with `query`.                                |

```ts
await api.request("/pets/{id}", {
  method: "GET",
  params: { path: { id: "1" }, query: { expand: ["owner", "photos"] } },
});
```

### `headers`

`headers` is the set of HTTP headers for a request. You can use it to pass schema-typed headers alongside extra string headers. Declared names are case-insensitive. Arrays and flat objects use OpenAPI `simple` serialization with `explode: false`. Operations with required headers need an object with those keys. Other operations also accept a native `Headers` instance or header tuples.

```ts
await api.request("/items", {
  method: "GET",
  headers: { "x-mode": "compact", "x-request-id": requestId },
});
```

For server-side requests, `headers.Cookie` accepts a raw string or an object typed from the operation’s cookie parameters. The object uses OpenAPI 3.2 `cookie` style with `explode: true`. Cookie names and values must already be valid on the wire. In browsers, omit `Cookie` and use `credentials` for stored cookies. Required cookie names are checked when you supply an object.

### `body`

`body` is the request payload typed from the operation's schema. You can use it to send JSON, multipart data with `FormData`, or URL-encoded data with `URLSearchParams`. JSON is the default encoding. Include the body when the operation requires it.

```ts
await api.request("/pets", { method: "POST", body: { name: "Demo" } });
```

### `querySerializer`

`querySerializer` is a function that converts `params.query` or `params.querystring` to a query string. You can use it when an operation expects a format such as `deepObject`. Default query encoding is `form` with `explode: true` for both arrays and objects. Spaces are encoded as `%20` and literal plus signs as `%2B`.

For example, send tags separated by pipes:

```ts
await api.request("/pets", {
  method: "GET",
  params: { query: { tag: ["cat", "dog"] } },
  querySerializer(query) {
    return new URLSearchParams({ tag: (query.tag ?? []).join("|") }).toString();
  },
});
```

For `deepObject` encoding, such as `filter[name]=cat&filter[age]=3`:

```ts
await api.request("/pets", {
  method: "GET",
  params: { query: { filter: { name: "cat", age: 3 } } },
  querySerializer(query) {
    const params = new URLSearchParams();
    for (const [key, value] of Object.entries(query.filter ?? {})) {
      params.append(`filter[${key}]`, String(value));
    }
    return params.toString();
  },
});
```

### `pathSerializer`

`pathSerializer` is a function that converts a path template and its parameters to a request path. You can use it to customize how placeholders expand. The default serializer accepts single-parameter RFC 6570 path expressions. Use `{id}` for simple, `{.id}` for label, or `{;id}` for matrix expansion. Add `*` to explode a list or object. Choose the expression that matches the operation's OpenAPI `style` and `explode` settings.

```ts
await api.request("/pets/{.id}", {
  method: "GET",
  params: { path: { id: "1" } },
});
```

This sends `/pets/.1`. For an expression such as `{.id}`, the client looks up `id` first. It also accepts a literal OpenAPI parameter named `.id` when `id` is absent.

### `bodySerializer`

`bodySerializer` is a function that encodes a schema-typed request body. You can use it to build `FormData` for multipart uploads and let fetch set the `Content-Type` boundary.

```ts
await api.request("/upload", {
  method: "POST",
  body: { file: new File(["hello"], "hello.txt") },
  bodySerializer(body) {
    const form = new FormData();
    form.set("file", body.file);
    return form;
  },
});
```

## Migration Guide

If you're migrating from `openapi-fetch`, ask your AI assistant to read the [migration guide](https://github.com/ryuapp/openapi-content-mapper/blob/main/packages/fetch/MIGRATION.md).

## License

[MIT-0](LICENSE)
