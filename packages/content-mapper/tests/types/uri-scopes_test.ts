import { expectTypeOf, test } from "vite-plus/test";
import type { components, paths } from "../snapshots/types/uri-scopes.yaml.snap.ts";
import type { paths as ExternalPaths } from "../snapshots/types/uri-self.yaml.snap.ts";

type Record = components["schemas"]["Record"];

type Event = ExternalPaths["/event"]["post"]["responses"][200]["content"]["application/json"];

type SharedRecord = { id: string; detail: number };

test("schema URI scopes resolve anchors and pointers relative to their resource", () => {
  expectTypeOf<Record["label"]>().toEqualTypeOf<{ name: string }>();
  expectTypeOf<Record["pointer"]>().toEqualTypeOf<{ name: string }>();
  expectTypeOf<Record["child"]>().toEqualTypeOf<number>();
  expectTypeOf<Record["next"]>().toEqualTypeOf<Record | undefined>();
  expectTypeOf<Record["$id"]>().toEqualTypeOf<string>();
  expectTypeOf<
    paths["/scoped"]["get"]["responses"][200]["content"]["application/json"]
  >().toEqualTypeOf<Record>();
});

test("anchors with the same name belong to different schema resources", () => {
  expectTypeOf<components["schemas"]["RootReference"]>().toEqualTypeOf<boolean>();
  expectTypeOf<components["schemas"]["ChildReference"]>().toEqualTypeOf<number>();
  expectTypeOf<components["schemas"]["UnicodeReference"]>().toEqualTypeOf<"unicode">();
});

test("self and schema identifiers resolve to registered local files", () => {
  expectTypeOf<Event["payload"]>().toEqualTypeOf<{ name: string }>();
  expectTypeOf<Event["part"]>().toEqualTypeOf<boolean>();
  expectTypeOf<Event["origin"]>().toEqualTypeOf<SharedRecord>();
  expectTypeOf<Event["next"]>().toEqualTypeOf<Event | undefined>();
  expectTypeOf<
    ExternalPaths["/record"]["get"]["responses"][200]["content"]["application/json"]
  >().toEqualTypeOf<SharedRecord>();
  expectTypeOf<
    ExternalPaths["/event"]["post"]["requestBody"]["content"]["application/json"]
  >().toEqualTypeOf<SharedRecord>();
  // @ts-expect-error identifiers must not hide the required payload name
  const incomplete: Event["payload"] = {};
  void incomplete;
});
