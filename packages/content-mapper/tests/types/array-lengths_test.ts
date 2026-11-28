import { expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/array-lengths.yaml.snap.ts";

type Schemas = components["schemas"];

test("small array bounds constrain minimum, maximum and fixed lengths", () => {
  expectTypeOf<Schemas["Open"]>().toEqualTypeOf<string[]>();
  expectTypeOf<Schemas["AtLeastTwo"]>().toEqualTypeOf<[string, string, ...string[]]>();
  expectTypeOf<Schemas["AtMostTwo"]>().toEqualTypeOf<[] | [string] | [string, string]>();
  expectTypeOf<Schemas["AtMostThree"]>().toEqualTypeOf<
    [] | [string] | [string, string] | [string, string, string]
  >();
  expectTypeOf<Schemas["Range"]>().toEqualTypeOf<[string] | [string, string]>();
  expectTypeOf<Schemas["ExactlyTwo"]>().toEqualTypeOf<[string, string]>();
  expectTypeOf<Schemas["Empty"]>().toEqualTypeOf<[]>();
  expectTypeOf<Schemas["Impossible"]>().toBeNever();
  expectTypeOf<Schemas["NoItems"]>().toBeNever();
  expectTypeOf<Schemas["Large"]>().toEqualTypeOf<string[]>();
  expectTypeOf<Schemas["LargeWithMin"]>().toEqualTypeOf<[string, string, ...string[]]>();
});

test("positional schemas constrain only the array entries that exist", () => {
  expectTypeOf<Schemas["NumericSequence"]>().toEqualTypeOf<number[]>();
  expectTypeOf<Schemas["OptionalCoordinates"]>().toEqualTypeOf<[] | [number] | [number, number]>();
  expectTypeOf<Schemas["ClosedCoordinates"]>().toEqualTypeOf<Schemas["OptionalCoordinates"]>();
  expectTypeOf<Schemas["TaggedSequence"]>().toEqualTypeOf<
    [] | [string] | [string, number, ...boolean[]]
  >();
});

test("explicit bounds compose with positional and trailing items", () => {
  expectTypeOf<Schemas["Positional"]>().toEqualTypeOf<[string] | [string, number]>();
  expectTypeOf<Schemas["OptionalPrefix"]>().toEqualTypeOf<
    [string] | [string, number, ...boolean[]]
  >();
  expectTypeOf<Schemas["BoundedTail"]>().toEqualTypeOf<
    [string] | [string, number] | [string, number, number]
  >();
});

test("array bounds preserve recursive and referenced item types", () => {
  type Finite = string | [Finite] | [Finite, Finite];

  type Lower = string | [Lower, ...Lower[]];

  expectTypeOf<Schemas["RecursiveFinite"]>().toExtend<Finite>();
  expectTypeOf<Finite>().toExtend<Schemas["RecursiveFinite"]>();
  expectTypeOf<Schemas["RecursiveLower"]>().toExtend<Lower>();
  expectTypeOf<Lower>().toExtend<Schemas["RecursiveLower"]>();
  expectTypeOf<[]>().not.toExtend<Schemas["RecursiveFinite"]>();
  expectTypeOf<[string, string, string]>().not.toExtend<Schemas["RecursiveFinite"]>();
  expectTypeOf<[string, number]>().not.toExtend<Schemas["RecursiveLower"]>();
  expectTypeOf<[]>().not.toExtend<Schemas["FromReference"]>();
  expectTypeOf<[string]>().toExtend<Schemas["FromReference"]>();
  expectTypeOf<string>().toExtend<Schemas["FromComposedReference"]>();
  expectTypeOf<[string]>().toExtend<Schemas["FromComposedReference"]>();
  expectTypeOf<[string, string]>().not.toExtend<Schemas["FromComposedReference"]>();
  expectTypeOf<Schemas["Mixed"]>().toEqualTypeOf<[number, ...number[]] | string | null>();
});

test("tuple variants retain repeated records, single-use tails and unions in rest positions", () => {
  type Entry = {
    startOffset: number;
    endOffset: number;
    originalFilename: string;
    contentType: string;
    checksum: string;
  };
  type Cursor = {
    nextOffset: number;
    previousOffset: number;
    partitionName: string;
    continuationToken: string;
    finished: boolean;
  };
  type Choice = "read" | "write";

  expectTypeOf<Schemas["RecordsWithCursor"]>().toEqualTypeOf<[Entry] | [Entry, Cursor]>();
  expectTypeOf<Schemas["NonemptyChoice"]>().toEqualTypeOf<[Choice, ...Choice[]]>();
});

test("body and response types retain array bounds", () => {
  type Batch = paths["/batch"]["post"];

  expectTypeOf<Batch["requestBody"]["content"]["application/json"]>().toEqualTypeOf<
    [string, ...string[]]
  >();
  expectTypeOf<Batch["responses"][200]["content"]["application/json"]>().toEqualTypeOf<
    [string] | [string, string]
  >();
});

test("defaulted fields inside bounded request and response arrays can be omitted", () => {
  type Operation = paths["/defaults"]["post"];

  type Request = Operation["requestBody"]["content"]["application/json"];

  type Response = Operation["responses"][200]["content"]["application/json"];

  expectTypeOf<Request[0]>().toEqualTypeOf<{ limit?: number }>();
  expectTypeOf<Response[0]>().toEqualTypeOf<{ limit?: number }>();
  expectTypeOf<components["schemas"]["Defaults"][0]>().toEqualTypeOf<{ limit: number }>();
});
