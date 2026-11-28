import type { RuntimeOptions } from "./client-type.ts";

export function serializeBody(
  body: unknown,
  headers: Headers,
  bodySerializer?: RuntimeOptions["bodySerializer"],
) {
  let requestBody = body !== undefined && bodySerializer ? bodySerializer(body) : body;
  const nativeBody =
    requestBody instanceof ArrayBuffer ||
    ArrayBuffer.isView(requestBody) ||
    requestBody instanceof Blob ||
    requestBody instanceof FormData ||
    requestBody instanceof URLSearchParams ||
    requestBody instanceof ReadableStream;
  const contentType = headers.get("content-type")?.split(";", 1)[0].trim().toLowerCase();
  if (
    body !== undefined &&
    !bodySerializer &&
    !nativeBody &&
    (!contentType || contentType.endsWith("/json") || contentType.endsWith("+json"))
  ) {
    requestBody = JSON.stringify(requestBody);
    if (!headers.has("content-type")) {
      headers.set("content-type", "application/json");
    }
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The runtime implementation is shared across schema-specific client signatures.
  return requestBody as BodyInit | null | undefined;
}
