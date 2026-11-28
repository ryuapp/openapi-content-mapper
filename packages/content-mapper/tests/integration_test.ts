import { Buffer } from "node:buffer";
import process from "node:process";
import { assert, expect, test } from "vite-plus/test";
import { spawn } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import manifest from "../package.json" with { type: "json" };
import { checkSources } from "./compiler.ts";

test("mapper protocol transforms an OpenAPI document and rejects unsupported methods", async () => {
  const [command, ...args] = manifest.typescript.contentMapper.exec;
  const child = spawn(command, args, {
    cwd: new URL("../", import.meta.url),
    stdio: ["pipe", "pipe", "inherit"],
  });
  let buffer = Buffer.alloc(0);
  const responses = [];
  const waiters = [];
  child.stdout.on("data", (chunk) => {
    buffer = Buffer.concat([buffer, chunk]);
    while (true) {
      const end = buffer.indexOf("\r\n\r\n");
      if (end < 0) {
        return;
      }
      const length = Number(/content-length:\s*(\d+)/i.exec(buffer.subarray(0, end).toString())[1]);
      if (buffer.length < end + 4 + length) {
        return;
      }
      responses.push(JSON.parse(buffer.subarray(end + 4, end + 4 + length).toString()));
      buffer = buffer.subarray(end + 4 + length);
      waiters.shift()?.();
    }
  });

  async function request(id, method, params) {
    const body = Buffer.from(JSON.stringify({ jsonrpc: "2.0", id, method, params }));
    child.stdin.write(`Content-Length: ${body.length}\r\n\r\n`);
    child.stdin.write(body);
    if (responses.length === 0) {
      await new Promise((resolve) => waiters.push(resolve));
    }
    const response = responses.shift();
    assert.strictEqual(response.id, id);
    return response.result;
  }

  try {
    assert.strictEqual(
      (await request(1, "initialize", { positionEncodings: ["utf-16"] })).positionEncoding,
      "utf-16",
    );
    await request(2, "openProject", { projectHandle: "test" });
    const doc = {
      openapi: "3.1.0",
      components: {
        schemas: {
          Pet: {
            type: "object",
            required: ["id"],
            properties: { id: { type: "integer" }, name: { type: "string" } },
          },
        },
      },
      paths: {
        "/pets": {
          get: {
            responses: {
              200: {
                content: {
                  "application/json": {
                    schema: { type: "array", items: { $ref: "#/components/schemas/Pet" } },
                  },
                },
              },
            },
          },
        },
      },
    };
    const result = await request(3, "transform", {
      content: JSON.stringify(doc),
      projectHandle: "test",
      fileName: "/pet.openapi",
    });
    expect(result.text).toMatchSnapshot("result");
    const yaml = `openapi: 3.1.0
components:
  schemas:
    Pet:
      type: object
      description: >
        A pet from the shelter.
          More-indented text is preserved.
        Another paragraph.
      required: [id]
      properties:
        id:
          type: integer
        name:
          type: string
paths:
  /pets:
    get:
      responses:
        '200':
          content:
            application/json:
              schema:
                type: array
                items:
                  $ref: '#/components/schemas/Pet'
`;
    const fromYaml = await request(31, "transform", {
      content: yaml,
      projectHandle: "test",
      fileName: "/pet.openapi.yaml",
    });
    assert.strictEqual(fromYaml.text.replaceAll(/^[ \t]*\/\*\*[\s\S]*?\*\/\n/gm, ""), result.text);
    const rejectedYaml = await request(32, "transform", {
      content: "openapi: 3.1.0\npaths: *missing",
      projectHandle: "test",
      fileName: "/pet.openapi.yaml",
    });
    assert.strictEqual(rejectedYaml.diagnostics[0].code, 1001);
    const withParams = await request(33, "transform", {
      projectHandle: "test",
      fileName: "/pet.openapi.yaml",
      content: `openapi: 3.1.0
paths:
  /pets/{id}:
    post:
      parameters:
        - name: id
          in: path
          required: true
          schema:
            type: string
        - name: verbose
          in: query
          schema:
            type: boolean
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: string
      responses:
        '201':
          content:
            application/json:
              schema:
                type: string
`,
    });
    const indentless = await request(331, "transform", {
      projectHandle: "test",
      fileName: "/indentless.openapi.yaml",
      content: `openapi: 3.1.0
paths:
  /pets/{id}:
    get:
      parameters:
      - name: id
        in: path
        required: true
        schema: {type: string}
      responses:
        '200':
          content:
            application/json:
              schema:
                type: object
                required:
                - id
                properties:
                  id: {type: string}
`,
    });
    expect(indentless.text).toMatchSnapshot("indentless");
    const flowResponses = await request(332, "transform", {
      projectHandle: "test",
      fileName: "/flow.openapi.yaml",
      content: `openapi: 3.1.0
paths:
  /pets:
    get:
      responses: {200: {"content":{"application/json":{"schema":{"type":"string"}}}}, 404: {description: Missing}}
`,
    });
    expect(flowResponses.text).toMatchSnapshot("flowResponses");
    await expect(withParams.text).toMatchFileSnapshot(
      "snapshots/types/protocol/parameters.snap.ts",
    );
    const refs = await request(34, "transform", {
      projectHandle: "test",
      fileName: "/refs.openapi",
      content: JSON.stringify({
        openapi: "3.1.0",
        components: {
          schemas: { "Pet/Name": { type: "string" } },
          parameters: {
            PetId: { name: "id", in: "path", required: true, schema: { type: "integer" } },
          },
          responses: {
            Pet: {
              content: {
                "application/json": { schema: { $ref: "#/components/schemas/Pet~1Name" } },
              },
            },
          },
          headers: { Rate: { schema: { type: "integer" } } },
          requestBodies: {
            NewPet: { content: { "application/json": { schema: { type: "string" } } } },
          },
          pathItems: { Pets: { get: { responses: { 204: { description: "Empty" } } } } },
        },
        paths: {
          "/pets/{id}": {
            summary: "A pet",
            parameters: [{ $ref: "#/components/parameters/PetId" }],
            get: {
              operationId: "getPet",
              parameters: [{ name: "id", in: "path", required: true, schema: { type: "string" } }],
              responses: { 200: { $ref: "#/components/responses/Pet" } },
            },
            delete: {
              responses: {
                204: {
                  description: "No content",
                  headers: { "X-RateLimit": { required: true, schema: { type: "integer" } } },
                },
              },
            },
          },
          "/other/{id}": { $ref: "#/paths/~1pets~1{id}" },
        },
      }),
    });
    await expect(refs.text).toMatchFileSnapshot("snapshots/types/protocol/components.snap.ts");
    const nestedRef = await request(36, "transform", {
      projectHandle: "test",
      fileName: "/nested.openapi",
      content: JSON.stringify({
        openapi: "3.1.0",
        components: {
          schemas: {
            Pet: { type: "object", properties: { name: { type: "string" } } },
            Name: { $ref: "#/components/schemas/Pet/properties/name" },
          },
        },
        paths: {},
      }),
    });
    expect(nestedRef.text).toMatchSnapshot("nestedRef");
    const webhookDoc = await request(361, "transform", {
      projectHandle: "test",
      fileName: "/hooks.openapi",
      content: JSON.stringify({
        openapi: "3.1.0",
        $defs: { Node: { type: "object", properties: { next: { $ref: "#/$defs/Node" } } } },
        components: {
          schemas: {
            Box: {
              type: "object",
              $defs: { Label: { type: "string" } },
              properties: { label: { $ref: "#/components/schemas/Box/$defs/Label" } },
            },
          },
        },
        paths: {},
        webhooks: {
          "pet.created": {
            post: {
              operationId: "petCreated",
              requestBody: {
                required: true,
                content: { "application/json": { schema: { $ref: "#/$defs/Node" } } },
              },
              responses: { 204: { description: "received" } },
            },
          },
        },
      }),
    });
    assert.deepEqual(
      Array.from(
        webhookDoc.text.matchAll(/^export (?:interface|type) ([\w$]+)/gm),
        ([, name]) => name,
      ),
      ["components", "paths", "webhooks"],
    );
    await expect(webhookDoc.text).toMatchFileSnapshot("snapshots/types/protocol/webhooks.snap.ts");
    const encoded = await request(37, "transform", {
      projectHandle: "test",
      fileName: "/encoded.openapi",
      content: JSON.stringify({
        openapi: "3.1.0",
        components: {
          schemas: {
            "A B": { type: "string" },
            "%2F": { type: "integer" },
            "a/b": { type: "boolean" },
            Parent: { type: "object", properties: { child: { type: "number" } } },
            Space: { $ref: "#/components/schemas/A%20B" },
            Percent: { $ref: "#/components/schemas/%252F" },
            Slash: { $ref: "#/components/schemas/a%7E1b" },
            EncodedSeparator: { $ref: "#/components/schemas/Parent%2Fproperties%2Fchild" },
          },
        },
        paths: {},
      }),
    });
    expect(encoded.text).toMatchSnapshot("encoded");
    const invalidPointer = await request(38, "transform", {
      projectHandle: "test",
      fileName: "/invalid.openapi",
      content: JSON.stringify({
        openapi: "3.1.0",
        components: { schemas: { A: { $ref: "#/components/schemas/%2" } } },
        paths: {},
      }),
    });
    assert.strictEqual(invalidPointer.diagnostics[0].code, 1002);
    const upload = await request(39, "transform", {
      projectHandle: "test",
      fileName: "/upload.openapi",
      content: JSON.stringify({
        openapi: "3.1.0",
        paths: {
          "/upload": {
            post: {
              requestBody: {
                required: true,
                content: {
                  "multipart/form-data": {
                    schema: {
                      type: "object",
                      required: ["name"],
                      properties: { name: { type: "string" } },
                    },
                  },
                },
              },
              responses: { 204: { description: "done" } },
            },
          },
        },
      }),
    });
    assert.strictEqual(upload.diagnostics, undefined);
    await expect(upload.text).toMatchFileSnapshot("snapshots/types/protocol/upload.snap.ts");
    const externalDir = mkdtempSync(join(process.cwd(), "tests", ".references-"));
    try {
      const model = join(externalDir, "models.yaml");
      const shared = join(externalDir, "shared.yaml");
      const configFileName = join(externalDir, "tsconfig.json");
      const options = { referenceFiles: ["models.yaml", "shared.yaml"] };
      const missing = await request(390, "openProject", {
        configFileName,
        options,
        projectHandle: "missing",
      });
      assert.deepStrictEqual(missing.watchedFiles, [model, shared]);
      assert.deepStrictEqual(
        missing.optionDiagnostics.map((diagnostic) => diagnostic.code),
        [1011, 1011],
      );
      writeFileSync(
        model,
        'Pet:\n  type: object\n  properties:\n    name: {$ref: "./shared.yaml#/Name"}\n    default: {$ref: "./shared.yaml#/Name"}\n    $id: {type: string}\nOther%2F: {type: string}\nError:\n  description: Failed\n  content:\n    application/json:\n      schema: {type: string}\n',
      );
      writeFileSync(shared, "Name: {type: string}\n");
      const opened = await request(40, "openProject", {
        configFileName,
        options,
        projectHandle: "external",
      });
      assert.deepStrictEqual(opened.watchedFiles, missing.watchedFiles);
      assert.deepStrictEqual(opened.optionDiagnostics, []);
      assert.notStrictEqual(opened.configIdentity, missing.configIdentity);
      assert.match(opened.configIdentity, /^[a-f0-9]{64}$/);
      const unchanged = await request(401, "openProject", {
        configFileName,
        options,
        projectHandle: "external",
      });
      assert.strictEqual(unchanged.configIdentity, opened.configIdentity);
      const externalDoc =
        'openapi: 3.1.0\npaths:\n  /pets:\n    get:\n      responses:\n        "200":\n          content:\n            application/json:\n              schema: {$ref: "./models.yaml#/Pet"}\n        default: {$ref: "./models.yaml#/Error"}\n';
      const params = {
        projectHandle: "external",
        fileName: join(externalDir, "api.openapi.yaml"),
        content: externalDoc,
      };
      const missingSnapshot = await request(402, "transform", {
        ...params,
        projectHandle: "missing",
      });
      assert.strictEqual(missingSnapshot.diagnostics[0].code, 1010);
      const invalidRoot = 'openapi: 3.1.0\ninfo:\n  title: "🐈"\npaths: *missing\n';
      const invalidBundledRoot = await request(400, "transform", {
        ...params,
        content: invalidRoot,
      });
      assert.strictEqual(invalidBundledRoot.diagnostics[0].start, invalidRoot.indexOf("paths:"));
      assert.strictEqual(
        invalidBundledRoot.diagnostics[0].messageText,
        `Invalid or unsupported JSON/JSONC/YAML in ${params.fileName} at line 4, column 1 (InvalidYaml).`,
      );
      const first = await request(41, "transform", params);
      expect(first.text).toMatchSnapshot("first");
      const moduleParams = (fileName) => ({
        ...params,
        fileName,
        content: readFileSync(fileName, "utf8"),
      });
      const modelOutput = await request(411, "transform", moduleParams(model));
      assert.strictEqual(modelOutput.diagnostics, undefined);
      expect(modelOutput.text).toMatchSnapshot("modelOutput");
      const sharedOutput = await request(412, "transform", moduleParams(shared));
      assert.strictEqual(sharedOutput.diagnostics, undefined);
      expect(sharedOutput.text).toMatchSnapshot("sharedOutput");
      writeFileSync(shared, "Name: {type: integer}\n");
      const reopened = await request(42, "openProject", {
        configFileName,
        options,
        projectHandle: "external",
      });
      assert.notStrictEqual(reopened.configIdentity, opened.configIdentity);
      const second = await request(43, "transform", params);
      assert.strictEqual(second.text, first.text);
      const changedShared = await request(430, "transform", moduleParams(shared));
      expect(changedShared.text).toMatchSnapshot("changedShared");
      const isolated = await request(431, "transform", {
        content: JSON.stringify(doc),
        projectHandle: "test",
        fileName: "/pet.openapi",
      });
      assert.strictEqual(isolated.text, result.text);
      const unregistered = await request(44, "transform", {
        ...params,
        content: externalDoc.replace("models.yaml", "missing.yaml"),
      });
      assert.strictEqual(
        unregistered.diagnostics[0].messageText,
        `In ${params.fileName}, reference "./missing.yaml#/Pet": External reference is not registered in referenceFiles: ${join(externalDir, "missing.yaml")}`,
      );
      writeFileSync(shared, 'Name: {$ref: "./models.yaml#/Other%252F", enum: [bird]}\n');
      await request(440, "openProject", { configFileName, options, projectHandle: "external" });
      const restricted = await request(4401, "transform", moduleParams(shared));
      assert.strictEqual(restricted.diagnostics, undefined);
      expect(restricted.text).toMatchSnapshot("restricted");
      writeFileSync(shared, 'Name: {$ref: "./models.yaml#/Pet"}\n');
      await request(441, "openProject", { configFileName, options, projectHandle: "external" });
      const cyclic = await request(442, "transform", params);
      expect(cyclic.text).toMatchSnapshot("cyclic");
      assert.strictEqual(cyclic.diagnostics, undefined);
      const cyclicModel = await request(443, "transform", moduleParams(model));
      const cyclicShared = await request(444, "transform", moduleParams(shared));
      assert.strictEqual(cyclicModel.diagnostics, undefined);
      assert.strictEqual(cyclicShared.diagnostics, undefined);
      expect(cyclicModel.text).toMatchSnapshot("cyclicModel");
      expect(cyclicShared.text).toMatchSnapshot("cyclicShared");
      const checked = checkSources({
        "schema.ts": cyclic.text.replaceAll('from "./models.yaml"', 'from "./models.js"'),
        "models.ts": cyclicModel.text.replaceAll('from "./shared.yaml"', 'from "./shared.js"'),
        "shared.ts": cyclicShared.text.replaceAll('from "./models.yaml"', 'from "./models.js"'),
        "consumer.ts": `
          import type { paths } from './schema.js';
          type Pet = paths['/pets']['get']['responses'][200]['content']['application/json'];
          declare const pet: Pet;
          const nested: Pet | undefined = pet.name;
          void nested;
        `,
      });
      assert.strictEqual(checked.diagnostics.length, 0, checked.output);
      await request(45, "closeProject", { projectHandle: "external" });
    } finally {
      rmSync(externalDir, { recursive: true, force: true });
    }
    const composed = await request(35, "transform", {
      projectHandle: "test",
      fileName: "/schemas.openapi.yaml",
      content: `openapi: 3.1.0
components:
  schemas:
    Choice:
      enum: [1.5, 2.5, null]
    BlockEnum:
      enum:
      - |2-
        cat
      - >-2
        small
        dog
    OptionalText:
      type: [string, 'null']
    Dictionary:
      type: object
      additionalProperties: {type: integer}
    PatternDictionary:
      patternProperties:
        '^s_': {type: string}
        '^n_': {type: integer}
    PatternAndAdditional:
      type: object
      properties:
        id: {type: string}
      patternProperties:
        '^n_': {type: integer}
      additionalProperties: {type: boolean}
    MixedDictionary:
      type: object
      properties:
        label: {type: string}
      additionalProperties: true
    Closed:
      type: object
      properties:
        label: {type: string}
      additionalProperties: false
    SchemaBase: &base_schema {type: [string, 'null']}
    MergedSchema: {<<: *base_schema, type: string}
    Always: true
    Never: false
    Exact: {const: cat}
    ExactObject:
      const: {kind: cat, values: [1, true, null], nested: {name: Demo}}
    ComplexEnum:
      enum: [{kind: cat}, {kind: dog}, [1, 2], {}]
    Text: {type: string}
    NamedChoice:
      $ref: '#/components/schemas/Text'
      enum: [cat, dog]
    Base: &text_schema {type: string}
    Alias: *text_schema
    Anything: {}
    UnspecifiedArray: {type: array}
    Pair:
      type: array
      prefixItems: [{type: string}, {type: integer}]
    LegacyTuple:
      type: array
      items: [{type: boolean}, {type: string}]
    AnyOfWithCore:
      type: string
      anyOf: [{type: integer}, {type: boolean}]
    OneOfWithCore:
      type: string
      oneOf: [{type: integer}, {type: boolean}]
    AnyOfWithAllOf:
      allOf: [{type: string}, {enum: [cat, dog]}]
      anyOf: [{type: integer}]
    ReadOnlyPet:
      type: object
      properties:
        id: {type: integer, readOnly: true}
    Named:
      type: object
      required: [name]
      properties:
        name: {type: string}
      allOf:
        - type: object
          properties:
            id: {type: integer}
paths: {}
`,
    });
    await expect(composed.text).toMatchFileSnapshot("snapshots/types/protocol/composition.snap.ts");
    const invalid = await request(4, "transform", {
      content: "{",
      projectHandle: "test",
      fileName: "/invalid.openapi",
    });
    assert.strictEqual(invalid.diagnostics[0].code, 1001);
    const invalidJsonSource = '{"title":"🐈","bad": }';
    const invalidJson = await request(401, "transform", {
      content: invalidJsonSource,
      projectHandle: "test",
      fileName: "/invalid.openapi",
    });
    assert.strictEqual(invalidJson.diagnostics[0].start, invalidJsonSource.indexOf("}"));
    assert.strictEqual(
      invalidJson.diagnostics[0].messageText,
      "Invalid or unsupported JSON/JSONC/YAML (SyntaxError).",
    );
    const invalidYamlSource = 'openapi: 3.1.0\ninfo:\n  title: "🐈"\npaths: *missing\n';
    const invalidYaml = await request(402, "transform", {
      content: invalidYamlSource,
      projectHandle: "test",
      fileName: "/invalid.openapi.yaml",
    });
    assert.strictEqual(invalidYaml.diagnostics[0].start, invalidYamlSource.indexOf("paths:"));
    assert.strictEqual(
      invalidYaml.diagnostics[0].messageText,
      "Invalid or unsupported JSON/JSONC/YAML (InvalidYaml).",
    );
    const noResponses = await request(5, "transform", {
      content: JSON.stringify({ openapi: "3.1.0", paths: { "/pets": { post: {} } } }),
      projectHandle: "test",
      fileName: "/api.openapi",
    });
    expect(noResponses.text).toMatchSnapshot("noResponses");
    const unsupported = await request(51, "transform", {
      content: JSON.stringify({
        openapi: "3.1.0",
        components: { schemas: { Invalid: { type: "alien" } } },
        paths: {},
      }),
      projectHandle: "test",
      fileName: "/invalid.openapi",
    });
    assert.strictEqual(unsupported.diagnostics[0].code, 1002);
    await request(6, "closeProject", { projectHandle: "test" });
  } finally {
    child.stdin.end();
  }
});

test("mapper accepts inputs larger than 4 MiB and reuses its input buffer", async () => {
  const { transform } = await import("../src/mapper.ts");

  for (const size of [5 * 1024 * 1024, 6 * 1024 * 1024, 1]) {
    const content = JSON.stringify({
      openapi: "3.1.0",
      info: { title: "x".repeat(size), version: "1" },
      paths: {},
    });
    const result = transform(content, "large.json");
    assert.strictEqual(result.diagnostics, undefined);
    expect(result.text).toMatchSnapshot("result");
  }
});
