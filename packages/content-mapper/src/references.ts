import process from "node:process";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import { dirname, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { isObject, sourceJson } from "./types.ts";
import type {
  ExternalDocument,
  JsonObject,
  JsonValue,
  Project,
  SourceDocument,
  SourceError,
} from "./types.ts";
import { dynamicNameKey, dynamicScopeKey, specializeDynamic } from "./dynamic.ts";

interface ProjectOptions {
  configFileName?: string;
  options?: {
    /** Local files needed to resolve external references, including transitive ones, relative to `tsconfig.json`. */
    referenceFiles?: unknown;
    /**
     * Set to `true` to inline repeated anonymous object types instead of sharing private aliases.
     * Inlining can slow down type checking for large schemas. Defaults to `false`.
     *
     * @experimental This option may change or be removed in any release, including patch releases.
     */
    experimentalInlineCommonTypes?: unknown;
  };
}

interface OptionDiagnostic {
  path: (string | number)[];
  messageText: string;
  code: number;
}

interface Resource {
  uri: URL;
  path: string;
  parts: string[];
  anchors: Map<string, string[][]>;
  dynamicAnchors: Set<string>;
  root: JsonValue;
}

interface DocumentIndex {
  resources: Map<string, Resource>;
  initial: Resource;
  scopes: WeakMap<JsonObject, Resource>;
}

// Parsed source snapshots are immutable. Retain URI and anchor indexes only
// as long as their document is alive, and distinguish retrieval locations.
const documentIndexes = new WeakMap<JsonObject | JsonValue[], Map<string, DocumentIndex>>();

export const bundleKey = "x-openapi-content-mapper-documents";
const dataKeywords = new Set(["example", "examples", "const", "enum"]);
const mapContexts = new Set([
  "paths",
  "webhooks",
  "$defs",
  "schemas",
  "properties",
  "patternProperties",
  "responses",
  "componentResponses",
  "parameters",
  "requestBodies",
  "headers",
  "content",
  "callbacks",
  "links",
  "securitySchemes",
  "additionalOperations",
  "mediaTypes",
  "mapping",
]);
const pathKey = (path: string) => (process.platform === "win32" ? path.toLowerCase() : path);

/**
 * Loads the project's reference files and reports which files TypeScript should watch.
 * The configuration identity includes the file contents so edits invalidate cached results.
 */
export function openProject(params: ProjectOptions): {
  project: Project;
  result: { configIdentity: string; watchedFiles: string[]; optionDiagnostics: OptionDiagnostic[] };
} {
  const files = params.options?.referenceFiles === undefined ? [] : params.options.referenceFiles;
  const diagnostics: OptionDiagnostic[] = [];
  const documents = new Map<string, SourceDocument>();
  const seen = new Set();
  const watchedFiles: string[] = [];
  const hash = createHash("sha256");
  const inlineTypes = params.options?.experimentalInlineCommonTypes;
  if (inlineTypes === true) {
    hash.update("experimentalInlineCommonTypes");
  } else if (inlineTypes !== undefined && inlineTypes !== false) {
    diagnostics.push({
      path: ["experimentalInlineCommonTypes"],
      messageText: "experimentalInlineCommonTypes must be a boolean.",
      code: 1010,
    });
  }
  const base = params.configFileName ? dirname(params.configFileName) : process.cwd();
  if (!Array.isArray(files)) {
    return {
      project: { documents, invalid: true },
      result: {
        configIdentity: hash.digest("hex"),
        watchedFiles,
        optionDiagnostics: [
          ...diagnostics,
          {
            path: ["referenceFiles"],
            messageText: "referenceFiles must be an array of local file paths.",
            code: 1010,
          },
        ],
      },
    };
  }
  files.forEach((file, index) => {
    if (typeof file !== "string" || !file) {
      diagnostics.push({
        path: ["referenceFiles", index],
        messageText: "Expected a local file path.",
        code: 1010,
      });
      return;
    }
    const path = resolve(base, file);
    if (seen.has(pathKey(path))) {
      return;
    }
    seen.add(pathKey(path));
    watchedFiles.push(path);
    try {
      const content = readFileSync(path, "utf8");
      documents.set(pathKey(path), { path, content });
      hash.update(JSON.stringify([path, "present", content]));
    } catch (error) {
      hash.update(JSON.stringify([path, "missing"]));
      diagnostics.push({
        path: ["referenceFiles", index],
        messageText: `Cannot read referenced file: ${error instanceof Error ? error.message : String(error)}`,
        code: 1011,
      });
    }
  });
  return {
    project: { documents, inlineTypes: inlineTypes === true, invalid: diagnostics.length > 0 },
    result: { configIdentity: hash.digest("hex"), watchedFiles, optionDiagnostics: diagnostics },
  };
}

const pointer = (parts: string[]) =>
  parts
    .map((part) => `/${encodeURIComponent(part.replaceAll("~", "~0").replaceAll("/", "~1"))}`)
    .join("");

function identifier(value: JsonValue | undefined, base: URL, keyword: string) {
  if (typeof value !== "string") {
    throw new Error(`${keyword} must be a URI reference string.`);
  }
  const url = new URL(value, base);
  if (url.hash) {
    throw new Error(`${keyword} must not contain a non-empty fragment.`);
  }
  url.hash = "";
  return url;
}

function nextContext(context: string, key: string) {
  return mapContexts.has(context)
    ? ""
    : context === "components" && key === "responses"
      ? "componentResponses"
      : key;
}

export function bundle(
  root: JsonValue,
  rootFile: string,
  documents: Map<string, SourceDocument>,
  parse: (content: string, fileName: string) => JsonValue,
  externalMetadata?: Map<string, ExternalDocument>,
): JsonObject {
  if (!isObject(root)) {
    throw new Error("OpenAPI document must be an object.");
  }
  if (Object.hasOwn(root, bundleKey)) {
    throw new Error(`Reserved field ${bundleKey} already exists.`);
  }
  const rootPath = pathKey(resolve(rootFile));
  const loaded = new Map<string, string>();
  const parsed = new Map<string, JsonValue>([[rootPath, root]]);
  const resources = new Map<string, Resource>();
  const documentResources = new Map<string, Resource>();
  const documentScopes = new Map<string, WeakMap<JsonObject, Resource>>();
  const additions: JsonObject = Object.create(null);
  let count = 0;
  let discovered = false;
  let hasDynamic = false;

  function uriKey(url: URL) {
    return url.protocol === "file:"
      ? `${pathToFileURL(pathKey(resolve(fileURLToPath(url)))).href}${url.search}`
      : url.href;
  }

  function registerResource(
    url: URL,
    path: string,
    parts: string[],
    index: Map<string, Resource>,
    resourceRoot: JsonValue,
  ): Resource {
    const key = uriKey(url);
    const existing = resources.get(key);
    if (existing) {
      if (pathKey(existing.path) !== pathKey(path) || pointer(existing.parts) !== pointer(parts)) {
        throw new Error(`Duplicate schema resource URI: ${url.href}`);
      }
      index.set(key, existing);
      return existing;
    }
    const resource: Resource = {
      uri: url,
      path,
      parts,
      anchors: new Map(),
      dynamicAnchors: new Set(),
      root: resourceRoot,
    };
    resources.set(key, resource);
    index.set(key, resource);
    return resource;
  }

  function registerAlias(url: URL, resource: Resource, index: Map<string, Resource>) {
    const existing = resources.get(uriKey(url));
    if (
      existing &&
      (pathKey(existing.path) !== pathKey(resource.path) ||
        pointer(existing.parts) !== pointer(resource.parts))
    ) {
      throw new Error(`Duplicate schema resource URI: ${url.href}`);
    }
    resources.set(uriKey(url), resource);
    index.set(uriKey(url), resource);
  }

  function indexDocument(document: JsonValue, path: string) {
    const cacheable = isObject(document) || Array.isArray(document);
    const cacheKey = pathKey(path);
    const cached = cacheable ? documentIndexes.get(document)?.get(cacheKey) : undefined;
    if (cached) {
      for (const [key, resource] of cached.resources) {
        const existing = resources.get(key);
        if (
          existing &&
          (pathKey(existing.path) !== pathKey(resource.path) ||
            pointer(existing.parts) !== pointer(resource.parts))
        ) {
          throw new Error(`Duplicate schema resource URI: ${resource.uri.href}`);
        }
        resources.set(key, resource);
      }
      documentScopes.set(path, cached.scopes);
      documentResources.set(cacheKey, cached.initial);
      return;
    }
    const index = new Map<string, Resource>();
    const scopes = new WeakMap<JsonObject, Resource>();
    documentScopes.set(path, scopes);
    const retrieval = pathToFileURL(path);
    const base =
      isObject(document) && Object.hasOwn(document, "$self")
        ? identifier(document.$self, retrieval, "$self")
        : retrieval;
    const initial = registerResource(base, path, [], index, document);
    // References can still target a registered file by path after $self sets its canonical URI.
    registerAlias(retrieval, initial, index);
    documentResources.set(pathKey(path), initial);

    function visit(
      value: JsonValue | undefined,
      resource: Resource,
      context: string,
      parts: string[],
    ): void {
      if (Array.isArray(value)) {
        value.forEach((child, position) =>
          visit(child, resource, "", [...parts, String(position)]),
        );
        return;
      }
      if (!isObject(value) || sourceJson.isRawJSON(value)) {
        return;
      }
      if (!mapContexts.has(context) && Object.hasOwn(value, "$id")) {
        resource = registerResource(
          identifier(value.$id, resource.uri, "$id"),
          path,
          parts,
          index,
          value,
        );
        if (parts.length === 0) {
          registerAlias(retrieval, resource, index);
          documentResources.set(pathKey(path), resource);
        }
      }
      scopes.set(value, resource);
      if (!mapContexts.has(context)) {
        for (const keyword of ["$anchor", "$dynamicAnchor"]) {
          const name = value[keyword];
          if (typeof name !== "string") {
            continue;
          }
          const locations = resource.anchors.get(name) ?? [];
          if (!locations.some((location) => pointer(location) === pointer(parts))) {
            locations.push(parts);
          }
          resource.anchors.set(name, locations);
          if (keyword === "$dynamicAnchor") {
            resource.dynamicAnchors.add(name);
          }
        }
      }
      for (const [key, child] of Object.entries(value)) {
        if ((context === "paths" || context === "responses") && key.startsWith("x-")) {
          continue;
        }
        if (
          !mapContexts.has(context) &&
          (dataKeywords.has(key) || key === "default" || key.startsWith("x-"))
        ) {
          continue;
        }
        visit(child, resource, nextContext(context, key), [...parts, key]);
      }
    }

    visit(document, initial, "", []);
    if (cacheable) {
      let locations = documentIndexes.get(document);
      if (!locations) {
        locations = new Map();
        documentIndexes.set(document, locations);
      }
      locations.set(cacheKey, {
        resources: index,
        initial: documentResources.get(cacheKey)!,
        scopes,
      });
    }
  }

  function sourceDocument(target: string, url: URL): JsonValue {
    if (parsed.has(target)) {
      return parsed.get(target)!;
    }
    const source = documents.get(target);
    if (!source) {
      throw new Error(
        `External reference is not registered in referenceFiles: ${fileURLToPath(url)}`,
      );
    }
    const value = parse(source.content, source.path);
    parsed.set(target, value);
    indexDocument(value, source.path);
    return value;
  }

  function anchorPointer(resource: Resource, name: string) {
    if (!/^[A-Za-z_][A-Za-z0-9._-]*$/.test(name)) {
      throw new Error(`Invalid anchor name: ${name}`);
    }
    const locations = resource.anchors.get(name);
    if (!locations?.length) {
      throw new Error(`Anchor not found: ${name}`);
    }
    if (locations.length > 1) {
      throw new Error(`Duplicate anchor: ${name}`);
    }
    return pointer(locations[0]);
  }

  function rewriteRef(ref: string, path: string, prefix: string, scope: Resource): string {
    try {
      return resolveReference(ref, path, prefix, scope);
    } catch (error) {
      // Keep the innermost source when a chain of references fails. Parse
      // errors already carry a more precise file and line from the parser.
      if (error instanceof Error && !("sourceFile" in error && error.sourceFile)) {
        const annotated: SourceError = error;
        annotated.sourceFile = path;
        annotated.reference = ref;
        annotated.message = `In ${path}, reference ${JSON.stringify(ref)}: ${error.message}`;
      }
      throw error;
    }
  }

  function resolveReference(ref: string, path: string, prefix: string, scope: Resource): string {
    const url = new URL(ref, scope.uri);
    const hash = url.hash.slice(1);
    url.hash = "";
    let resource = resources.get(uriKey(url));
    const local = url.protocol === "file:" && !url.search;
    if (!resource && local) {
      const target = pathKey(resolve(fileURLToPath(url)));
      if (documents.has(target)) {
        sourceDocument(target, url);
        resource = resources.get(uriKey(url));
      }
    }
    if (!resource && !discovered) {
      discovered = true;
      // Canonical identifiers need not be retrieval URLs. Search only the
      // files already registered with the project, never the network.
      for (const [target, source] of documents) {
        if (parsed.has(target)) {
          continue;
        }
        try {
          sourceDocument(target, pathToFileURL(source.path));
        } catch (error) {
          // An unused document's syntax error must not break unrelated input.
          // A direct reference to that file will still report the parse error.
          if (!(error instanceof Error && "sourceFile" in error && error.sourceFile)) {
            throw error;
          }
        }
      }
      resource = resources.get(uriKey(url));
    }
    if (!resource) {
      if (!local) {
        throw new Error(
          "Only registered local file references are supported; no registered document defines this URI.",
        );
      }
      throw new Error(
        `External reference is not registered in referenceFiles: ${fileURLToPath(url)}`,
      );
    }
    const target = pathKey(resolve(resource.path));
    const decoded = decodeURIComponent(hash);
    const fragment =
      decoded && !decoded.startsWith("/")
        ? anchorPointer(resource, decoded)
        : `${pointer(resource.parts)}${hash}`;
    if (target === rootPath) {
      return `#${fragment}`;
    }
    if (target === pathKey(path)) {
      return `#${prefix}${fragment}`;
    }
    const source = documents.get(target);
    if (!source) {
      throw new Error(
        `External reference is not registered in referenceFiles: ${fileURLToPath(url)}`,
      );
    }
    let id = loaded.get(target);
    if (id === undefined) {
      id = String(count++);
      loaded.set(target, id);
      additions[id] = null;
      const document = sourceDocument(target, url);
      externalMetadata?.set(id, { path: source.path, value: document });
      additions[id] = rewrite(document, source.path, `/${bundleKey}/${id}`);
    }
    return `#/${bundleKey}/${id}${fragment}`;
  }

  function discriminatorReference(
    target: JsonValue | undefined,
    path: string,
    prefix: string,
    scope: Resource,
  ): JsonValue | undefined {
    if (typeof target !== "string") {
      return target;
    }
    // Schema names belong to the document containing the discriminator,
    // including when the entry document defines a model with the same name.
    const document = parsed.get(pathKey(resolve(path)));
    const components = isObject(document) ? document.components : undefined;
    const schemas = isObject(components) ? components.schemas : undefined;
    if (isObject(schemas) && Object.hasOwn(schemas, target)) {
      const token = encodeURIComponent(target.replaceAll("~", "~0").replaceAll("/", "~1"));
      return rewriteRef(
        `#/components/schemas/${token}`,
        path,
        prefix,
        documentResources.get(pathKey(path))!,
      );
    }
    // A relative URI can also be a single path segment with no extension.
    // Component names take precedence above; resolve the remaining strings
    // against the current resource instead of guessing from punctuation.
    return rewriteRef(target, path, prefix, scope);
  }

  function rewrite(value: JsonValue, path: string, prefix: string, context?: string): JsonValue;
  function rewrite(
    value: JsonValue | undefined,
    path: string,
    prefix: string,
    context?: string,
  ): JsonValue | undefined;
  function rewrite(
    value: JsonValue | undefined,
    path: string,
    prefix: string,
    context = "",
  ): JsonValue | undefined {
    if (Array.isArray(value)) {
      return value.map((item) => rewrite(item, path, prefix));
    }
    if (!isObject(value) || sourceJson.isRawJSON(value)) {
      return value;
    }
    const scope = documentScopes.get(path)!.get(value)!;
    const result: JsonObject = Object.create(null);
    if (!mapContexts.has(context) && value === scope.root && scope.dynamicAnchors.size) {
      const bindings: JsonObject = Object.create(null);
      for (const name of scope.dynamicAnchors) {
        bindings[name] = rewriteRef(`#${name}`, path, prefix, scope);
      }
      result[dynamicScopeKey] = bindings;
    }
    for (const [key, child] of Object.entries(value)) {
      if (!mapContexts.has(context) && (key === "$dynamicRef" || key === "$dynamicAnchor")) {
        if (typeof child !== "string") {
          throw new Error(`${key} must be a string.`);
        }
        hasDynamic = true;
      }
      if (!mapContexts.has(context) && key === "$id") {
        continue;
      }
      if (key === "$self" && value === parsed.get(pathKey(path))) {
        continue;
      }
      if ((context === "paths" || context === "responses") && key.startsWith("x-")) {
        result[key] = child;
        continue;
      }
      if (
        !mapContexts.has(context) &&
        (dataKeywords.has(key) || key === "default" || key.startsWith("x-"))
      ) {
        result[key] = child;
        continue;
      }
      if (context === "discriminator" && key === "defaultMapping" && typeof child === "string") {
        result[key] = discriminatorReference(child, path, prefix, scope);
        continue;
      }
      if (
        context === "discriminator" &&
        key === "mapping" &&
        child &&
        typeof child === "object" &&
        !Array.isArray(child)
      ) {
        const mapping: JsonObject = Object.create(null);
        for (const [name, target] of Object.entries(child)) {
          mapping[name] = discriminatorReference(target, path, prefix, scope);
        }
        result[key] = mapping;
        continue;
      }
      if (!mapContexts.has(context) && key === "$dynamicRef" && typeof child === "string") {
        const hash = new URL(child, scope.uri).hash.slice(1);
        if (hash && !hash.startsWith("/")) {
          result[dynamicNameKey] = decodeURIComponent(hash);
        }
        result[key] = rewriteRef(child, path, prefix, scope);
        continue;
      }
      if (key !== "$ref" || typeof child !== "string") {
        result[key] = rewrite(child, path, prefix, nextContext(context, key));
        continue;
      }
      result[key] = rewriteRef(child, path, prefix, scope);
    }
    return result;
  }

  indexDocument(root, resolve(rootFile));
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- This value has already passed the surrounding document validation.
  const result = rewrite(root, resolve(rootFile), "") as JsonObject;
  result[bundleKey] = additions;
  return hasDynamic ? specializeDynamic(result) : result;
}
