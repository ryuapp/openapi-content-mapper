import { setCookieHeader } from "./cookie.ts";
import { serializeScalar } from "./scalar.ts";
import type { RuntimeOptions } from "./client-type.ts";

function simpleHeader(value: unknown) {
  if (Array.isArray(value)) {
    return value.map(serializeScalar).join(",");
  }
  if (value !== null && typeof value === "object") {
    return Object.entries(value)
      .flatMap(([key, item]) => [key, serializeScalar(item)])
      .join(",");
  }
  return serializeScalar(value);
}

export function serializeHeaders(init: RuntimeOptions["headers"]) {
  if (!init || Symbol.iterator in init) {
    return new Headers(init);
  }
  const headers = new Headers();
  let cookies: object | undefined;
  for (const [name, value] of Object.entries(init)) {
    if (value == null) {
      continue;
    }
    if (name.toLowerCase() === "cookie" && typeof value === "object") {
      if (cookies || Array.isArray(value)) {
        throw new TypeError("Expected a single cookie record.");
      }
      cookies = value;
    } else {
      headers.append(name, simpleHeader(value));
    }
  }
  if (cookies) {
    setCookieHeader(headers, cookies);
  }
  return headers;
}
