import { expectTypeOf, test } from "vite-plus/test";
import { createClient } from "@openapi-content-mapper/fetch";
import type { components, paths } from "../snapshots/types/schema-directions.yaml.snap.ts";

type Input = paths["/users"]["post"]["requestBody"]["content"]["application/json"];

type Output = paths["/users"]["post"]["responses"][200]["content"]["application/json"];

test("shared components retain fields while request and response types follow direction", () => {
  expectTypeOf<keyof components["schemas"]["User"]>().toEqualTypeOf<
    "id" | "name" | "password" | "profile" | "children" | "byName" | "pair"
  >();
  expectTypeOf<"id" extends keyof Input ? true : false>().toEqualTypeOf<false>();
  expectTypeOf<"password" extends keyof Output ? true : false>().toEqualTypeOf<false>();
  const input: Input = {
    name: "Demo",
    password: "secret",
    children: [{ name: "child", password: "s" }],
  };
  const output: Output = { id: "1", name: "Demo", children: [{ id: "2", name: "child" }] };
  // @ts-expect-error write-only fields remain required in requests
  const missingPassword: Input = { name: "Demo" };
  // @ts-expect-error read-only fields remain required in responses
  const missingId: Output = { name: "Demo" };
  void [input, output, missingPassword, missingId];
});

test("direction follows nested objects, recursive dictionaries and tuples", () => {
  expectTypeOf<NonNullable<Input["profile"]>>().toEqualTypeOf<{
    token: string;
    enabled?: boolean;
  }>();
  expectTypeOf<NonNullable<Output["profile"]>>().toEqualTypeOf<{
    readonly createdAt: string;
    enabled?: boolean;
  }>();
  expectTypeOf<NonNullable<Input["children"]>[number]>().toEqualTypeOf<Input>();
  expectTypeOf<NonNullable<Output["byName"]>[string]>().toEqualTypeOf<Output>();
  expectTypeOf<NonNullable<Input["pair"]>[0]>().toEqualTypeOf<Input | undefined>();
  expectTypeOf<NonNullable<Output["pair"]>[1]>().toEqualTypeOf<number | undefined>();
});

test("allOf retains required fields in each direction", () => {
  type Request = paths["/composed"]["post"]["requestBody"]["content"]["application/json"];

  type Response = paths["/composed"]["post"]["responses"][200]["content"]["application/json"];

  const input: Request = { name: "Demo", password: "secret", key: "k" };
  const output: Response = { id: "1", name: "Demo", trace: "t" };
  // @ts-expect-error allOf does not make write-only fields optional in requests
  const missing: Request = { name: "Demo", password: "secret" };
  void [input, output, missing];
});

test("multipart binary fields accept Blob and File without changing JSON schema types", () => {
  type Content = paths["/upload"]["post"]["requestBody"]["content"];

  type Multipart = Content["multipart/form-data"];

  expectTypeOf<Multipart["file"]>().toEqualTypeOf<Blob>();
  expectTypeOf<Multipart["raw"]>().toEqualTypeOf<Blob>();
  expectTypeOf<Multipart["files"]>().toEqualTypeOf<Blob[] | undefined>();
  expectTypeOf<Multipart["encoded"]>().toEqualTypeOf<string>();
  expectTypeOf<Multipart["optionalFile"]>().toEqualTypeOf<Blob | null | undefined>();
  expectTypeOf<Multipart["mixedFile"]>().toEqualTypeOf<Blob | number | null | undefined>();
  expectTypeOf<
    paths["/upload-json"]["post"]["requestBody"]["content"]["application/json"]["file"]
  >().toEqualTypeOf<string>();
  expectTypeOf<components["schemas"]["Binary"]>().toEqualTypeOf<string>();
  const body: Multipart = { file: new File([], "image.png"), raw: new Blob(), encoded: "aGVsbG8=" };
  const api = createClient<paths>();
  const response = api("/upload", {
    method: "POST",
    body,
    bodySerializer: (value) => {
      const form = new FormData();
      form.set("file", value.file);
      return form;
    },
  });
  expectTypeOf<
    Awaited<ReturnType<Awaited<typeof response>["json"]>>["file"]
  >().toEqualTypeOf<string>();
  void api("/upload", { method: "POST", body: new FormData() });
  // @ts-expect-error typed multipart objects require an explicit serializer
  void api("/upload", { method: "POST", body });
});
