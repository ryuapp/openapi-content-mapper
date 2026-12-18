# Migrate from `openapi-fetch`

> [!NOTE]
> This AI-generated guide is for assistants migrating an application from `openapi-fetch` 0.17 to `@openapi-content-mapper/fetch`.

## Locate the client boundary

Start with imports of `openapi-fetch`. Follow the imported names through re-exports, client factories, endpoint wrappers, and test mocks. If a wrapper owns response parsing or query serialization, migrate that behavior once in the wrapper. Keep the existing generated `paths` type. For Node.js deployments, check the target package's minimum version, 24.5.0.

## Rewrite imports and calls

The official client uses `api.request(path, { ...options, method })`. Every request requires an explicit method, including GET. If you used an earlier callable version of `@openapi-content-mapper/fetch`, change `api(path, options)` to `api.request(path, options)`.

If you want to keep existing call sites such as `api.GET(path, options)`, ask your AI assistant to write a small typed wrapper in your application. Have it forward each call with the corresponding method and preserve path-specific required options and response types. If callers also expect the old response shape, adapt that in the wrapper.

| Find                                                                       | Replacement                                                                                                                                                            |
| -------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Default import of `createClient`                                           | Named import `import { createClient } from "@openapi-content-mapper/fetch"`.                                                                                           |
| `createClient<paths, Media>(...)`                                          | `createClient<paths>({ baseUrl, fetch })`. Supply only the options the app uses. Check callers that relied on the media type filter.                                   |
| `api.GET(path, options)`                                                   | Use `api.request(path, { ...options, method: "GET" })`. Apply the same rewrite for the other methods.                                                                  |
| `createPathBasedClient`, `wrapAsPathBasedClient`, `api[path].GET(options)` | Use `createClient` and `api.request(path, { ...options, method: "GET" })`.                                                                                             |
| `api.request("get", path, options)`                                        | Use `api.request(path, { ...options, method: "GET" })`. Narrow a dynamic method to the operations declared on the path.                                                |
| OpenAPI 3.2 operations                                                     | Pass `method: "QUERY"` for `query`. Pass `method: "COPY"` when that path declares `COPY` under `additionalOperations`. Preserve its exact spelling.                    |
| Imports such as `Client`, `MethodResponse`, or `mergeHeaders`              | Infer the client with `typeof api`. Infer parsed data from an endpoint function that returns it. Keep standalone helpers imported from the old package until replaced. |

## Rewrite response consumers

Find destructuring of `{ data, error, response }` and uses of `parseAs` on calls to the old client. The new call resolves to a native `Response`. Branch on `res.status` for an exact response schema or `res.ok` for success versus failure. Preserve what the caller returns or throws on each branch.

This example assumes the endpoint returns a JSON pet on 200 and a JSON error with a string `message` on 404.

```diff
-const { data, error, response } = await api.GET("/pets/{id}", options);
-if (!response.ok) throw new Error(error?.message);
-return data;
+const res = await api.request("/pets/{id}", { ...options, method: "GET" });
+if (!res.ok) throw new Error((await res.json()).message);
+return res.json();
```

Choose the reader for each response. Use `json()`, `text()`, `blob()`, or `arrayBuffer()`. For `parseAs: "stream"`, use `res.body`. If errors can be plain text, inspect `Content-Type` before selecting a reader. Skip parsing for HEAD, 204, 205, 304, and other known empty responses. Reading an empty body with `json()` rejects. Keep network errors on the existing rejection path.

## Preserve the outgoing request

| Find                             | Migration rule                                                                                                                                                                                                                                                                 |
| -------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `params.header` plus `headers`   | Combine into one `headers` object. Resolve duplicate names case-insensitively. For scalar values, `params.header` overrides request headers, which override client defaults. Preserve array appends and intentional deletions in the wrapper.                                  |
| Required headers                 | Pass an object with the required fields. Declared names are case-insensitive and schema-typed. Extra headers take strings. Operations with optional headers also accept `Headers` or header tuples.                                                                            |
| `params.cookie`                  | Inspect middleware first. The old default transport did not send this field. If the app explicitly sends cookies on the server, use a typed `headers.Cookie` object or a raw string and remove any duplicate serialization. In browsers, use `credentials` for stored cookies. |
| Object-valued `params.query`     | Check the operation's `style` and `explode`. For `{ filter: { age: 3 } }`, the old default sends `filter[age]=3` and the new default sends `age=3`. Preserve the encoding expected by the endpoint.                                                                            |
| `querySerializer` option object  | Supply a per-request function for `deepObject`, `pipeDelimited`, `spaceDelimited`, `explode: false`, or `allowReserved`. Serialize the whole query, including sibling parameters.                                                                                              |
| OpenAPI 3.2 `in: querystring`    | Pass the whole value as `params.querystring` with a `querySerializer`. Omit `params.query` for that call.                                                                                                                                                                      |
| Styled paths or `pathSerializer` | Use `{id}`, `{.id}`, or `{;id}` for simple, label, or matrix expansion. Append `*` for exploded lists or objects. A custom serializer receives the operation path and returns a path starting with one slash, without dot segments. The client prepends `baseUrl`.             |
| Request body                     | Pass JSON values directly, `URLSearchParams` for URL-encoded forms, and `FormData` for multipart. Set the form content type for pre-encoded strings. Let Fetch set the multipart boundary. Native bodies such as `Blob` and `ArrayBuffer` pass through.                        |
| `bodySerializer`                 | Return a Fetch body. If returning JSON text, set `Content-Type: application/json` explicitly.                                                                                                                                                                                  |

The new client checks supplied path and query keys against the operation and throws for missing path substitutions. If the app compares or signs exact URLs, check the serialized string. The default serializers encode characters such as `!` and `*`, encode query names, and insert query parameters before the fragment. See the [serializer examples](./README.md#queryserializer).

## Migrate shared behavior

- **Client defaults.** Supply `headers` and `credentials` per call or apply shared defaults in a custom `fetch`. Preserve request-level overrides. Pass shared path, query, and body serializers on the calls that use them. Use a separate client for a different base URL or transport.
- **Custom transport and mocks.** The client calls `fetch(url, init)`. For code that expects a `Request`, construct `new Request(url, init)` using an absolute URL in Node.js. Move custom `Request` construction and transport-specific `requestInitExt` into the wrapper. Fetch mocks should return a native `Response`.
- **Middleware.** Map `onRequest` to work before fetch, `onResponse` to work after it, and `onError` to error handling around the call. Preserve hook order, short-circuit responses, and any conditional registration or removal via `use()` or `eject()`. Keep logic that uses the original schema path, typed parameters, or per-request middleware state at the operation call site.

## Verify the migrated calls

1. Run the application's type check against its existing generated types. Check required headers and assignments involving read-only or write-only schema fields.
2. Run the affected tests. For changed serializers or middleware, compare the method, final URL (including query), headers, and body received by the transport. For changed response consumers, cover the success, error, and empty-body branches the operation uses.
3. Search again for imports and re-exports from `openapi-fetch`. Remove the old dependency only after all consumers, including helper imports and wrappers, have migrated.
