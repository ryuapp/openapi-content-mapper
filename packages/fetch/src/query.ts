import type { RuntimeOptions } from "./client-type.ts";

export function readQuerystring(
  params: NonNullable<RuntimeOptions["params"]>,
  querySerializer: RuntimeOptions["querySerializer"],
) {
  const { querystring } = params;
  if (querystring !== undefined && params.query !== undefined) {
    throw new TypeError("query and querystring cannot be combined.");
  }
  if (querystring !== undefined && !querySerializer) {
    throw new TypeError("querySerializer is required for a querystring parameter.");
  }
  return querystring;
}

export function serializeQuery(params: Record<string, unknown>) {
  const query = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value == null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        if (item != null) {
          query.append(key, String(item));
        }
      }
    } else if (typeof value === "object") {
      for (const [property, item] of Object.entries(value)) {
        if (item != null) {
          query.append(property, String(item));
        }
      }
    } else {
      // oxlint-disable-next-line typescript/no-base-to-string -- Preserve URLSearchParams coercion for arbitrary query values.
      query.append(key, String(value));
    }
  }
  return query.toString().replaceAll("+", "%20").replaceAll("*", "%2A").replaceAll("%7E", "~");
}

export function appendQuery(address: string, query: string) {
  // A serializer may include the leading '?' that this function supplies when joining the URL.
  const suffix = query.replace(/^\?/, "");
  if (!suffix) {
    return address;
  }
  const hash = address.indexOf("#");
  const beforeHash = hash < 0 ? address : address.slice(0, hash);
  const fragment = hash < 0 ? "" : address.slice(hash);
  return beforeHash + (beforeHash.includes("?") ? "&" : "?") + suffix + fragment;
}
