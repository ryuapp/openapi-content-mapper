import { Buffer } from "node:buffer";
import process from "node:process";
import { assert, expect, test } from "vite-plus/test";
import {
  copyFileSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { spawnLanguageServer } from "./lsp.ts";

function position(text, offset) {
  const lines = text.slice(0, offset).split("\n");
  return { line: lines.length - 1, character: lines.at(-1).length };
}

test(
  "TypeScript language server navigates to YAML and JSONC and refreshes external references",
  {
    timeout: 30000,
  },
  async () => {
    const dir = mkdtempSync(resolve("tests/.language-server-"));
    let child;
    let closed;
    const pending = new Map();
    const watchPatterns = new Set();
    let completeWatchRegistration;
    const referenceWatched = new Promise<void>((resolveWatch) => {
      completeWatchRegistration = resolveWatch;
    });
    let nextId = 0;
    let stderr = "";

    function send(message) {
      const body = Buffer.from(JSON.stringify({ jsonrpc: "2.0", ...message }));
      child.stdin.write(
        Buffer.concat([Buffer.from(`Content-Length: ${body.length}\r\n\r\n`), body]),
      );
    }

    function request(method, params) {
      const id = ++nextId;
      return new Promise((resolveRequest, reject) => {
        const timer = setTimeout(() => {
          pending.delete(id);
          reject(new Error(`Timed out: ${method}\n${stderr}`));
        }, 10000);
        pending.set(id, {
          resolve: (result) => {
            clearTimeout(timer);
            resolveRequest(result);
          },
          reject: (error) => {
            clearTimeout(timer);
            reject(error);
          },
        });
        send({ id, method, params });
      });
    }

    try {
      mkdirSync(join(dir, "node_modules"));
      const packageDir = join(dir, "node_modules/openapi-content-mapper");
      symlinkSync(resolve("."), packageDir, "junction");
      const yamlFile = join(dir, "api.openapi.yaml");
      const yaml = readFileSync(resolve("tests/fixtures/pets.yaml"), "utf8");
      copyFileSync(resolve("tests/fixtures/pets.yaml"), yamlFile);
      const jsoncFile = join(dir, "api.openapi.jsonc");
      const jsonc = readFileSync(resolve("tests/fixtures/pets.openapi.jsonc"), "utf8");
      writeFileSync(jsoncFile, jsonc);
      const externalFile = join(dir, "external.openapi.yaml");
      const external = `openapi: 3.1.0
info: {title: Bundled navigation, version: '1'}
paths:
  /external:
    get:
      responses:
        '200':
          description: Record
          content:
            application/json:
              schema:
                allOf:
                  - {$ref: './shared.openapi.yaml#/Base'}
                  - type: object
                    required: [localName, '猫🐱']
                    properties:
                      localName: {type: string}
                      '猫🐱': {type: boolean}
`;
      writeFileSync(externalFile, external);
      const sharedFile = join(dir, "shared.openapi.yaml");
      const shared = "Base: {type: object, required: [id], properties: {id: {type: integer}}}\n";
      writeFileSync(sharedFile, shared);
      writeFileSync(
        join(dir, "tsconfig.json"),
        JSON.stringify({
          compilerOptions: {
            strict: true,
            noEmit: true,
            module: "nodenext",
            moduleResolution: "nodenext",
            target: "es2022",
            skipLibCheck: true,
          },
          contentMappers: [
            {
              package: "openapi-content-mapper",
              extensions: [".openapi.yaml", ".openapi.jsonc"],
              options: { referenceFiles: ["shared.openapi.yaml"] },
            },
          ],
          include: ["consumer.ts"],
        }),
      );
      const file = join(dir, "consumer.ts");
      const content = `import type { paths } from './api.openapi.yaml';
import type { paths as ExternalPaths } from './external.openapi.yaml';
import type { components as JsoncComponents } from './api.openapi.jsonc';
declare const pet: paths['/pets/{id}']['get']['responses'][200]['content']['application/json'];
declare const record: ExternalPaths['/external']['get']['responses'][200]['content']['application/json'];
declare const jsoncPet: JsoncComponents['schemas']['Pet'];
const jsoncName = jsoncPet.name;
const name: string = pet.name;
const localName: string = record.localName;
const id: number = record.id;
const marked: boolean = record['猫🐱'];
`;
      writeFileSync(file, content);
      child = spawnLanguageServer(dir);
      closed = new Promise((resolveClose) => child.once("close", resolveClose));
      child.stderr.on("data", (data) => {
        stderr = (stderr + data.toString()).slice(-4000);
      });
      const fail = (error) => {
        for (const entry of pending.values()) {
          entry.reject(error);
        }
        pending.clear();
      };
      child.on("error", fail);
      child.stdin.on("error", fail);
      child.on("exit", (code) => {
        fail(new Error(`Language server exited (${code}): ${stderr}`));
      });
      let bytes = Buffer.alloc(0);
      child.stdout.on("data", (data) => {
        bytes = Buffer.concat([bytes, data]);
        try {
          while (true) {
            const split = bytes.indexOf("\r\n\r\n");
            if (split < 0) {
              return;
            }
            const match = /content-length:\s*(\d+)/i.exec(bytes.subarray(0, split).toString());
            assert.ok(match, "the language server must use LSP framing");
            const end = split + 4 + Number(match[1]);
            if (bytes.length < end) {
              return;
            }
            const message = JSON.parse(bytes.subarray(split + 4, end).toString());
            bytes = bytes.subarray(end);
            if (message.method && message.id !== undefined) {
              if (message.method === "client/registerCapability") {
                for (const registration of message.params.registrations) {
                  if (registration.method === "workspace/didChangeWatchedFiles") {
                    for (const watcher of registration.registerOptions.watchers) {
                      watchPatterns.add(watcher.globPattern);
                      if (watcher.globPattern === sharedFile.replaceAll("\\", "/")) {
                        completeWatchRegistration();
                      }
                    }
                  }
                }
              }
              const result =
                message.method === "workspace/configuration"
                  ? message.params.items.map(() => ({}))
                  : null;
              send({ id: message.id, result });
            } else if (message.id !== undefined) {
              const entry = pending.get(message.id);
              pending.delete(message.id);
              if (message.error) {
                entry?.reject(new Error(JSON.stringify(message.error)));
              } else {
                entry?.resolve(message.result);
              }
            }
          }
        } catch (error) {
          fail(error);
        }
      });
      const rootUri = pathToFileURL(dir).href;
      await request("initialize", {
        processId: process.pid,
        rootUri,
        workspaceFolders: [{ uri: rootUri, name: "content-mapper" }],
        initializationOptions: { runExternalCode: true },
        capabilities: {
          general: { positionEncodings: ["utf-16"] },
          workspace: { didChangeWatchedFiles: { dynamicRegistration: true } },
          textDocument: {
            definition: { linkSupport: true },
            hover: { contentFormat: ["markdown", "plaintext"] },
          },
        },
      });
      send({ method: "initialized", params: {} });
      const uri = pathToFileURL(file).href;
      send({
        method: "textDocument/didOpen",
        params: { textDocument: { uri, languageId: "typescript", version: 1, text: content } },
      });

      async function definition(needle, expectedFile, expectedSource, expectedName) {
        const memberStart = needle.includes(".")
          ? needle.indexOf(".") + 1
          : needle.indexOf("'") + 1;
        const result = await request("textDocument/definition", {
          textDocument: { uri },
          position: position(content, content.indexOf(needle) + memberStart),
        });
        const entries = Array.isArray(result) ? result : result ? [result] : [];
        assert.ok(entries.length, `Missing definition for ${needle}: ${JSON.stringify(result)}`);
        const target = entries.find(
          (entry) =>
            resolve(fileURLToPath(entry.targetUri ?? entry.uri)).toLowerCase() ===
            resolve(expectedFile).toLowerCase(),
        );
        assert.ok(target, `Expected YAML definition for ${needle}: ${JSON.stringify(result)}`);
        const range = target.targetSelectionRange ?? target.range;
        const lines = expectedSource.split("\n");
        assert.strictEqual(range.start.line, range.end.line, JSON.stringify(range));
        assert.strictEqual(
          lines[range.start.line].slice(range.start.character, range.end.character),
          expectedName,
        );
      }

      const hover = await request("textDocument/hover", {
        textDocument: { uri },
        position: position(content, content.indexOf("pet.name") + 4),
      });
      expect(hover.contents).toMatchSnapshot();
      await definition("pet.name", yamlFile, yaml, "name");
      await definition("jsoncPet.name", jsoncFile, jsonc, "name");
      await definition("record.localName", externalFile, external, "localName");
      await definition("record['猫🐱']", externalFile, external, "猫🐱");

      async function expectIdType(type) {
        let last;
        // Watcher delivery can be delayed while the other runtime test files run in parallel.
        const deadline = Date.now() + 10000;
        do {
          // oxlint-disable-next-line no-await-in-loop -- Each step depends on the preceding process or watch result.
          last = await request("textDocument/hover", {
            textDocument: { uri },
            position: position(content, content.indexOf("record.id") + 7),
          });
          if (new RegExp(`"?id"?: ${type}`).test(last?.contents?.value ?? "")) {
            return;
          }
          // oxlint-disable-next-line no-await-in-loop -- Each step depends on the preceding process or watch result.
          await new Promise((resolveDelay) => setTimeout(resolveDelay, 250));
        } while (Date.now() < deadline);
        assert.fail(`Expected updated id type ${type}: ${JSON.stringify(last)}`);
      }

      await expectIdType("number");
      let watchTimeout;
      try {
        await Promise.race([
          referenceWatched,
          new Promise((_, reject) => {
            watchTimeout = setTimeout(() => {
              reject(
                new Error(
                  `Missing external reference watch: ${JSON.stringify([...watchPatterns])}`,
                ),
              );
            }, 5000);
          }),
        ]);
      } finally {
        clearTimeout(watchTimeout);
      }
      assert.ok(
        watchPatterns.has(sharedFile.replaceAll("\\", "/")),
        `The server must register the external reference for watching: ${JSON.stringify([...watchPatterns])}`,
      );
      const notifySharedChange = () =>
        send({
          method: "workspace/didChangeWatchedFiles",
          params: { changes: [{ uri: pathToFileURL(sharedFile).href, type: 2 }] },
        });
      writeFileSync(sharedFile, shared.replace("type: integer", "type: boolean"));
      notifySharedChange();
      await expectIdType("boolean");
      writeFileSync(sharedFile, shared);
      notifySharedChange();
      await expectIdType("number");
    } finally {
      for (const entry of pending.values()) {
        entry.reject(new Error("Language server test ended"));
      }
      if (child && child.exitCode === null && child.signalCode === null) {
        child.kill();
      }
      await closed;
      rmSync(dir, { recursive: true, force: true, maxRetries: 5 });
    }
  },
);
