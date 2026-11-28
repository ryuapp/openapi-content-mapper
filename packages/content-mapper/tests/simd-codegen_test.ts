import { assert, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";

test("string escaping preserves controls and Unicode at every vector alignment", () => {
  for (let padding = 0; padding < 48; padding++) {
    const prefix = "x".repeat(padding);
    for (const suffix of [
      '"\\',
      ...Array.from({ length: 32 }, (_, code) => String.fromCharCode(code)),
      "日本語😀",
    ]) {
      const value = prefix + suffix + "end";
      const input = JSON.stringify({
        openapi: "3.2.0",
        info: { title: "Escapes", version: "1" },
        paths: {},
        components: { schemas: { Escaped: { const: value } } },
      });
      const result = transform(input, "escape.openapi.yaml");
      assert.strictEqual(result.diagnostics, undefined);
      const literal = result.text.match(/"Escaped": ("(?:\\.|[^"\\])*");/);
      assert.ok(literal, result.text);
      assert.strictEqual(JSON.parse(literal[1]), value);
    }
  }
});

test("comment terminators and line breaks are handled across vector boundaries", () => {
  for (let padding = 0; padding < 48; padding++) {
    const prefix = "x".repeat(padding);
    const input = JSON.stringify({
      openapi: "3.2.0",
      info: { title: "Comments", version: "1" },
      paths: {},
      components: {
        schemas: {
          Comment: { type: "string", description: `${prefix}*/tail\r\nnext*line\n日本語😀` },
        },
      },
    });
    const result = transform(input, "comment.openapi.yaml");
    assert.strictEqual(result.diagnostics, undefined);
    assert.ok(
      result.text.includes(
        `    /**\n     * ${prefix}* /tail\n     * next*line\n     * 日本語😀\n     */`,
      ),
      result.text,
    );
  }
});
