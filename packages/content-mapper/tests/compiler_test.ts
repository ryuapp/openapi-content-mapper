import { assert, test } from "vite-plus/test";
import {
  mkdtempSync,
  copyFileSync,
  mkdirSync,
  readFileSync,
  readdirSync,
  renameSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { basename, join, resolve } from "node:path";
import { checkProject, projectSession } from "./compiler.ts";

const root = (target: string) =>
  `openapi: 3.1.0\npaths: {}\ncomponents:\n  schemas:\n    Pet: {$ref: '${target}'}\n`;

test(
  "native mapper imports preserve directional and dynamic types across registered files",
  { timeout: 20000 },
  () => {
    const dir = mkdtempSync(resolve("tests/.schema-compiler-"));
    try {
      const packageDir = join(dir, "node_modules/openapi-content-mapper");
      mkdirSync(join(dir, "node_modules"));
      symlinkSync(resolve("."), packageDir, "junction");
      for (const [source, destination] of [
        ["schema-directions.yaml", "directions.openapi.yaml"],
        ["legacy-nullable.yaml", "legacy.openapi.yaml"],
        ["dynamic-references.yaml", "dynamic.openapi.yaml"],
        ["request-defaults.yaml", "defaults.openapi.yaml"],
        ["allof-required.yaml", "required.openapi.yaml"],
        ["discriminator-parent-mapping.yaml", "mapped.openapi.yaml"],
      ]) {
        copyFileSync(resolve("tests/fixtures", source), join(dir, destination));
      }
      writeFileSync(
        join(dir, "api.openapi.yaml"),
        `openapi: 3.1.0
paths:
  /users:
    post:
      requestBody:
        required: true
        content:
          application/json:
            schema: {$ref: './directions.openapi.yaml#/components/schemas/User'}
      responses:
        '200':
          content:
            application/json:
              schema: {$ref: './directions.openapi.yaml#/components/schemas/User'}
  /trees:
    get:
      responses:
        '200':
          content:
            application/json:
              schema: {$ref: './dynamic.openapi.yaml#/components/schemas/Colored'}
  /defaults:
    post:
      requestBody:
        required: true
        content:
          application/json:
            schema: {$ref: './defaults.openapi.yaml#/components/schemas/Record'}
      responses:
        '204': {description: Accepted}
  /required:
    post:
      requestBody:
        required: true
        content:
          application/json:
            schema: {$ref: './required.openapi.yaml#/components/schemas/Directional'}
      responses:
        '204': {description: Accepted}
  /mapped:
    post:
      requestBody:
        required: true
        content:
          application/json:
            schema: {$ref: './mapped.openapi.yaml#/components/schemas/Child'}
      responses:
        '200':
          content:
            application/json:
              schema: {$ref: './mapped.openapi.yaml#/components/schemas/Child'}
`,
      );
      writeFileSync(
        join(dir, "consumer.ts"),
        `
      import type { paths } from "./api.openapi.yaml";
      import type { paths as Local } from "./directions.openapi.yaml";
      import type { paths as Legacy } from "./legacy.openapi.yaml";
      import type { paths as Defaults } from "./defaults.openapi.yaml";
      import type { components as Required } from "./required.openapi.yaml";
      import { createClient } from "@openapi-content-mapper/fetch";
      type Input = paths["/users"]["post"]["requestBody"]["content"]["application/json"];
      type Output = paths["/users"]["post"]["responses"][200]["content"]["application/json"];
      const input: Input = { name: "Demo", password: "s", children: [{ name: "child", password: "s" }] };
      const output: Output = { id: "1", name: "Demo", children: [{ id: "2", name: "child" }] };
      // @ts-expect-error read-only fields are not part of request types
      type InputId = Input["id"];
      // @ts-expect-error write-only fields are not part of response types
      type OutputPassword = Output["password"];
      type Tree = paths["/trees"]["get"]["responses"][200]["content"]["application/json"];
      const tree: Tree = { data: "root", color: "red", children: [{ data: "child", color: "blue" }] };
      // @ts-expect-error recursive dynamic children retain their enclosing resource's fields
      const invalid: Tree = { data: "root", color: "red", children: [{ data: "child" }] };
      const api = createClient<Local>();
      type DefaultInput = Defaults["/records"]["post"]["requestBody"]["content"]["application/json"];
      const defaults: DefaultInput = { name: "record", active: true, nested: {}, children: [{ name: "child", active: true }] };
      // @ts-expect-error defaults do not override explicit required constraints
      const missingDefault: DefaultInput = { name: "record" };
      // @ts-expect-error required-only allOf siblings constrain referenced properties
      const missingRequired: Required["schemas"]["Referenced"] = {};
      const crossFile = createClient<paths>();
      crossFile.request("/defaults", { method: "POST", body: defaults });
      crossFile.request("/required", { method: "POST", body: { name: "record", secret: "s" } });
      // @ts-expect-error required-only constraints survive external input projection
      crossFile.request("/required", { method: "POST", body: { secret: "s" } });
      // @ts-expect-error required-only constraints preserve write-only fields in requests
      crossFile.request("/required", { method: "POST", body: { name: "record" } });
      const mapped = crossFile.request("/mapped", { method: "POST", body: { kind: "#sample.Child", value: 1 } });
      // @ts-expect-error external mappings retain their literal labels
      crossFile.request("/mapped", { method: "POST", body: { kind: "Child", value: 1 } });
      void mapped.then(async (response) => {
        const child = await response.json();
        const tag: "#sample.Child" | "child/alias~#%" = child.kind;
        return tag;
      });
      const legacy: Legacy["/records"]["post"]["requestBody"]["content"]["application/json"] = { name: null, secret: "s", children: null };
      api.request("/upload", { method: "POST", body: { file: new File([], "image.png"), raw: new Blob(), encoded: "x" }, bodySerializer(value) {
        const form = new FormData();
        form.set("file", value.file);
        return form;
      } });
      void [input, output, tree, invalid, legacy, defaults, missingDefault, missingRequired];
    `,
      );
      writeFileSync(
        join(dir, "tsconfig.json"),
        JSON.stringify({
          compilerOptions: { strict: true, noEmit: true, module: "nodenext", target: "esnext" },
          contentMappers: [
            {
              package: "openapi-content-mapper",
              extensions: [".openapi.yaml"],
              options: {
                referenceFiles: [
                  "directions.openapi.yaml",
                  "dynamic.openapi.yaml",
                  "legacy.openapi.yaml",
                  "defaults.openapi.yaml",
                  "required.openapi.yaml",
                  "mapped.openapi.yaml",
                ],
              },
            },
          ],
          include: ["consumer.ts"],
        }),
      );
      const checked = checkProject(dir);
      assert.strictEqual(checked.diagnostics.length, 0, checked.output);
    } finally {
      rmSync(dir, { recursive: true, force: true });
    }
  },
);
for (const format of ["yaml", "jsonc"]) {
  test(
    `TypeScript tracks registered ${format} references across API snapshots`,
    {
      timeout: 45000,
    },
    () => {
      const entryName = `api.openapi.${format}`;
      const rootSource = (target: string) =>
        format === "yaml"
          ? root(target)
          : `// JSONC root\n{"openapi":"3.1.0","paths":{},"components":{"schemas":{"Pet":{"$ref":${JSON.stringify(target)},},},},}`;
      const idSchema = (type: string) =>
        format === "yaml"
          ? `Id: {type: ${type}}\n`
          : `/* JSONC dependency */ {"Id":{"type":${JSON.stringify(type)},},}`;
      const dir = mkdtempSync(resolve("tests/.references-compiler-"));
      try {
        mkdirSync(join(dir, "node_modules"));
        const packageDir = join(dir, "node_modules/openapi-content-mapper");
        symlinkSync(resolve("."), packageDir, "junction");
        mkdirSync(join(dir, "models"));
        const entry = join(dir, entryName);

        writeFileSync(entry, rootSource("./models/pet.openapi.yaml#/Pet"));
        writeFileSync(
          join(dir, "models/pet.openapi.yaml"),
          `Pet: {type: object, required: [id], properties: {id: {$ref: '../id.openapi.${format}#/Id'}}}\n`,
        );
        const idFile = join(dir, `id.openapi.${format}`);
        const integer = idSchema("integer");
        writeFileSync(idFile, integer);
        writeFileSync(
          join(dir, "consumer.ts"),
          `import type { components } from './${entryName}';\ndeclare const pet: components['schemas']['Pet'];\nconst id: number = pet.id;\n`,
        );
        const referenceFiles = ["models/pet.openapi.yaml", `id.openapi.${format}`];
        const writeConfig = () =>
          writeFileSync(
            join(dir, "tsconfig.json"),
            JSON.stringify({
              compilerOptions: {
                strict: true,
                noEmit: true,
                incremental: true,
                module: "nodenext",
                moduleResolution: "nodenext",
                target: "es2022",
              },
              contentMappers: [
                {
                  package: "openapi-content-mapper",
                  extensions: [".openapi.yaml", ".openapi.jsonc"],
                  options: { referenceFiles },
                },
              ],
              include: ["consumer.ts"],
            }),
          );
        writeConfig();
        for (let pass = 0; pass < 2; pass++) {
          const checked = checkProject(dir);
          assert.strictEqual(checked.diagnostics.length, 0, checked.output);
        }
        // Separate API sessions must observe changes after the mapper exits.
        writeFileSync(idFile, idSchema("boolean"));
        const offlineChange = checkProject(dir);
        assert.deepStrictEqual(
          offlineChange.diagnostics.map(({ fileName, code }) => [basename(fileName!), code]),
          [["consumer.ts", 2322]],
        );
        writeFileSync(idFile, integer);
        assert.strictEqual(checkProject(dir).diagnostics.length, 0);

        using session = projectSession(dir);
        assert.strictEqual(session.check().diagnostics.length, 0);
        writeFileSync(idFile, idSchema("boolean"));
        assert.notStrictEqual(session.update({ changed: [idFile] }).diagnostics.length, 0);
        rmSync(idFile);
        const deleted = session.update({ deleted: [idFile] });
        assert.deepStrictEqual(
          deleted.diagnostics.map(({ fileName, code }) => [basename(fileName!), code]),
          [
            ["tsconfig.json", 1011],
            [entryName, 1010],
            ["consumer.ts", 2305],
          ],
        );
        writeFileSync(idFile, integer);
        const recreated = session.update({ created: [idFile] });
        assert.strictEqual(recreated.diagnostics.length, 0, recreated.output);
        writeFileSync(join(dir, "replacement.yaml"), idSchema("string"));
        renameSync(join(dir, "replacement.yaml"), idFile);
        assert.notStrictEqual(session.update({ changed: [idFile] }).diagnostics.length, 0);
        writeFileSync(idFile, integer);
        assert.strictEqual(session.update({ changed: [idFile] }).diagnostics.length, 0);

        const other = join(dir, "other.openapi.yaml");
        writeFileSync(
          other,
          "Pet: {type: object, required: [id], properties: {id: {type: integer}}}\n",
        );
        writeFileSync(entry, rootSource("./other.openapi.yaml#/Pet"));
        const unregistered = session.update({ created: [other], changed: [entry] });
        assert.deepStrictEqual(
          unregistered.diagnostics
            .filter(({ code }) => code === 1012)
            .map(({ fileName, text }) => [resolve(fileName!), text]),
          [
            [
              entry,
              `In ${entry}, reference "./other.openapi.yaml#/Pet": External reference is not registered in referenceFiles: ${other}`,
            ],
          ],
        );
        referenceFiles.push("other.openapi.yaml");
        writeConfig();
        const registered = session.update({ changed: [join(dir, "tsconfig.json")] });
        assert.strictEqual(registered.diagnostics.length, 0, registered.output);
        writeFileSync(
          other,
          "Pet: {type: object, required: [id], properties: {id: {type: boolean}}}\n",
        );
        const changed = session.update({ changed: [other] });
        assert.deepStrictEqual(
          changed.diagnostics.map(({ fileName, code }) => [basename(fileName!), code]),
          [["consumer.ts", 2322]],
        );
      } finally {
        rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
      }
    },
  );
}

test("TypeScript API imports OpenAPI fixtures and refreshes external references", () => {
  const dir = mkdtempSync(resolve("tests", ".ts71-"));
  try {
    mkdirSync(join(dir, "node_modules"));
    const packageDir = join(dir, "node_modules", "openapi-content-mapper");
    symlinkSync(resolve("."), packageDir, "junction");
    writeFileSync(join(dir, "api.openapi.yaml"), readFileSync(resolve("tests/fixtures/pets.yaml")));
    writeFileSync(join(dir, "api.openapi.yml"), readFileSync(resolve("tests/fixtures/pets.yaml")));
    writeFileSync(
      join(dir, "api.openapi.jsonc"),
      readFileSync(resolve("tests/fixtures/pets.openapi.jsonc")),
    );
    writeFileSync(
      join(dir, "jsonc.ts"),
      readFileSync(resolve("tests/types/jsonc_test.ts"), "utf8").replace(
        "../snapshots/types/pets.openapi.jsonc.snap.ts",
        "./api.openapi.jsonc",
      ),
    );
    const fixtureNames = readdirSync(resolve("tests/fixtures"))
      .filter((name) => name.endsWith(".yaml"))
      .map((name) => name.slice(0, -5));
    for (const name of fixtureNames) {
      writeFileSync(
        join(dir, `${name}.openapi.yaml`),
        readFileSync(resolve(`tests/fixtures/${name}.yaml`), "utf8").replaceAll(
          ".yaml",
          ".openapi.yaml",
        ),
      );
    }
    writeFileSync(
      join(dir, "fixture-imports.ts"),
      fixtureNames
        .map(
          (name, index) => `export type Fixture${index} = import('./${name}.openapi.yaml').paths;`,
        )
        .join("\n"),
    );
    // Mapped YAML imports exercise the compiler integration alongside the declaration checks.
    const assertions = readFileSync(resolve("tests/types/versions_test.ts"), "utf8");
    const mappedAssertions = assertions.replaceAll(
      /\.\.\/snapshots\/types\/([^'"]+)\.yaml\.snap\.ts/g,
      "./$1.openapi.yaml",
    );
    writeFileSync(join(dir, "versions.ts"), mappedAssertions);
    writeFileSync(
      join(dir, "discriminator-sharing.ts"),
      readFileSync(resolve("tests/types/discriminator-sharing_test.ts"), "utf8").replace(
        "../snapshots/types/discriminator-sharing.yaml.snap.ts",
        "./discriminator-sharing.openapi.yaml",
      ),
    );
    writeFileSync(
      join(dir, "discriminator-inheritance.ts"),
      readFileSync(resolve("tests/types/discriminator-inheritance_test.ts"), "utf8")
        .replace(
          "../snapshots/types/discriminator-inheritance.yaml.snap.ts",
          "./discriminator-inheritance.openapi.yaml",
        )
        .replace(
          "../snapshots/types/discriminator-external-inheritance.yaml.snap.ts",
          "./discriminator-external-inheritance.openapi.yaml",
        ),
    );
    writeFileSync(
      join(dir, "uri-scopes.ts"),
      readFileSync(resolve("tests/types/uri-scopes_test.ts"), "utf8")
        .replaceAll("../snapshots/types/uri-scopes.yaml.snap.ts", "./uri-scopes.openapi.yaml")
        .replaceAll("../snapshots/types/uri-self.yaml.snap.ts", "./uri-self.openapi.yaml"),
    );
    writeFileSync(
      join(dir, "recursive-containers.ts"),
      readFileSync(resolve("tests/types/recursive-containers_test.ts"), "utf8").replace(
        "../snapshots/types/recursive-containers.yaml.snap.ts",
        "./recursive-containers.openapi.yaml",
      ),
    );
    writeFileSync(
      join(dir, "literal-composition.ts"),
      readFileSync(resolve("tests/types/literal-composition_test.ts"), "utf8").replace(
        "../snapshots/types/literal-composition.yaml.snap.ts",
        "./literal-composition.openapi.yaml",
      ),
    );
    for (const name of ["fixture-exports", "schema-matrix", "schema-combinations"]) {
      writeFileSync(
        join(dir, `${name}.ts`),
        readFileSync(resolve(`tests/types/${name}_test.ts`), "utf8").replaceAll(
          /\.\.\/snapshots\/types\/([^'"]+)\.yaml\.snap\.ts/g,
          "./$1.openapi.yaml",
        ),
      );
    }
    writeFileSync(
      join(dir, "yaml-edges.ts"),
      `
      import { expectTypeOf } from 'vite-plus/test';
      import type { components, paths } from './yaml-edge-cases.openapi.yaml';
      type Record = components['schemas']['QuotedRecord'];
      expectTypeOf<Record["it's: field"]>().toEqualTypeOf<"it's # literal" | "it's, literal" | "it's: literal">();
      expectTypeOf<Record['emptyLiteral']>().toEqualTypeOf<'' | undefined>();
      expectTypeOf<Record['emptyFolded']>().toEqualTypeOf<'' | undefined>();
      expectTypeOf<paths['/quotes']['get']['responses'][200]['content']['application/json']>().toEqualTypeOf<Record>();
    `,
    );
    mkdirSync(join(dir, "references"));
    const referenceFiles = readdirSync(resolve("tests/fixtures/references"))
      .filter((name) => name.endsWith(".yaml"))
      .map((name) => {
        const target = `references/${name.replace(".yaml", ".openapi.yaml")}`;
        writeFileSync(
          join(dir, target),
          readFileSync(resolve("tests/fixtures/references", name), "utf8").replaceAll(
            ".yaml",
            ".openapi.yaml",
          ),
        );
        return target;
      });
    writeFileSync(
      join(dir, "tsconfig.json"),
      JSON.stringify({
        compilerOptions: {
          strict: true,
          noEmit: true,
          module: "nodenext",
          moduleResolution: "nodenext",
          target: "es2022",
          lib: ["es2022", "dom", "dom.iterable"],
          skipLibCheck: true,
        },
        contentMappers: [
          {
            package: "openapi-content-mapper",
            extensions: [".openapi.yaml", ".openapi.jsonc"],
            options: {
              referenceFiles,
            },
          },
        ],
        include: [
          "consumer.ts",
          "fixture-imports.ts",
          "versions.ts",
          "yaml-edges.ts",
          "discriminator-sharing.ts",
          "discriminator-inheritance.ts",
          "uri-scopes.ts",
          "recursive-containers.ts",
          "literal-composition.ts",
          "jsonc.ts",
          "fixture-exports.ts",
          "schema-matrix.ts",
          "schema-combinations.ts",
        ],
      }),
    );
    writeFileSync(
      join(dir, "consumer.ts"),
      `
      import { expectTypeOf } from 'vite-plus/test';
      import { createClient } from '@openapi-content-mapper/fetch';
      import type { paths } from './api.openapi.yaml';
      import type { paths as HeaderPaths } from './header-parameters.openapi.yaml';
      import type { paths as BodyPaths } from './request-bodies.openapi.yaml';
      import type { components as Schemas } from './schema-combinations.openapi.yaml';
      import type { paths as MatrixPaths } from './operation-matrix.openapi.yaml';
      import type { paths as ParameterPaths, components as ParameterComponents } from './parameter-cases.openapi.yaml';
      import type { paths as ExternalPaths } from './external.openapi.yaml';
      import type { paths as CyclicPaths } from './cyclic-external.openapi.yaml';
      import type { paths as ExternalItemPaths } from './external-path-item.openapi.yaml';
      import type { paths as PointerPaths } from './pointer-external.openapi.yaml';
      import type { components as DiscriminatorUnions } from './discriminator-unions.openapi.yaml';
      import type { components as CompositionCases } from './composition-cases.openapi.yaml';
      import type { components as AdvancedSchemas } from './schema-features.openapi.yaml';
      type GetPet = paths['/pets/{id}']['get'];
      expectTypeOf<GetPet['parameters']['path']>().toEqualTypeOf<{ id: string }>();
      expectTypeOf<GetPet['responses'][200]['content']['application/json']['name']>().toEqualTypeOf<string>();
      const client = createClient<paths>();
      client.request('/pets/{id}', { method: "GET", params: { path: { id: 'cat' } } });
      // @ts-expect-error path parameters are required
      client.request('/pets/{id}', { method: "GET" });
      // @ts-expect-error path id is a string
      client.request('/pets/{id}', { method: "GET", params: { path: { id: 1 } } });
      expectTypeOf<HeaderPaths['/search']['get']['parameters']['header']>().toEqualTypeOf<{ 'X-Ids': number[]; 'X-Filter'?: { role: string; active?: boolean } }>();
      const headers = createClient<HeaderPaths>();
      headers.request('/search', { method: "GET", headers: { 'X-Ids': [1, 2] } });
      // @ts-expect-error X-Ids requires an array of numbers
      headers.request('/search', { method: "GET", headers: { 'X-Ids': '1,2' } });
      type Message = BodyPaths['/messages']['post'];
      expectTypeOf<Message['requestBody']['content']['application/json']>().toEqualTypeOf<{ message: string }>();
      expectTypeOf<Message['requestBody']['content']['text/plain']>().toEqualTypeOf<string>();
      expectTypeOf<Message['responses'][204]['content']>().toEqualTypeOf<undefined>();
      type Receipt = BodyPaths['/referenced']['post']['responses'][200]['content']['application/json'];
      expectTypeOf<Receipt>().toEqualTypeOf<{ accepted?: boolean }>();
      expectTypeOf<Schemas['schemas']['EmptyEnum']>().toEqualTypeOf<never>();
      expectTypeOf<Schemas['schemas']['EmptyNullableEnum']>().toBeNever();
      expectTypeOf<MatrixPaths['/records/{id}']['get']['parameters']['query']>().toEqualTypeOf<{ version: 'current' | 'previous' }>();
      expectTypeOf<MatrixPaths['/records/{id}']['delete']['parameters']['query']>().toEqualTypeOf<{ version?: number } | undefined>();
      expectTypeOf<MatrixPaths['/records/{id}']['get']['responses'][200]['content']['application/json']>().toEqualTypeOf<{ id: string; state: 'active' | 'archived' }>();
      type ParameterGet = ParameterPaths['/search/{id}']['get'];
      expectTypeOf<ParameterGet['parameters']['query']>().toEqualTypeOf<{ mode: 'exact' | 'fuzzy'; limit?: number; active?: boolean; tags?: string[] }>();
      expectTypeOf<ParameterGet['parameters']['cookie']>().toEqualTypeOf<{ token: string; session?: string }>();
      expectTypeOf<ParameterGet['responses'][200]['content']['application/json']>().toEqualTypeOf<ParameterComponents['schemas']['Result'][]>();
      const search = createClient<ParameterPaths>();
      search.request('/search/{id}', { method: "GET", params: { path: { id: 1 }, query: { mode: 'exact' } }, headers: { 'X-Request-ID': 'req', Cookie: 'token=abc' } });
      // @ts-expect-error query mode is required
      search.request('/search/{id}', { method: "GET", params: { path: { id: 1 } } });
      type Category = ExternalPaths['/categories']['get']['responses'][200]['content']['application/json'];
      expectTypeOf<Category['name']>().toEqualTypeOf<string>();
      expectTypeOf<Category['children']>().toEqualTypeOf<Category[] | undefined>();
      expectTypeOf<NonNullable<Category['owner']>['id']>().toEqualTypeOf<number>();
      type NodeA = CyclicPaths['/graph']['get']['responses'][200]['content']['application/json'];
      type NodeB = NonNullable<NodeA['next']>;
      expectTypeOf<NodeB['count']>().toEqualTypeOf<number>();
      expectTypeOf<NodeB['next']>().toEqualTypeOf<NodeA | undefined>();
      expectTypeOf<ExternalItemPaths['/users/{id}']['get']['parameters']['query']>().toEqualTypeOf<{ page: number }>();
      expectTypeOf<ExternalItemPaths['/users/{id}']['delete']['parameters']['query']>().toEqualTypeOf<{ page?: string } | undefined>();
      expectTypeOf<PointerPaths['/escaped']['get']['responses'][200]['content']['application/json']>().toEqualTypeOf<{ message: string }>();
      expectTypeOf<PointerPaths['/unicode']['get']['responses'][200]['content']['application/json']>().toEqualTypeOf<number>();
      type Event = DiscriminatorUnions['schemas']['Event'];
      expectTypeOf<{ kind: 'detail'; text: string }>().toMatchTypeOf<Event>();
      expectTypeOf<{ kind: 'expanded'; code: number }>().toMatchTypeOf<Event>();
      // @ts-expect-error the discriminator does not remove the variant's required fields
      const missingDetail: Event = { kind: 'detail' };
      void missingDetail;
      expectTypeOf<{ id: string; name: string }>().toMatchTypeOf<CompositionCases['schemas']['ObjectAllOf']>();
      expectTypeOf<CompositionCases['schemas']['EmptyPropertiesAllOf']>().toEqualTypeOf<{ id: string } & Record<string, unknown>>();
      // @ts-expect-error object anyOf must retain its required branch properties
      const emptyRecord: CompositionCases['schemas']['ObjectAnyOf'] = {};
      void emptyRecord;
      expectTypeOf<{ id: string }>().toMatchTypeOf<CompositionCases['schemas']['TypedReference']>();
      expectTypeOf<{ id: string }>().toMatchTypeOf<AdvancedSchemas['schemas']['RequiredTypedReference']>();
      // @ts-expect-error a type object sibling excludes an array branch
      const arrayObject: AdvancedSchemas['schemas']['TypedObjectUnion'] = ['a'];
      void arrayObject;
      expectTypeOf<{ id: string }>().toMatchTypeOf<CompositionCases['schemas']['NullableObjectAllOf']>();
      expectTypeOf<CompositionCases['schemas']['NullableObjectAnyOf']>().toMatchTypeOf<{ id: string } | null>();
      expectTypeOf<{ id: string }>().toMatchTypeOf<AdvancedSchemas['schemas']['NullableObjectOneOf']>();
    `,
    );
    const checked = checkProject(dir);
    assert.strictEqual(checked.diagnostics.length, 0, checked.output);

    // A compound extension must not claim unrelated YAML files. The bare
    // basename openapi.yaml also lacks the leading dot in .openapi.yaml.
    writeFileSync(join(dir, "config.yaml"), "not: [valid YAML");
    writeFileSync(join(dir, "config.jsonc"), "{ not valid JSONC");
    writeFileSync(join(dir, "openapi.yaml"), "not: [valid YAML");
    writeFileSync(
      join(dir, "unmatched.ts"),
      `import type { paths as A } from './config.yaml';\nimport type { paths as B } from './openapi.yaml';\nimport type { paths as C } from './api.openapi.yml';\nimport type { paths as D } from './config.jsonc';`,
    );
    const unmatchedConfig = {
      ...JSON.parse(readFileSync(join(dir, "tsconfig.json"), "utf8")),
      include: ["unmatched.ts"],
    };
    writeFileSync(join(dir, "tsconfig.unmatched.json"), JSON.stringify(unmatchedConfig));
    const unmatched = checkProject(join(dir, "tsconfig.unmatched.json"));
    const imports = ["./config.yaml", "./openapi.yaml", "./api.openapi.yml", "./config.jsonc"];
    assert.deepStrictEqual(
      unmatched.diagnostics.map(({ fileName, code, text }) => [basename(fileName!), code, text]),
      imports.map((name) => [
        "unmatched.ts",
        2307,
        `Cannot find module '${name}' or its corresponding type declarations.`,
      ]),
    );

    // Users may opt in to .yml themselves; the mapper must not reject a
    // registered YAML suffix merely because it is outside our recommendation.
    writeFileSync(
      join(dir, "opt-in-yml.ts"),
      `
      import { expectTypeOf } from 'vite-plus/test';
      import type { paths as YamlPaths } from './api.openapi.yaml';
      import type { paths as YmlPaths } from './api.openapi.yml';
      expectTypeOf<YmlPaths>().toEqualTypeOf<YamlPaths>();
      expectTypeOf<YmlPaths['/pets/{id}']['get']['parameters']['path']>().toEqualTypeOf<{ id: string }>();
    `,
    );
    const optInConfig = {
      ...JSON.parse(readFileSync(join(dir, "tsconfig.json"), "utf8")),
      include: ["opt-in-yml.ts"],
    };
    optInConfig.contentMappers[0].extensions.push(".openapi.yml");
    writeFileSync(join(dir, "tsconfig.opt-in-yml.json"), JSON.stringify(optInConfig));
    const optIn = checkProject(join(dir, "tsconfig.opt-in-yml.json"));
    assert.strictEqual(optIn.diagnostics.length, 0, optIn.output);

    const configFile = join(dir, "tsconfig.json");
    const originalConfig = readFileSync(configFile, "utf8");
    const unregisteredConfig = JSON.parse(originalConfig);
    unregisteredConfig.contentMappers[0].options.referenceFiles =
      unregisteredConfig.contentMappers[0].options.referenceFiles.filter(
        (name) => name !== "references/user.openapi.yaml",
      );
    writeFileSync(configFile, JSON.stringify(unregisteredConfig));
    const missingReference = checkProject(configFile);
    assert.notStrictEqual(missingReference.diagnostics.length, 0, missingReference.output);
    const missingFile = join(dir, "references/user.openapi.yaml");
    const failures = missingReference.diagnostics
      .filter(({ code }) => code === 1012)
      .map(({ fileName, text }) => [basename(fileName!), text]);
    assert.deepStrictEqual(
      failures,
      [
        [
          "external-path-item.openapi.yaml",
          "references/path-item.openapi.yaml",
          "./user.openapi.yaml#category",
        ],
        [
          "external.openapi.yaml",
          "references/category.openapi.yaml",
          "./user.openapi.yaml#category",
        ],
        [
          "repeated-external.openapi.yaml",
          "repeated-external.openapi.yaml",
          "./references/user.openapi.yaml#category",
        ],
      ].map(([entry, owner, ref]) => [
        entry,
        `In ${join(dir, owner)}, reference "${ref}": External reference is not registered in referenceFiles: ${missingFile}`,
      ]),
    );

    writeFileSync(configFile, originalConfig);

    using session = projectSession(dir);
    assert.strictEqual(session.check().diagnostics.length, 0);
    const userFile = join(dir, "references/user.openapi.yaml");
    const original = readFileSync(userFile, "utf8");
    writeFileSync(userFile, original.replace("id: {type: integer}", "id: {type: boolean}"));
    const changedUser = session.update({ changed: [userFile] });
    assert.deepStrictEqual(
      changedUser.diagnostics.map(({ fileName, code }) => [basename(fileName!), code]),
      [["consumer.ts", 2344]],
    );
    writeFileSync(userFile, original);
    const restoredUser = session.update({ changed: [userFile] });
    assert.strictEqual(restoredUser.diagnostics.length, 0, restoredUser.output);
    const eventFile = join(dir, "references/uri-event.openapi.yaml");
    const originalEvent = readFileSync(eventFile, "utf8");
    writeFileSync(eventFile, originalEvent.replace("type: boolean", "type: string"));
    const changedEvent = session.update({ changed: [eventFile] });
    assert.deepStrictEqual(
      changedEvent.diagnostics.map(({ fileName, code }) => [basename(fileName!), code]),
      [["uri-scopes.ts", 2344]],
    );
    writeFileSync(eventFile, originalEvent);
    const restoredEvent = session.update({ changed: [eventFile] });
    assert.strictEqual(restoredEvent.diagnostics.length, 0, restoredEvent.output);
  } finally {
    rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
  }
});
