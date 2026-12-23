import { Buffer, isUtf8 } from "node:buffer";
import process from "node:process";
import { dirname, isAbsolute, relative, resolve } from "node:path";
import source coreModule from "../dist/core.wasm";
import { bundle, bundleKey, openProject } from "./references.ts";
import { isObject, sourceJson } from "./types.ts";
import type {
  ExternalDocument,
  JsonValue,
  Mapping,
  ParsedDocument,
  Project,
  SourceDocument,
  SourceError,
} from "./types.ts";

type PositionEncoding = "utf-8" | "utf-16";

type CoreFunction = (length: number, format: 0 | 1 | 2, inlineTypes: number) => 0 | 1 | 2 | 3;

interface CoreExports {
  memory: WebAssembly.Memory;
  input_ptr(length: number): number;
  decode_rpc_input(length: number): number;
  input_reserve(length: number, written: number): number;
  input_utf16_ptr(units: number): number;
  encode_utf16(units: number, offset: number): number;
  error_offset(): number;
  error_name_ptr(): number;
  error_name_len(): number;
  output_ptr(): number;
  output_len(): number;
  rpc_result(utf16: number): number;
  rpc_result_ptr(): number;
  spans_ptr(): number;
  spans_len(): number;
  spans_utf16(): number;
  span_roles_ptr?(): number;
  transform: CoreFunction;
  transform_navigation?: CoreFunction;
  transform_rpc(length: number, format: 0 | 1 | 2, inlineTypes: number, utf16: number): number;
  transform_modules?: CoreFunction;
  parse_document: CoreFunction;
}

type CoreResult =
  | { status: 0; text: string; mappings?: Mapping[] }
  | { status: 1 | 2 | 3; name: string; start: number };

interface StringToken {
  start: number;
  length: number;
  value: string;
  path: string;
  isReference?: boolean;
}

interface DiagnosticPosition {
  start: number;
  file?: string;
  reference?: string;
}

interface TransformResult {
  extension: ".ts";
  text: string;
  mappings?: Mapping[];
  diagnostics?: { messageText: string; code: number; start: number; length: number }[];
}

const instance = await WebAssembly.instantiate(coreModule);
// oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The locally built Wasm module defines this ABI; its exports are covered by runtime tests.
const wasm = instance.exports as unknown as CoreExports;
const encoder = new TextEncoder();
// Keep a leading BOM when converting offsets: it is one UTF-16 code unit in
// the original text even though parsers ignore it as a document marker.
const decoder = new TextDecoder("utf-8", { ignoreBOM: true });
const littleEndian = new Uint8Array(new Uint16Array([1]).buffer)[0] === 1;
let positionEncoding: PositionEncoding = "utf-16";
let inputCapacity = 0;
const parsedSources = new WeakMap<SourceDocument, { content: string; parsed: ParsedDocument }>();

function positionsInUtf16(
  bytes: Uint8Array,
  text: string,
  offsets: () => number[],
): (offset: number) => number {
  // ASCII byte offsets already equal UTF-16 offsets. Store adjustments only
  // after non-ASCII characters instead of indexing every span boundary.
  const boundaries: number[] = [];
  const adjustments: number[] = [];
  // Scan UTF-16 units so ASCII runs use the fast non-Unicode regexp path.
  // Group surrogate pairs explicitly to retain code-point byte offsets.
  // oxlint-disable-next-line no-control-regex -- Scan non-ASCII UTF-16 units, including the ASCII control range.
  const unicode = /[^\x00-\x7F]/g;
  let adjustment = 0;
  for (let match; (match = unicode.exec(text)) !== null;) {
    // Bound the sparse table for documents with dense Unicode text. In that
    // case, retain only the positions actually requested by source mappings.
    if (boundaries.length === 4096) {
      const positions = new Map<number, number>();
      let previous = 0;
      let length = 0;
      for (const offset of [...new Set(offsets())].toSorted((a, b) => a - b)) {
        length += decoder.decode(bytes.subarray(previous, offset)).length;
        positions.set(offset, length);
        previous = offset;
      }
      return (offset) => positions.get(offset)!;
    }
    const code = match[0].charCodeAt(0);
    let units = 1;
    if (code >= 0xd800 && code <= 0xdbff) {
      const next = text.charCodeAt(unicode.lastIndex);
      if (next >= 0xdc00 && next <= 0xdfff) {
        units = 2;
        unicode.lastIndex++;
      }
    }
    adjustment += (units === 2 ? 4 : code < 0x800 ? 2 : 3) - units;
    boundaries.push(match.index + units + adjustment);
    adjustments.push(adjustment);
  }
  if (boundaries.length === 0) {
    return (offset) => offset;
  }
  let index = 0;
  return (offset) => {
    // Adjacent span endpoints usually occupy the same ASCII run, even when
    // original source positions move backwards during schema generation.
    if (
      (index === 0 || boundaries[index - 1] <= offset) &&
      (index === boundaries.length || offset < boundaries[index])
    ) {
      return offset - (index === 0 ? 0 : adjustments[index - 1]);
    }
    let low = 0,
      high = boundaries.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (boundaries[middle] <= offset) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    index = low;
    return offset - (low === 0 ? 0 : adjustments[low - 1]);
  };
}

