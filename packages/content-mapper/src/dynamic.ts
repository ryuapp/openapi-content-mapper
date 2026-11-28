import { isObject, sourceJson } from "./types.ts";
import type { JsonObject, JsonValue } from "./types.ts";

export const dynamicScopeKey = "x-openapi-content-mapper-dynamic-scope";
export const dynamicNameKey = "x-openapi-content-mapper-dynamic-name";
const documentsKey = "x-openapi-content-mapper-documents";
const dataKeys = new Set(["example", "examples", "default", "const", "enum"]);
const maps = new Set([
  "properties",
  "patternProperties",
  "$defs",
  "schemas",
  "paths",
  "webhooks",
  "content",
  "responses",
  "parameters",
  "requestBodies",
  "headers",
  "pathItems",
  "mediaTypes",
  "callbacks",
  "links",
  "securitySchemes",
  "additionalOperations",
  documentsKey,
]);

type Bindings = ReadonlyMap<string, string>;

// Queue references to keep recursive resources off the JavaScript call stack.
export function specializeDynamic(root: JsonObject): JsonObject {
  const resources = new WeakMap<JsonObject, JsonObject>();
  let active = false;

  function indexResources(value: JsonValue | undefined, scope: JsonObject, context = "") {
    if (Array.isArray(value)) {
      for (const item of value) {
        indexResources(item, scope);
      }
    } else if (isObject(value) && !sourceJson.isRawJSON(value)) {
      if (!maps.has(context) && isObject(value[dynamicScopeKey])) {
        scope = value[dynamicScopeKey];
      }
      resources.set(value, scope);
      for (const [key, child] of Object.entries(value)) {
        if (
          !maps.has(context) &&
          (dataKeys.has(key) || (key.startsWith("x-") && key !== documentsKey))
        ) {
          continue;
        }
        if (!maps.has(context) && (key === "$dynamicRef" || key === "$dynamicAnchor")) {
          active = true;
        }
        indexResources(child, scope, maps.has(context) ? "" : key);
      }
    }
  }

  indexResources(root, {});
  if (!active) {
    return root;
  }

  function target(ref: string): JsonValue {
    if (ref === "#") {
      return root;
    }
    if (!ref.startsWith("#/")) {
      throw new Error("Expected a normalized local dynamic reference.");
    }
    let value: JsonValue | undefined = root;
    for (const token of decodeURIComponent(ref.slice(2)).split("/")) {
      const key = token.replaceAll("~1", "/").replaceAll("~0", "~");
      if (Array.isArray(value)) {
        if (!/^(?:0|[1-9][0-9]*)$/.test(key)) {
          throw new Error(`Invalid array index in dynamic reference: ${ref}`);
        }
        value = value[Number(key)];
      } else if (isObject(value)) {
        value = Object.hasOwn(value, key) ? value[key] : undefined;
      } else {
        value = undefined;
      }
    }
    if (value === undefined) {
      throw new Error(`Dynamic reference target not found: ${ref}`);
    }
    return value;
  }

  function enter(value: JsonValue, outer: Bindings): Bindings {
    if (!isObject(value)) {
      return outer;
    }
    const scope = resources.get(value);
    if (!scope) {
      return outer;
    }
    const bindings = new Map(outer);
    for (const [name, ref] of Object.entries(scope)) {
      if (typeof ref === "string" && !bindings.has(name)) {
        bindings.set(name, ref);
      }
    }
    return bindings;
  }

  const pending: { id: string; value: JsonValue; bindings: Bindings }[] = [];
  const references = new Map<string, string>();
  const generated: JsonObject = Object.create(null);
  const needed = new WeakMap<JsonObject, boolean>();

  function needsDynamic(start: JsonValue): boolean {
    const seen = new Set<JsonObject>();
    const queue: { value: JsonValue | undefined; context: string }[] = [
      { value: start, context: "" },
    ];
    while (queue.length) {
      const { value, context } = queue.pop()!;
      if (Array.isArray(value)) {
        for (const item of value) {
          queue.push({ value: item, context: "" });
        }
        continue;
      }
      if (!isObject(value) || sourceJson.isRawJSON(value) || seen.has(value)) {
        continue;
      }
      seen.add(value);
      const cached = needed.get(value);
      if (cached === false) {
        continue;
      }
      if (cached === true || (!maps.has(context) && typeof value.$dynamicRef === "string")) {
        if (isObject(start)) {
          needed.set(start, true);
        }
        return true;
      }
      if (!maps.has(context) && typeof value.$ref === "string") {
        queue.push({ value: target(value.$ref), context: "" });
      }
      for (const [key, child] of Object.entries(value)) {
        if (!maps.has(context) && (dataKeys.has(key) || key.startsWith("x-"))) {
          continue;
        }
        queue.push({ value: child, context: maps.has(context) ? "" : key });
      }
    }
    for (const value of seen) {
      needed.set(value, false);
    }
    return false;
  }

  function reference(ref: string, outer: Bindings) {
    const value = target(ref);
    if (!needsDynamic(value)) {
      return ref;
    }
    const bindings = enter(value, outer);
    const key = JSON.stringify([
      ref,
      [...bindings].toSorted(([a], [b]) => (a < b ? -1 : a > b ? 1 : 0)),
    ]);
    const previous = references.get(key);
    if (previous) {
      return previous;
    }
    const id = `dynamic-${references.size}`;
    const derived = `#/${documentsKey}/${id}`;
    references.set(key, derived);
    pending.push({ id, value, bindings });
    return derived;
  }

  function rewrite(
    value: JsonValue | undefined,
    outer: Bindings,
    context = "",
  ): JsonValue | undefined {
    if (Array.isArray(value)) {
      return value.map((item) => rewrite(item, outer)!);
    }
    if (!isObject(value) || sourceJson.isRawJSON(value)) {
      return value;
    }
    const bindings = maps.has(context) ? outer : enter(value, outer);
    const result: JsonObject = Object.create(null);
    for (const [key, child] of Object.entries(value)) {
      if (!maps.has(context)) {
        if (
          key === dynamicScopeKey ||
          key === dynamicNameKey ||
          key === "$dynamicAnchor" ||
          key === "$dynamicRef"
        ) {
          continue;
        }
        if (dataKeys.has(key) || (key.startsWith("x-") && key !== documentsKey)) {
          result[key] = child;
          continue;
        }
        if (key === "$ref" && typeof child === "string") {
          result[key] = reference(child, bindings);
          continue;
        }
      }
      result[key] = rewrite(child, bindings, maps.has(context) ? "" : key);
    }
    if (!maps.has(context) && typeof value.$dynamicRef === "string") {
      let ref = value.$dynamicRef;
      const initial = target(ref);
      const name = value[dynamicNameKey];
      if (typeof name === "string" && isObject(initial) && initial.$dynamicAnchor === name) {
        ref = bindings.get(name) ?? ref;
      }
      const dynamic = { $ref: reference(ref, bindings) };
      if (result.$ref === undefined) {
        result.$ref = dynamic.$ref;
      } else {
        result.allOf = [...(Array.isArray(result.allOf) ? result.allOf : []), dynamic];
      }
    }
    return result;
  }

  const result = rewrite(root, new Map());
  if (!isObject(result)) {
    throw new Error("Expected an OpenAPI object.");
  }
  for (let index = 0; index < pending.length; index++) {
    const entry = pending[index];
    generated[entry.id] = rewrite(entry.value, entry.bindings);
  }
  result[documentsKey] = {
    ...(isObject(result[documentsKey]) ? result[documentsKey] : {}),
    ...generated,
  };
  return result;
}
