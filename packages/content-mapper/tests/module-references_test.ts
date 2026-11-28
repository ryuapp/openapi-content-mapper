import {
  cpSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import process from "node:process";
import { assert, test } from "vite-plus/test";
import { fileURLToPath, pathToFileURL } from "node:url";
import { transform } from "../src/mapper.ts";
import { openProject } from "../src/references.ts";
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
  return (
    text
      .split("\n")
      .slice(0, position.line)
      .reduce((offset, line) => offset + line.length + 1, 0) + position.character
  );
}

const fileKey = (file: string) =>
  process.platform === "win32" ? resolve(file).toLowerCase() : resolve(file);

for (const format of ["yaml", "jsonc"]) {
  test(
    `${format} modules preserve types and navigate across reference files`,
    { timeout: 30000 },
    async () => {
      const directory = mkdtempSync(resolve("tests/.module-references-"));
      let server: Awaited<ReturnType<typeof languageServer>> | undefined;
      try {
        cpSync(resolve("tests/fixtures/modules"), directory, { recursive: true });
        mkdirSync(join(directory, "node_modules"));
        const packageDirectory = join(directory, "node_modules/openapi-content-mapper");
        symlinkSync(resolve("."), packageDirectory, "junction");
        const entryFile = join(directory, `api.openapi.${format}`);
        const petFile = join(directory, `models/pet.openapi.${format}`);
        const addressFile = join(directory, `shared/address.openapi.${format}`);
        const configFile = join(directory, "tsconfig.json");
        const options = {
          referenceFiles: [`models/pet.openapi.${format}`, `shared/address.openapi.${format}`],
        };
        writeFileSync(
          configFile,
          JSON.stringify({
            compilerOptions: {
              strict: true,
              noEmit: true,
              module: "nodenext",
              target: "esnext",
              skipLibCheck: true,
            },
            contentMappers: [
              { package: "openapi-content-mapper", extensions: [`.openapi.${format}`], options },
            ],
            files: ["consumer.ts"],
          }),
        );
        const consumerFile = join(directory, "consumer.ts");
        writeFileSync(
          consumerFile,
          `import type { components, paths } from './api.openapi.${format}';
declare const pet: components['schemas']['Pet'];
declare const pets: components['schemas']['Pets'];
declare const body: paths['/pets']['post']['requestBody']['content']['application/json'];
declare const response: paths['/pets']['post']['responses'][200]['content']['application/json'];
declare const filter: NonNullable<NonNullable<paths['/pets']['post']['parameters']['query']>['filter']>;
declare const meta: NonNullable<paths['/pets']['post']['responses'][200]['headers']['X-Meta']>;
declare const defaults: components['schemas']['Defaults'];
declare const defaultsBody: paths['/defaults']['post']['requestBody']['content']['application/json'];
const mode: string = defaults.mode;
const bodyMode: string | undefined = defaultsBody.mode;
// @ts-expect-error Request bodies keep defaulted fields optional.
const requiredBodyMode: string = defaultsBody.mode;
// @ts-expect-error Empty schemas remain unknown across module boundaries.
const petMetadata: string = pet.metadata;
// @ts-expect-error Independently authored empty schemas must also remain unknown.
const addressMetadata: string = pet.address.metadata;
pet.name;
pet.friend?.name;
pets[0].name;
body.name;
response.name;
pet.address.city;
pet.address.owner?.name;
filter.category;
meta.traceId;
`,
        );
        const files = new Map(
          [entryFile, petFile, addressFile, consumerFile].map((file) => [
            fileKey(file),
            { file, text: readFileSync(file, "utf8") },
          ]),
        );
        const entry = files.get(fileKey(entryFile))!;
        const pet = files.get(fileKey(petFile))!;
        const consumer = files.get(fileKey(consumerFile))!;
        const { project } = openProject({ configFileName: configFile, options });
        const entryOutput = transform(entry.text, entryFile, project, true, true);
        const petOutput = transform(pet.text, petFile, project, true, true);
        assert.strictEqual(entryOutput.diagnostics, undefined);
        assert.strictEqual(petOutput.diagnostics, undefined);
        for (const [output, specifier] of [
          [entryOutput, `./models/pet.openapi.${format}`],
          [petOutput, `../shared/address.openapi.${format}`],
        ] as const) {
          assert.deepStrictEqual(
            output.text.split("\n").filter((line) => line.startsWith("import type ")),
            [`import type * as __Module0 from "${specifier}";`],
          );
        }
        assert.notMatch(entryOutput.text, /(?:^|[;{]\s*)"?(?:name|city)"?:/m);
        assert.notMatch(petOutput.text, /(?:^|[;{]\s*)"?city"?:/m);

        function checkTypes() {
          const checked = checkProject(directory);
          assert.strictEqual(checked.diagnostics.length, 0, checked.output);
        }

        checkTypes();
        server = await languageServer(directory);
        server.open(consumerFile, consumer.text);
        const requestAt = <T>(
          method: string,
          document: typeof consumer,
          offset: number,
          extra = {},
        ) =>
          server!.request<T>(method, {
            textDocument: { uri: pathToFileURL(document.file).href },
            position: positionAt(document.text, offset),
            ...extra,
          });
        await Promise.all(
          [
            ["name", petFile],
            ["city", addressFile],
            ["category", petFile],
            ["traceId", addressFile],
          ].map(async ([name, target]) => {
            const definitions = await requestAt<Definition[]>(
              "textDocument/definition",
              consumer,
              consumer.text.lastIndexOf(name),
            );
            assert.ok(definitions.length, name);
            assert.strictEqual(fileKey(fileURLToPath(definitions[0].targetUri)), fileKey(target));
            const text = files.get(fileKey(target))!.text;
            const range = definitions[0].targetSelectionRange;
            assert.strictEqual(
              text.slice(offsetAt(text, range.start), offsetAt(text, range.end)),
              name,
            );
          }),
        );
        const modelDefinition = await requestAt<Definition[]>(
          "textDocument/definition",
          entry,
          entry.text.indexOf("#/Pet") + 2,
        );
        assert.strictEqual(fileKey(fileURLToPath(modelDefinition[0].targetUri)), fileKey(petFile));
        for (const name of ["PetResponse", "PetBody", "PetFilter"]) {
          // oxlint-disable-next-line no-await-in-loop -- Query each authored reference independently.
          const definitions = await requestAt<Definition[]>(
            "textDocument/definition",
            entry,
            entry.text.indexOf(`#/${name}`) + 2,
          );
          assert.ok(definitions.length, name);
          assert.strictEqual(fileKey(fileURLToPath(definitions[0].targetUri)), fileKey(petFile));
        }
      } finally {
        await server?.close();
        rmSync(directory, { recursive: true, force: true, maxRetries: 10 });
      }
    },
  );
}