function callCore(
  content: string,
  fileName: string,
  fn: CoreFunction,
  inlineTypes: boolean,
  mappingEncoding: PositionEncoding,
  errorEncoding?: PositionEncoding,
): CoreResult;
function callCore(
  content: string,
  fileName: string,
  fn: CoreFunction,
  inlineTypes: boolean,
  mappingEncoding: PositionEncoding,
  errorEncoding: PositionEncoding,
  wire: boolean,
): CoreResult | Buffer;
function callCore(
  content: string,
  fileName: string,
  fn: CoreFunction,
  inlineTypes: boolean,
  mappingEncoding: PositionEncoding,
  errorEncoding = positionEncoding,
  wire = false,
): CoreResult | Buffer {
  let ptr: number;
  let length: number;
  // oxlint-disable-next-line no-control-regex -- Detect wide UTF-16 input without changing surrogate-pair scanning semantics.
  if (content.length >= 64 * 1024 && /[^\x00-\xFF]/.test(content)) {
    const chunk = 64 * 1024;
    const slack = 4096;
    let capacity = Math.max(inputCapacity, content.length + slack);
    // Late growth can retain two document-sized allocations in Wasm memory.
    let sized =
      capacity > inputCapacity &&
      Buffer.byteLength(content.slice(0, chunk), "utf8") > chunk + slack;
    if (sized) {
      capacity = Buffer.byteLength(content, "utf8");
    }
    ptr = wasm.input_ptr(capacity) >>> 0;
    if (!ptr) {
      return { status: 1, name: "InputAllocationFailed", start: 0 };
    }
    // Bound SIMD transfer scratch instead of retaining an input allocation
    // three times the source length. Keep surrogate pairs together.
    length = 0;
    for (let start = 0; start < content.length;) {
      let end = Math.min(start + chunk, content.length);
      if (end < content.length) {
        const last = content.charCodeAt(end - 1);
        const next = content.charCodeAt(end);
        if (last >= 0xd800 && last <= 0xdbff && next >= 0xdc00 && next <= 0xdfff) {
          end--;
        }
      }
      const units = end - start;
      if (!sized && capacity - length < Math.max(content.length - start, units * 3)) {
        const required = length + Buffer.byteLength(content.slice(start), "utf8");
        if (required > capacity) {
          ptr = wasm.input_reserve(required, length) >>> 0;
          if (!ptr) {
            return { status: 1, name: "InputAllocationFailed", start: 0 };
          }
          capacity = required;
        }
        sized = true;
      }
      const source = wasm.input_utf16_ptr(units) >>> 0;
      if (!source) {
        return { status: 1, name: "InputAllocationFailed", start: 0 };
      }
      Buffer.from(wasm.memory.buffer, source, units * 2).write(
        content.slice(start, end),
        "utf16le",
      );
      const written = wasm.encode_utf16(units, length) >>> 0;
      if (!written) {
        return { status: 1, name: "InputAllocationFailed", start: 0 };
      }
      length += written;
      start = end;
    }
    inputCapacity = capacity;
  } else {
    let capacity = Math.max(inputCapacity, content.length + Math.min(content.length, 4096));
    ptr = wasm.input_ptr(capacity) >>> 0;
    if (!ptr && capacity) {
      return { status: 1, name: "InputAllocationFailed", start: 0 };
    }
    const encoded = encoder.encodeInto(content, new Uint8Array(wasm.memory.buffer, ptr, capacity));
    length = encoded.written;
    if (encoded.read !== content.length) {
      const remaining = content.slice(encoded.read);
      capacity = length + Buffer.byteLength(remaining, "utf8");
      ptr = wasm.input_reserve(capacity, length) >>> 0;
      if (!ptr) {
        return { status: 1, name: "InputAllocationFailed", start: 0 };
      }
      length += encoder.encodeInto(
        remaining,
        new Uint8Array(wasm.memory.buffer, ptr + length, capacity - length),
      ).written;
    }
    inputCapacity = capacity;
  }
  const status = fn(length, documentFormat(fileName), Number(inlineTypes));
  if (status) {
    const bytes = new Uint8Array(wasm.memory.buffer, ptr, length);
    const offset = Math.min(wasm.error_offset() >>> 0, bytes.length);
    const name = decoder.decode(
      new Uint8Array(wasm.memory.buffer, wasm.error_name_ptr() >>> 0, wasm.error_name_len() >>> 0),
    );
    return {
      status,
      name,
      start: errorEncoding === "utf-8" ? offset : decoder.decode(bytes.subarray(0, offset)).length,
    };
  }
  if (wire) {
    const size = wasm.rpc_result(mappingEncoding === "utf-16" ? 1 : 0) >>> 0;
    if (size) {
      return Buffer.from(new Uint8Array(wasm.memory.buffer, wasm.rpc_result_ptr() >>> 0, size));
    }
  }
  const outputAddress = wasm.output_ptr() >>> 0;
  const outputLength = wasm.output_len() >>> 0;
  const text = decoder.decode(new Uint8Array(wasm.memory.buffer, outputAddress, outputLength));
  const spanCount = wasm.spans_len() >>> 0;
  if (!spanCount) {
    return { status, text, mappings: [] };
  }
  const convertOffsets =
    mappingEncoding === "utf-16" &&
    (length !== content.length || outputLength !== text.length) &&
    wasm.spans_utf16() !== 0;
  const spanAddress = wasm.spans_ptr() >>> 0;
  let words: Uint32Array;
  if (littleEndian) {
    words = new Uint32Array(wasm.memory.buffer, spanAddress, spanCount * 4);
  } else {
    const view = new DataView(wasm.memory.buffer, spanAddress, spanCount * 16);
    words = new Uint32Array(spanCount * 4);
    for (let i = 0; i < words.length; i++) {
      words[i] = view.getUint32(i * 4, true);
    }
  }
  const roles =
    (fn === wasm.transform_navigation || fn === wasm.transform_modules) && wasm.span_roles_ptr
      ? new Uint8Array(wasm.memory.buffer, wasm.span_roles_ptr() >>> 0, spanCount)
      : undefined;
  const offsets = (column: number) => {
    const result: number[] = [];
    for (let offset = column; offset < words.length; offset += 4) {
      const start = words[offset];
      result.push(start, start + words[offset + 1]);
    }
    return result;
  };
  // oxlint-disable-next-line unicorn/no-new-array -- Preallocate the exact Wasm span count without creating placeholder entries.
  const mappings = new Array<Mapping>(spanCount);
  if (convertOffsets) {
    // Conversion can grow Wasm memory and detach previously constructed views.
    const bytes = new Uint8Array(wasm.memory.buffer, ptr, length);
    const output = new Uint8Array(wasm.memory.buffer, outputAddress, outputLength);
    const generated = positionsInUtf16(output, text, () => offsets(0));
    const original = positionsInUtf16(bytes, content, () => offsets(2));
    for (let i = 0, offset = 0; i < spanCount; i++, offset += 4) {
      const start = words[offset];
      const source = words[offset + 2];
      const generatedStart = generated(start),
        originalStart = original(source);
      mappings[i] = [
        generatedStart,
        generated(start + words[offset + 1]) - generatedStart,
        originalStart,
        original(source + words[offset + 3]) - originalStart,
        1,
        249,
      ];
    }
  } else {
    for (let i = 0, offset = 0; i < spanCount; i++, offset += 4) {
      mappings[i] = [
        words[offset],
        words[offset + 1],
        words[offset + 2],
        words[offset + 3],
        1,
        249,
      ];
    }
  }
  if (roles) {
    for (let i = 0; i < spanCount; i++) {
      const role = roles[i];
      if (role) {
        const mapping = mappings[i];
        if (role === 2) {
          mapping[0]++;
          mapping[1] -= 2;
        }
        mapping[4] = 0;
        mapping[5] |= 256;
      }
    }
  }
  return { status, text, mappings };
}

