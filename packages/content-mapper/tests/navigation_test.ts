import { mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { assert, test } from "vite-plus/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { checkProject } from "./compiler.ts";
import { languageServer, positionAt } from "./lsp.ts";

interface Position {
  line: number;
  character: number;
}

interface Range {
  start: Position;
  end: Position;
}

interface Definition {
  targetUri: string;
  targetSelectionRange: Range;
}

function offsetAt(text: string, position: Position) {
  const lines = text.split("\n");
  return (
    lines.slice(0, position.line).reduce((offset, line) => offset + line.length + 1, 0) +
    position.character
  );
}

function selected(text: string, range: Range) {
  return text.slice(offsetAt(text, range.start), offsetAt(text, range.end));
}

for (const format of ["yaml", "jsonc"]) {
  test(
    `language server navigates from TypeScript into ${format} schemas`,
    { timeout: 30000 },
    async () => {
      const directory = mkdtempSync(resolve("tests/.navigation-"));
      let server: Awaited<ReturnType<typeof languageServer>> | undefined;
      try {
        mkdirSync(join(directory, "node_modules"));
        const packageDirectory = join(directory, "node_modules/openapi-content-mapper");
        symlinkSync(resolve("."), packageDirectory, "junction");
        writeFileSync(
          join(directory, "tsconfig.json"),
          JSON.stringify({
            compilerOptions: {
              strict: true,
              noEmit: true,
              module: "nodenext",
              target: "esnext",
              skipLibCheck: true,
            },
            contentMappers: [
              {
                package: "openapi-content-mapper",
                extensions: [".openapi.yaml", ".openapi.jsonc"],
              },
            ],
            include: ["consumer.ts"],
          }),
        );
        const schemaFile = join(directory, `api.openapi.${format}`);
        const schema = readFileSync(
          resolve(`tests/fixtures/navigation.${format === "jsonc" ? "openapi.jsonc" : "yaml"}`),
          "utf8",
        );
        const file = join(directory, "consumer.ts");
        const consumer = `import type { components, paths } from './api.openapi.${format}';
declare const pet: paths['/pets']['get']['responses'][200]['content']['application/json'];
declare const alias: components['schemas']['Alias'];
declare const other: components['schemas']['Other'];
declare const response: paths['/pets']['get']['responses'][200]['content']['application/json'];
pet.name;
alias.name;
response.name;
pet.kind;
pet.address.city;
pet.tags[0].label;
pet['dash-name'];
other.name;
declare const inlineBody: NonNullable<inline['requestBody']>['content']['application/json'];
declare const query: NonNullable<inline['parameters']['query']>['filter'];
declare const header: inline['responses'][201]['headers']['X-Meta'];
declare const inlineResponse: inline['responses'][201]['content']['application/json'];
declare const node: components['schemas']['NodeAlias'];
type inline = paths['/inline']['post'];
inlineBody.bodyField;
query?.queryField;
header?.headerField;
inlineResponse.inlineField;
node.nodeField;
`;
        writeFileSync(schemaFile, schema);
        writeFileSync(file, consumer);
        server = await languageServer(directory);
        server.open(file, consumer);
        const requestAt = <T>(
          method: string,
          target: string,
          text: string,
          offset: number,
          extra = {},
        ) =>
          server!.request<T>(method, {
            textDocument: { uri: pathToFileURL(target).href },
            position: positionAt(text, offset),
            ...extra,
          });
        await Promise.all(
          [
            "name",
            "kind",
            "city",
            "label",
            "dash-name",
            "bodyField",
            "queryField",
            "headerField",
            "inlineField",
            "nodeField",
          ].map(async (name) => {
            const offset = consumer.indexOf(name, consumer.indexOf("pet.name"));
            const definitions = await requestAt<Definition[]>(
              "textDocument/definition",
              file,
              consumer,
              offset,
            );
            assert.ok(definitions.length, `definition: ${name}`);
            assert.strictEqual(
              fileURLToPath(definitions[0].targetUri).toLowerCase(),
              schemaFile.toLowerCase(),
            );
            assert.strictEqual(selected(schema, definitions[0].targetSelectionRange), name);
          }),
        );
        const memberOffset = consumer.indexOf("pet.name") + "pet.".length;
        const hover = await requestAt("textDocument/hover", file, consumer, memberOffset);
        assert.ok(hover);
        const completion = await requestAt<{
          items: { label: string; filterText?: string }[];
        }>("textDocument/completion", file, consumer, memberOffset, {
          context: { triggerKind: 2, triggerCharacter: "." },
        });
        assert.ok(
          completion.items.some(
            (item) => (item.filterText ?? item.label.replace(/\?$/, "")) === "name",
          ),
        );
        const edited = consumer.replaceAll(/\bpet\b/g, "animal");
        writeFileSync(file, edited);
        server.notify("textDocument/didChange", {
          textDocument: { uri: pathToFileURL(file).href, version: 2 },
          contentChanges: [{ text: edited }],
        });
        const refreshed = await requestAt<Definition[]>(
          "textDocument/definition",
          file,
          edited,
          edited.indexOf("animal.name") + "animal.".length,
        );
        assert.ok(refreshed.length);
        assert.strictEqual(
          fileURLToPath(refreshed[0].targetUri).toLowerCase(),
          schemaFile.toLowerCase(),
        );
        assert.strictEqual(selected(schema, refreshed[0].targetSelectionRange), "name");
        const checked = checkProject(directory);
        assert.strictEqual(checked.diagnostics.length, 0, checked.output);
      } finally {
        await server?.close();
        rmSync(directory, { recursive: true, force: true, maxRetries: 10 });
      }
    },
  );
}
