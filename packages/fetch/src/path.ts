import type { RuntimeOptions } from "./client-type.ts";

const encode = (item: unknown) =>
  encodeURIComponent(String(item)).replace(
    // encodeURIComponent leaves these five reserved characters unescaped in path values.
    /[!'()*]/g,
    (c) => `%${c.charCodeAt(0).toString(16).toUpperCase()}`,
  );

function namedValue(name: string, encoded: string) {
  return encoded ? `${name}=${encoded}` : name;
}

function expandParameter(expression: string, params: Record<string, unknown>) {
  let prefix = expression[0] === "." || expression[0] === ";" ? expression[0] : "";
  let explode = expression.endsWith("*");
  let name =
    prefix || explode ? expression.slice(prefix.length, explode ? -1 : undefined) : expression;
  if (name !== expression && !Object.hasOwn(params, name) && Object.hasOwn(params, expression)) {
    name = expression;
    prefix = "";
    explode = false;
  }
  const value = Object.hasOwn(params, name) ? params[name] : undefined;
  if (value == null) {
    throw new TypeError(`Missing path parameter: ${name}`);
  }
  const matrix = prefix === ";";
  // A matrix variable name can already contain %HH, so restore it after encoding its percent sign.
  const matrixName = matrix ? encode(name).replace(/%25([\da-f]{2})/gi, "%$1") : "";
  if (typeof value !== "object") {
    const encoded = encode(value);
    return prefix + (matrix ? namedValue(matrixName, encoded) : encoded);
  }
  const parts: string[] = [];
  if (Array.isArray(value)) {
    for (const item of value) {
      if (item != null) {
        const encoded = encode(item);
        parts.push(matrix && explode ? namedValue(matrixName, encoded) : encoded);
      }
    }
  } else {
    for (const [key, item] of Object.entries(value)) {
      if (item != null) {
        const encodedKey = encode(key);
        const encodedValue = encode(item);
        if (explode) {
          parts.push(namedValue(encodedKey, encodedValue));
        } else {
          parts.push(encodedKey, encodedValue);
        }
      }
    }
  }
  if (!parts.length) {
    return "";
  }
  const joined = parts.join((explode && prefix) || ",");
  return prefix + (matrix && !explode ? `${matrixName}=${joined}` : joined);
}

function expandPath(path: string, params: Record<string, unknown>) {
  let result = "";
  let copied = 0;
  let open = path.indexOf("{");
  while (open !== -1) {
    const close = path.indexOf("}", open + 1);
    if (close === -1) {
      break;
    }
    open = path.lastIndexOf("{", close - 1);
    if (open + 1 < close) {
      result += path.slice(copied, open) + expandParameter(path.slice(open + 1, close), params);
      copied = close + 1;
    }
    open = path.indexOf("{", close + 1);
  }
  return result + path.slice(copied);
}

export function serializePath(
  path: string,
  params: Record<string, unknown>,
  serializer?: RuntimeOptions["pathSerializer"],
) {
  const expanded = serializer ? serializer(path, params) : expandPath(path, params);
  // Path checks stop at the first query or fragment delimiter.
  const pathname = expanded.split(/[?#]/, 1)[0];
  // Require one leading slash and exclude backslashes so the path cannot introduce a host.
  // oxlint-disable-next-line no-control-regex -- URL parsing can strip or normalize raw C0 controls and spaces.
  if (!/^\/(?!\/)[^\\\u0000-\u0020]*$/.test(pathname)) {
    throw new TypeError("Expected a path starting with a single '/'.");
  }
  // URL resolution treats whole segments of one or two dots as navigation, even when encoded as %2E.
  if (/(?:^|\/)(?:\.|%2e){1,2}(?:\/|$)/i.test(pathname)) {
    throw new TypeError("Path segments cannot be '.' or '..'.");
  }
  return expanded;
}