function parse(content: string, fileName: string): ParsedDocument {
  const result = callCore(content, fileName, wasm.parse_document, false, "utf-16");
  if (result.status) {
    const before =
      positionEncoding === "utf-8"
        ? decoder.decode(encoder.encode(content).subarray(0, result.start))
        : content.slice(0, result.start);
    const line = before.split("\n").length;
    const column = before.length - before.lastIndexOf("\n");
    const error: SourceError = new Error(
      `Invalid or unsupported JSON/JSONC/YAML in ${fileName} at line ${line}, column ${column} (${result.name}).`,
    );
    error.sourceFile = fileName;
    error.sourceOffset = result.start;
    throw error;
  }
  const value = sourceJson.parse(result.text, (_key, parsedValue, context) =>
    typeof parsedValue === "number" ? sourceJson.rawJSON(context.source!) : parsedValue,
  );
  return { value, text: result.text, mappings: result.mappings ?? [] };
}

// Locate string tokens by structural path, so repeated property names in
// separate objects cannot accidentally map to one another.
function jsonStringTokens(text: string) {
  const tokens: StringToken[] = [];
  const delimiter = /["\\]/g;
  const scalarEnd = /[\s,\]}]/g;
  let i = 0;

  function whitespace() {
    while (text.charCodeAt(i) <= 32) {
      i++;
    }
  }

  function string() {
    const start = i++;
    delimiter.lastIndex = i;
    for (let match; (match = delimiter.exec(text)) !== null;) {
      if (match[0] === "\\") {
        delimiter.lastIndex++;
        continue;
      }
      i = match.index + 1;
      return { start, length: i - start };
    }
    throw new Error("Invalid JSON string");
  }

  function visit(path: string, reference = false) {
    whitespace();
    if (text[i] === "{") {
      i++;
      whitespace();
      while (text[i] !== "}") {
        const key = string();
        const name = JSON.parse(text.slice(key.start, key.start + key.length));
        const child = path + (path === "[" ? "" : ",") + JSON.stringify(name);
        const keyPath = `[${child}],"key"]`;
        tokens.push({ ...key, value: name, path: keyPath });
        whitespace();
        i++; // colon
        visit(child, name === "$ref" || name === "$dynamicRef");
        whitespace();
        if (text[i] !== ",") {
          break;
        }
        i++;
        whitespace();
      }
      i++;
      return;
    }
    if (text[i] === "[") {
      i++;
      whitespace();
      let index = 0;
      while (text[i] !== "]") {
        visit(path + (path === "[" ? "" : ",") + index++);
        whitespace();
        if (text[i] !== ",") {
          break;
        }
        i++;
        whitespace();
      }
      i++;
      return;
    }
    if (text[i] === '"') {
      const token = string();
      const valuePath = `[${path}],"value"]`;
      tokens.push({
        ...token,
        value: JSON.parse(text.slice(token.start, token.start + token.length)),
        path: valuePath,
        isReference: reference,
      });
      return;
    }
    scalarEnd.lastIndex = i;
    i = scalarEnd.exec(text)?.index ?? text.length;
  }

  visit("[");
  return tokens;
}

