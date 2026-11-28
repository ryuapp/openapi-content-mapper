import { serializeScalar } from "./scalar.ts";

// Cookie names must be HTTP tokens, so any character outside the token alphabet is invalid.
const invalidNameCharacter = /[^!#$%&'*+.^_`|~\w-]/;
// RFC 6265 allows visible ASCII except double quotes, commas, semicolons and backslashes, even inside quotes.
const invalidValueCharacter = /[^\x21\x23-\x2b\x2d-\x3a\x3c-\x5b\x5d-\x7e]/;

function cookiePair(name: string, value: unknown) {
  if (!name) {
    throw new TypeError("Invalid cookie name: expected a non-empty HTTP token.");
  }
  if (invalidNameCharacter.test(name)) {
    const invalidNameIndex = name.search(invalidNameCharacter);
    throw new TypeError(
      `Invalid cookie name at index ${invalidNameIndex}: expected an HTTP token character.`,
    );
  }
  const encoded = serializeScalar(value);
  const quoted = encoded.length >= 2 && encoded.startsWith('"') && encoded.endsWith('"');
  const content = quoted ? encoded.slice(1, -1) : encoded;
  if (invalidValueCharacter.test(content)) {
    const invalidValueIndex = content.search(invalidValueCharacter);
    const index = quoted ? invalidValueIndex + 1 : invalidValueIndex;
    throw new TypeError(
      `Invalid cookie value at index ${index}: expected visible ASCII excluding double quotes, commas, semicolons and backslashes.`,
    );
  }
  return `${name}=${encoded}`;
}

export function setCookieHeader(headers: Headers, cookies: object) {
  const pairs: string[] = [];
  for (const [name, value] of Object.entries(cookies)) {
    if (value == null) {
      continue;
    }
    if (Array.isArray(value)) {
      for (const item of value) {
        pairs.push(cookiePair(name, item));
      }
    } else if (typeof value === "object") {
      for (const [key, item] of Object.entries(value)) {
        pairs.push(cookiePair(key, item));
      }
    } else {
      pairs.push(cookiePair(name, value));
    }
  }
  if (pairs.length) {
    if (headers.has("cookie")) {
      throw new TypeError("Supply a single Cookie header as a string or an object.");
    }
    headers.set("Cookie", pairs.join("; "));
  }
}
