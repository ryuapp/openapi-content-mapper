export type JsonValue = null | boolean | number | string | JsonValue[] | JsonObject;

export interface JsonObject {
  [key: string]: JsonValue | undefined;
}

// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The supported Node runtime supplies these JSON APIs beyond the compiler library declarations.
export const sourceJson = JSON as unknown as {
  rawJSON(text: string): JsonObject;
  isRawJSON(value: unknown): boolean;
  parse(
    text: string,
    reviver: (key: string, value: unknown, context: { source?: string }) => unknown,
  ): JsonValue;
};

export function isObject(value: unknown): value is JsonObject {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}

export interface SourceDocument {
  path: string;
  content: string;
}

export interface Project {
  inlineTypes?: boolean;
  documents: Map<string, SourceDocument>;
  invalid: boolean;
}

export interface ExternalDocument {
  path: string;
  value: JsonValue;
}

export type Mapping = [number, number, number, number, number, number];

export interface ParsedDocument {
  value: JsonValue;
  text: string;
  mappings: Mapping[];
}

export interface SourceError extends Error {
  sourceFile?: string;
  sourceOffset?: number;
  reference?: string;
}