function utf8Positions(text: string, offsets: number[]) {
  const positions = new Map<number, number>();
  let previous = 0;
  let length = 0;
  for (const offset of [...new Set(offsets)].toSorted((a, b) => a - b)) {
    length += encoder.encode(text.slice(previous, offset)).length;
    positions.set(offset, length);
    previous = offset;
  }
  return positions;
}

function jsonWhitespace(input: string, offset: number) {
  while (input.charCodeAt(offset) <= 32) {
    offset++;
  }
  return offset;
}

// Normalization preserves object members and array elements, except removed
// URI identifiers and the appended dependency registry. Match the two token
// streams directly; constructing a full structural path for every string in
// a large OpenAPI document costs much more than generating its types.
function bundleSpans(parsed: ParsedDocument, text: string, mappings: Mapping[]) {
  const offsets = [...new Set(mappings.map((mapping) => mapping[2]))].toSorted((a, b) => a - b);
  const spans: { token: StringToken; root: { token: StringToken; span: Mapping } }[] = [];
  const delimiter = /["\\]/g;
  const scalarEnd = /[\s,\]}]/g;
  let target = 0;
  let wanted = 0;

  const whitespace = jsonWhitespace;

  function stringEnd(input: string, offset: number) {
    delimiter.lastIndex = offset + 1;
    for (let match; (match = delimiter.exec(input)) !== null;) {
      if (match[0] === "\\") {
        delimiter.lastIndex++;
      } else {
        return match.index + 1;
      }
    }
    throw new Error("Invalid JSON string");
  }

  function skip(input: string, offset: number): number {
    offset = whitespace(input, offset);
    if (input[offset] === '"') {
      return stringEnd(input, offset);
    }
    if (input[offset] === "{" || input[offset] === "[") {
      const end = input[offset++] === "{" ? "}" : "]";
      while (true) {
        offset = whitespace(input, offset);
        if (input[offset] === end) {
          return offset + 1;
        }
        offset = skip(input, offset);
        offset = whitespace(input, offset);
        if (input[offset] === ":" || input[offset] === ",") {
          offset++;
        }
      }
    }
    scalarEnd.lastIndex = offset;
    return scalarEnd.exec(input)?.index ?? input.length;
  }

  function add(
    original: number,
    originalEnd: number,
    start: number,
    end: number,
    reference = false,
  ) {
    while (wanted < offsets.length && offsets[wanted] < start + 1) {
      wanted++;
    }
    if (wanted === offsets.length || offsets[wanted] >= end - 1) {
      return;
    }
    let low = 0;
    let high = parsed.mappings.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (parsed.mappings[middle][0] < original) {
        low = middle + 1;
      } else {
        high = middle;
      }
    }
    const span = parsed.mappings[low];
    if (!span || span[0] !== original || span[1] !== originalEnd - original) {
      return;
    }
    const value = JSON.parse(parsed.text.slice(original, originalEnd));
    const normalized = JSON.parse(text.slice(start, end));
    if (value !== normalized && !reference) {
      return;
    }
    spans.push({
      token: { start, length: end - start, value: normalized, path: "", isReference: reference },
      root: { token: { start: original, length: originalEnd - original, value, path: "" }, span },
    });
  }

  function visit(original: number, reference = false, root = false): number {
    original = whitespace(parsed.text, original);
    target = whitespace(text, target);
    if (text[target] === "{") {
      let source = original + 1;
      let pending: Map<string, { key: number; end: number; value: number }> | undefined;
      target++;
      while (true) {
        target = whitespace(text, target);
        if (text[target] === "}") {
          target++;
          break;
        }
        const key = target;
        const end = stringEnd(text, key);
        const encodedName = text.slice(key, end);
        const name: string = JSON.parse(encodedName);
        if (root && name === bundleKey) {
          return parsed.text.length;
        }
        target = whitespace(text, end) + 1;
        let member = pending?.get(name);
        let sequential = false;
        while (!member) {
          source = whitespace(parsed.text, source);
          if (parsed.text[source] === "}") {
            break;
          }
          const sourceEnd = stringEnd(parsed.text, source);
          const sourceName = parsed.text.slice(source, sourceEnd);
          const value = whitespace(parsed.text, sourceEnd) + 1;
          const candidate = { key: source, end: sourceEnd, value };
          if (sourceName === encodedName || JSON.parse(sourceName) === name) {
            member = candidate;
            sequential = true;
          } else {
            pending ??= new Map();
            pending.set(JSON.parse(sourceName), candidate);
            source = whitespace(parsed.text, skip(parsed.text, value));
            if (parsed.text[source] === ",") {
              source++;
            }
          }
        }
        if (member) {
          add(member.key, member.end, key, end);
          const sourceEnd = visit(member.value, name === "$ref");
          if (sequential) {
            source = whitespace(parsed.text, sourceEnd);
            if (parsed.text[source] === ",") {
              source++;
            }
          }
        } else {
          target = skip(text, target);
        }
        target = whitespace(text, target);
        if (text[target] === ",") {
          target++;
        }
      }
      while (parsed.text[whitespace(parsed.text, source)] !== "}") {
        source = whitespace(parsed.text, source);
        source = whitespace(parsed.text, stringEnd(parsed.text, source)) + 1;
        source = whitespace(parsed.text, skip(parsed.text, source));
        if (parsed.text[source] === ",") {
          source++;
        }
      }
      return whitespace(parsed.text, source) + 1;
    }
    if (text[target] === "[") {
      original++;
      target++;
      while (text[whitespace(text, target)] !== "]") {
        original = visit(original);
        target = whitespace(text, target);
        original = whitespace(parsed.text, original);
        if (text[target] === ",") {
          target++;
          original++;
        }
      }
      target = whitespace(text, target) + 1;
      return whitespace(parsed.text, original) + 1;
    }
    if (text[target] === '"') {
      const end = stringEnd(text, target);
      const originalEnd = stringEnd(parsed.text, original);
      add(original, originalEnd, target, end, reference);
      target = end;
      return originalEnd;
    }
    target = skip(text, target);
    return skip(parsed.text, original);
  }

  visit(0, false, true);
  return spans;
}

