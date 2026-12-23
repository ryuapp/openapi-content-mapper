import { serializeBody } from "./body.ts";
import { serializeHeaders } from "./headers.ts";
import { serializePath } from "./path.ts";
import { appendQuery, readQuerystring, serializeQuery } from "./query.ts";
import type { Client, ClientOptions, RuntimeOptions } from "./client-type.ts";

/**
 * Creates a fetch client that infers request and response types from an OpenAPI schema.
 *
 * @typeParam P - The `paths` type imported from your OpenAPI document.
 * @example
 * ```ts
 * import type { paths } from "./api.openapi.yaml";
 *
 * const api = createClient<paths>({ baseUrl: "https://example.com" });
 * const res = await api.request("/pets/{id}", {
 *   method: "GET",
 *   params: { path: { id: "42" } },
 * });
 * ```
 */
export function createClient<P>({
  baseUrl = "",
  fetch: fetcher = globalThis.fetch,
}: ClientOptions = {}): Client<P> {
  async function request(path: string, options: RuntimeOptions & { method: string }) {
    const {
      method,
      params = {},
      body,
      headers,
      querySerializer,
      pathSerializer,
      bodySerializer,
      ...init
    } = options;
    if (!method) {
      throw new TypeError("A request method is required.");
    }
    const querystring = readQuerystring(params, querySerializer);
    const expanded = serializePath(path, params.path ?? {}, pathSerializer);
    const query = querySerializer
      ? querySerializer(querystring !== undefined ? querystring : (params.query ?? {}))
      : serializeQuery(params.query ?? {});
    const prefix = baseUrl.endsWith("/") ? baseUrl.slice(0, -1) : baseUrl;
    const url = appendQuery(prefix + expanded, query);
    const requestHeaders = serializeHeaders(headers);
    const requestBody = serializeBody(body, requestHeaders, bodySerializer);
    return fetcher(url, {
      ...init,
      method,
      headers: requestHeaders,
      body: requestBody,
    });
  }

  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The runtime implementation serves every schema-specific call signature.
  return { request: request as Client<P>["request"] };
}
