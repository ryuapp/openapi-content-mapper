import { expectTypeOf, test } from "vite-plus/test";
import type {
  components,
  paths,
} from "../snapshots/types/schema-discriminator-dialect.yaml.snap.ts";

type Schemas = components["schemas"];

test("discriminator metadata preserves payload constraints", () => {
  type Operation = paths["/responses"]["post"];
  type Input = Operation["requestBody"]["content"]["application/json"][number];
  type Event = Operation["responses"][200]["content"]["text/event-stream"];

  expectTypeOf<{ content: string }>().toMatchTypeOf<Input>();
  expectTypeOf<{ type: "message"; content: string }>().toMatchTypeOf<Input>();
  expectTypeOf<Extract<{ type: "Message"; content: string }, Input>>().toEqualTypeOf<never>();
  expectTypeOf<Extract<Event, { type: "response.created" }>["id"]>().toEqualTypeOf<string>();
});

test("required branches retain property types and constrain object values", () => {
  type Image = Schemas["Image"];
  type Files = Schemas["Files"];

  expectTypeOf<{ image_url: string }>().toMatchTypeOf<Image>();
  expectTypeOf<{ file_id: string }>().toMatchTypeOf<Image>();
  expectTypeOf<Extract<{}, Image>>().toEqualTypeOf<never>();
  expectTypeOf<Extract<{ image_url: string; file_id: string }, Image>>().toEqualTypeOf<never>();
  expectTypeOf<{ ids: string[] }>().toMatchTypeOf<Files>();
  expectTypeOf<{ count: number }>().toMatchTypeOf<Files>();
  expectTypeOf<null>().toMatchTypeOf<Files>();
  expectTypeOf<Extract<{}, Files>>().toEqualTypeOf<never>();
});