function composeBundleMappings(
  source: string,
  parsed: ParsedDocument,
  bundledText: string,
  generatedText: string,
  generatedMappings: Mapping[],
): Mapping[] {
  const bundledSpans = bundleSpans(parsed, bundledText, generatedMappings);
  const result: Mapping[] = [];
  for (const [start, length, original, originalLength, kind, features] of generatedMappings) {
    let low = 0,
      high = bundledSpans.length;
    while (low < high) {
      const mid = (low + high) >>> 1;
      if (bundledSpans[mid].token.start + 1 <= original) {
        low = mid + 1;
      } else {
        high = mid;
      }
    }
    const match = bundledSpans[low - 1];
    if (!match) {
      continue;
    }
    const { token, root } = match;
    const tokenStart = token.start + 1;
    const tokenLength = token.length - 2;
    if (original === tokenStart && originalLength === tokenLength) {
      result.push([start, length, root.span[2], root.span[3], kind, features]);
    } else if (
      token.isReference &&
      root.token.value.includes("#/") &&
      original + originalLength === tokenStart + tokenLength &&
      original > tokenStart &&
      root.token.value.endsWith(token.value.slice(original - tokenStart)) &&
      root.token.value.at(-originalLength - 1) === "/" &&
      source.slice(root.span[2], root.span[2] + root.span[3]) === root.token.value
    ) {
      result.push([
        start,
        length,
        root.span[2] + root.span[3] - originalLength,
        originalLength,
        kind,
        features,
      ]);
    } else if (
      root.token.value === token.value &&
      original >= tokenStart &&
      original + originalLength <= tokenStart + tokenLength &&
      bundledText.slice(tokenStart, tokenStart + tokenLength) === token.value &&
      source.slice(root.span[2], root.span[2] + root.span[3]) === root.token.value
    ) {
      result.push([
        start,
        length,
        root.span[2] + original - tokenStart,
        originalLength,
        kind,
        features,
      ]);
    } else if (
      token.isReference &&
      original >= tokenStart &&
      original + originalLength <= tokenStart + tokenLength
    ) {
      result.push([start, length, root.span[2], root.span[3], 1, features & ~256]);
    }
  }
  if (positionEncoding === "utf-16") {
    return editableBundleMappings(result, source, generatedText);
  }
  const generated = utf8Positions(
    generatedText,
    result.flatMap(([start, len]) => [start, start + len]),
  );
  const original = utf8Positions(
    source,
    result.flatMap(([, , start, len]) => [start, start + len]),
  );
  return editableBundleMappings(result, source, generatedText).map(
    ([start, len, sourceStart, sourceLen, kind, features]) => [
      generated.get(start)!,
      generated.get(start + len)! - generated.get(start)!,
      original.get(sourceStart)!,
      original.get(sourceStart + sourceLen)! - original.get(sourceStart)!,
      kind,
      features,
    ],
  );
}

function editableBundleMappings(mappings: Mapping[], source: string, generated: string): Mapping[] {
  for (const mapping of mappings) {
    const [start, length, original, originalLength, kind] = mapping;
    if (
      kind === 0 &&
      (length !== originalLength ||
        generated.slice(start, start + length) !==
          source.slice(original, original + originalLength))
    ) {
      mapping[4] = 1;
      mapping[5] &= ~256;
    }
  }
  return mappings;
}

function bundledDiagnostic(
  source: string,
  parsed: ParsedDocument,
  bundledText: string,
  position: number,
  externalMetadata: Map<string, ExternalDocument>,
): DiagnosticPosition {
  if (!position) {
    return { start: 0 };
  }
  const token = jsonStringTokens(bundledText).find(
    (item) => item.isReference && item.start + 1 === position,
  );
  if (!token) {
    return { start: 0 };
  }
  const mapping: Mapping = [0, 0, position, token.length - 2, 1, 0];
  const mapped = composeBundleMappings(source, parsed, bundledText, "", [mapping])[0];
  if (mapped) {
    return { start: mapped[2] };
  }
  // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- jsonStringTokens encodes each internal token path as this tuple.
  const [path] = JSON.parse(token.path) as [string[], string];
  if (path[0] !== bundleKey) {
    return { start: 0 };
  }
  const document = externalMetadata.get(path[1]);
  if (!document) {
    return { start: 0 };
  }
  let value: JsonValue | undefined = document.value;
  for (const key of path.slice(2)) {
    value = isObject(value) ? value[key] : Array.isArray(value) ? value[Number(key)] : undefined;
  }
  return typeof value === "string"
    ? { start: 0, file: document.path, reference: value }
    : { start: 0 };
}

function rootReferencePosition(source: string, parsed: ParsedDocument, reference: string) {
  const tokens = jsonStringTokens(parsed.text).filter(
    (token) => token.isReference && token.value === reference,
  );
  if (tokens.length !== 1) {
    return 0;
  }
  const span = parsed.mappings.find(
    (mapping) => mapping[0] === tokens[0].start && mapping[1] === tokens[0].length,
  );
  if (!span) {
    return 0;
  }
  return positionEncoding === "utf-8" ? encoder.encode(source.slice(0, span[2])).length : span[2];
}

/**
 * Maps an OpenAPI document to TypeScript source and source positions for the TypeScript host.
 *
 * @param content - The original document text.
 * @param fileName - Selects the input format and provides the base path for relative references.
 * @param project - Reference files and options from `openProject`.
 * @param navigation - Include mapping roles for editor navigation.
 * @param modules - Emit type imports for supported external references.
 * @returns The generated source and mappings, or diagnostics if generation fails.
 */
export function transform(
  content: string,
  fileName = "",
  project?: Project,
  navigation = false,
  modules = false,
): TransformResult {
  return transformDocument(content, fileName, project, navigation, modules);
}

function transformDocument(
  content: string,
  fileName: string,
  project: Project | undefined,
  navigation: boolean,
  modules: boolean,
): TransformResult;
function transformDocument(
  content: string,
  fileName: string,
  project: Project | undefined,
  navigation: boolean,
  modules: boolean,
  wire: boolean,
): TransformResult | Buffer;
function transformDocument(
  content: string,
  fileName: string,
  project: Project | undefined,
  navigation: boolean,
  modules: boolean,
  wire = false,
): TransformResult | Buffer {
  if (project?.invalid) {
    return diagnostic("Invalid mapper configuration.", 1010);
  }
  let bundled = false;
  let parsed: ParsedDocument | undefined;
  const externalMetadata = new Map<string, ExternalDocument>();
  const source = content;
  const inlineTypes = project?.inlineTypes === true;
  let generate = navigation ? (wasm.transform_navigation ?? wasm.transform) : wasm.transform;
  // Deferring URI normalization avoids a JavaScript object round trip for local documents.
  let result = project?.documents.size
    ? undefined
    : callCore(content, fileName, generate, inlineTypes, positionEncoding, positionEncoding, wire);
  if (Buffer.isBuffer(result)) {
    return result;
  }
  if (project?.documents.size || result?.status === 3) {
    result = undefined;
    try {
      if (!fileName) {
        throw new Error("A source file name is required for URI scopes and external references.");
      }
      const parseSource = (text: string, path: string): ParsedDocument => {
        const absolute = resolve(path);
        const document = project?.documents.get(
          process.platform === "win32" ? absolute.toLowerCase() : absolute,
        );
        if (!document || document.content !== text) {
          return parse(text, path);
        }
        let cached = parsedSources.get(document);
        if (!cached || cached.content !== text) {
          cached = { content: text, parsed: parse(text, path) };
          parsedSources.set(document, cached);
        }
        return cached.parsed;
      };
      parsed = parseSource(content, fileName);
      const root = parsed.value;
      const resolved = bundle(
        root,
        fileName,
        project?.documents ?? new Map(),
        (text, path) => parseSource(text, path).value,
        externalMetadata,
      );
      const { [bundleKey]: references, ...resolvedRoot } = resolved;
      if (modules && wasm.transform_modules) {
        const imports: Record<string, string> = {};
        for (const [id, external] of externalMetadata) {
          if (!/\.(?:ya?ml|jsonc)$/i.test(external.path) || !isObject(external.value)) {
            continue;
          }
          let specifier = relative(dirname(fileName), external.path).replaceAll("\\", "/");
          if (!specifier.startsWith(".") && !isAbsolute(specifier)) {
            specifier = `./${specifier}`;
          }
          imports[id] = specifier;
        }
        const path = resolve(fileName);
        const registered =
          project?.documents.has(process.platform === "win32" ? path.toLowerCase() : path) ?? false;
        resolved["x-openapi-content-mapper-module"] = {
          imports,
          exports: registered,
          fragment: !isObject(root) || typeof root.openapi !== "string",
        };
        generate = wasm.transform_modules;
      }
      if (
        (modules && wasm.transform_modules) ||
        (isObject(references) && Object.keys(references).length > 0) ||
        JSON.stringify(root) !== JSON.stringify(resolvedRoot)
      ) {
        content = JSON.stringify(resolved);
        fileName = "";
        bundled = true;
      }
    } catch (error) {
      const details: SourceError = error instanceof Error ? error : new Error(String(error));
      let start = 0;
      if (details.sourceFile === fileName) {
        if (details.sourceOffset != null) {
          start = details.sourceOffset;
        } else if (parsed && typeof details.reference === "string") {
          try {
            start = rootReferencePosition(source, parsed, details.reference);
          } catch {
            // Keep the default offset when the source position cannot be recovered.
          }
        }
      }
      return diagnostic(details.message, 1012, start);
    }
  }
  const generated =
    result ??
    callCore(
      content,
      fileName,
      generate,
      inlineTypes,
      bundled ? "utf-16" : positionEncoding,
      bundled ? "utf-16" : positionEncoding,
    );
  if (generated.status) {
    const { status, name, start } = generated;
    let details: DiagnosticPosition = { start };
    if (bundled) {
      try {
        details = bundledDiagnostic(source, parsed!, content, start, externalMetadata);
      } catch {
        details = { start: 0 };
      }
    }
    const context = details.file
      ? ` In ${details.file}, reference ${JSON.stringify(details.reference)}.`
      : "";
    return diagnostic(
      `${status === 1 ? "Invalid or unsupported JSON/JSONC/YAML" : "Invalid or unsupported OpenAPI construct"}${name ? ` (${name})` : ""}.${context}`,
      1000 + status,
      details.start,
    );
  }
  const { text, mappings } = generated;
  let finalMappings = mappings ?? [];
  if (bundled) {
    try {
      finalMappings = composeBundleMappings(source, parsed!, content, text, finalMappings);
    } catch {
      finalMappings = [];
    }
  }
  return { extension: ".ts", text, mappings: finalMappings };
}

function diagnostic(messageText: string, code: number, start = 0): TransformResult {
  return {
    extension: ".ts",
    text: "export {};",
    diagnostics: [{ messageText, code, start, length: 0 }],
  };
}

let pendingChunks: Buffer[] = [];
let pendingLength = 0;
let pendingFrameLength = 0;
const emptyInput = Buffer.alloc(0);
const projects = new Map<string, Project>();
const contentField = Buffer.from('"content":"');
const metadataWindow = 8192;
const minWireSize = 64 * 1024;

function copyChunkRange(chunks: readonly Buffer[], skip: number, destination: Uint8Array): void {
  let written = 0;
  for (const chunk of chunks) {
    if (skip >= chunk.length) {
      skip -= chunk.length;
      continue;
    }
    written += chunk.copy(destination, written, skip);
    if (written === destination.length) {
      return;
    }
    skip = 0;
  }
}

function tryWireTransform(chunks: readonly Buffer[], size: number): boolean {
  if (size < minWireSize) {
    return false;
  }
  let head = chunks[0];
  if (head.length < metadataWindow) {
    head = Buffer.allocUnsafe(metadataWindow);
    copyChunkRange(chunks, 0, head);
  }
  const field = head.subarray(0, metadataWindow).indexOf(contentField);
  if (field < 0) {
    return false;
  }
  let tail = chunks.at(-1)!;
  if (tail.length < metadataWindow) {
    tail = Buffer.allocUnsafe(metadataWindow);
    copyChunkRange(chunks, size - metadataWindow, tail);
  }
  let end = tail.indexOf(34, Math.max(0, tail.length - metadataWindow));
  while (end >= 0) {
    let start = end;
    while (tail[start - 1] === 92) {
      start--;
    }
    if ((end - start) % 2 === 0) {
      break;
    }
    end = tail.indexOf(34, end + 1);
  }
  if (end < 0) {
    return false;
  }
  const contentStart = field + contentField.length;
  const prefix = head.toString("utf8", 0, contentStart - 1);
  const suffix = tail.toString("utf8", end + 1);
  try {
    const request = JSON.parse(prefix + "true" + suffix);
    if (
      request?.params?.content !== true ||
      request.jsonrpc !== "2.0" ||
      request.method !== "transform" ||
      request.id === undefined ||
      typeof request.params.fileName !== "string" ||
      JSON.parse(prefix + "false" + suffix)?.params?.content !== false
    ) {
      return false;
    }
    const project = projects.get(request.params.projectHandle);
    if (!project || project.invalid || project.documents.size) {
      return false;
    }
    const escapedLength = size - (tail.length - end) - contentStart;
    const ptr = wasm.input_ptr(escapedLength) >>> 0;
    if (!ptr) {
      return false;
    }
    const escaped = new Uint8Array(wasm.memory.buffer, ptr, escapedLength);
    copyChunkRange(chunks, contentStart, escaped);
    if (!isUtf8(escaped)) {
      return false;
    }
    const length = wasm.decode_rpc_input(escapedLength) >>> 0;
    if (!length) {
      return false;
    }
    const resultLength =
      wasm.transform_rpc(
        length,
        documentFormat(request.params.fileName),
        Number(project.inlineTypes === true),
        Number(positionEncoding === "utf-16"),
      ) >>> 0;
    if (!resultLength) {
      return false;
    }
    sendWireResult(
      request.id,
      Buffer.from(new Uint8Array(wasm.memory.buffer, wasm.rpc_result_ptr() >>> 0, resultLength)),
    );
    return true;
  } catch {
    return false;
  }
}

function documentFormat(fileName: string) {
  return /\.ya?ml$/i.test(fileName) ? 1 : /\.jsonc$/i.test(fileName) ? 2 : 0;
}

process.stdin.on("data", (chunk) => {
  const bytes = typeof chunk === "string" ? Buffer.from(chunk) : chunk;
  pendingChunks.push(bytes);
  pendingLength += bytes.length;
  // Once the header is known, collect the body without copying the growing
  // message on every chunk. Large schemas otherwise incur quadratic copying.
  if (pendingLength < pendingFrameLength) {
    return;
  }
  let triedWire = false;
  if (pendingFrameLength >= minWireSize && pendingChunks.length > 1) {
    const start = pendingChunks[0].indexOf("\r\n\r\n") + 4;
    const last = pendingChunks.at(-1)!;
    const end = last.length - (pendingLength - pendingFrameLength);
    const body = pendingChunks.slice();
    body[0] = body[0].subarray(start);
    body[body.length - 1] = last.subarray(0, end);
    triedWire = true;
    if (tryWireTransform(body, pendingFrameLength - start)) {
      const remaining = discardFrame(last, end);
      pendingChunks = remaining.length ? [remaining] : [];
      pendingLength = remaining.length;
      pendingFrameLength = 0;
      if (remaining.length === 0) {
        return;
      }
      triedWire = false;
    }
  }
  let pending =
    pendingChunks.length === 1 ? pendingChunks[0] : Buffer.concat(pendingChunks, pendingLength);
  pendingChunks = [];
  pendingLength = 0;
  pendingFrameLength = 0;
  while (true) {
    const end = pending.indexOf("\r\n\r\n");
    if (end < 0) {
      if (pending.length > 0) {
        pendingChunks = [pending];
        pendingLength = pending.length;
      }
      return;
    }
    const match = /^content-length:\s*(\d+)\s*$/im.exec(pending.subarray(0, end).toString("ascii"));
    if (!match) {
      process.exitCode = 1;
      process.stdin.destroy();
      return;
    }
    const size = Number(match[1]);
    if (pending.length < end + 4 + size) {
      pendingChunks = [pending];
      pendingLength = pending.length;
      pendingFrameLength = end + 4 + size;
      return;
    }
    const frameEnd = end + 4 + size;
    if (!triedWire && tryWireTransform([pending.subarray(end + 4, frameEnd)], size)) {
      pending = discardFrame(pending, frameEnd);
      continue;
    }
    triedWire = false;
    let request;
    try {
      request = JSON.parse(pending.toString("utf8", end + 4, frameEnd));
    } catch {
      pending = discardFrame(pending, frameEnd);
      send({ jsonrpc: "2.0", id: null, error: { code: -32700, message: "Parse error" } });
      continue;
    }
    pending = discardFrame(pending, frameEnd);
    if (
      !request ||
      typeof request !== "object" ||
      Array.isArray(request) ||
      request.jsonrpc !== "2.0" ||
      typeof request.method !== "string"
    ) {
      send({
        jsonrpc: "2.0",
        id: request?.id ?? null,
        error: { code: -32600, message: "Invalid request" },
      });
      continue;
    }
    const notification = request.id === undefined;
    try {
      let result;
      if (request.method === "initialize") {
        const encodings = request.params?.positionEncodings;
        if (
          !Array.isArray(encodings) ||
          (!encodings.includes("utf-16") && !encodings.includes("utf-8"))
        ) {
          throw new TypeError("No supported position encoding");
        }
        positionEncoding = encodings.includes("utf-16") ? "utf-16" : "utf-8";
        result = { positionEncoding, diagnosticSource: "openapi-content-mapper" };
      } else if (request.method === "openProject") {
        if (!request.params || typeof request.params.projectHandle !== "string") {
          throw new TypeError("Invalid project handle");
        }
        const opened = openProject(request.params);
        projects.set(request.params.projectHandle, opened.project);
        result = opened.result;
      } else if (request.method === "closeProject") {
        if (!request.params || typeof request.params.projectHandle !== "string") {
          throw new TypeError("Invalid project handle");
        }
        projects.delete(request.params.projectHandle);
        result = {};
      } else if (request.method === "transform") {
        if (
          !request.params ||
          typeof request.params.content !== "string" ||
          typeof request.params.fileName !== "string" ||
          !projects.has(request.params.projectHandle)
        ) {
          throw new TypeError("Invalid transform parameters or unopened project");
        }
        result = transformDocument(
          request.params.content,
          request.params.fileName,
          projects.get(request.params.projectHandle),
          true,
          true,
          !notification,
        );
      } else {
        if (!notification) {
          send({
            jsonrpc: "2.0",
            id: request.id,
            error: { code: -32601, message: "Method not found" },
          });
        }
        continue;
      }
      if (!notification) {
        if (Buffer.isBuffer(result)) {
          sendWireResult(request.id, result);
        } else {
          send({ jsonrpc: "2.0", id: request.id, result });
        }
      }
    } catch (error) {
      if (!notification) {
        send({
          jsonrpc: "2.0",
          id: request.id,
          error: {
            code: -32602,
            message: error instanceof Error ? error.message : "Invalid parameters",
          },
        });
      }
    }
  }
});

function discardFrame(buffer: Buffer, end: number): Buffer {
  if (end === buffer.length) {
    return emptyInput;
  }
  const remaining = buffer.subarray(end);
  // A short tail would otherwise keep the consumed frame alive during type generation.
  return end >= 64 * 1024 && remaining.length <= end ? Buffer.from(remaining) : remaining;
}

function send(message: unknown) {
  const body = JSON.stringify(message);
  process.stdout.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n`);
  process.stdout.write(body);
}

function sendWireResult(id: unknown, body: Buffer) {
  const prefix = Buffer.from(`{"jsonrpc":"2.0","id":${JSON.stringify(id)},"result":`);
  process.stdout.cork();
  process.stdout.write(`Content-Length: ${prefix.length + body.length + 1}\r\n\r\n`);
  process.stdout.write(prefix);
  process.stdout.write(body);
  process.stdout.write("}");
  process.stdout.uncork();
}
