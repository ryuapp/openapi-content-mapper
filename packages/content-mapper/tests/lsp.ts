import { Buffer } from "node:buffer";
import process from "node:process";
import { spawn } from "node:child_process";
import { delimiter, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export function positionAt(text: string, offset: number) {
  const lines = text.slice(0, offset).split("\n");
  return { line: lines.length - 1, character: lines.at(-1)!.length };
}

export function spawnLanguageServer(directory: string) {
  const cli = fileURLToPath(new URL("./bin/tsc", import.meta.resolve("typescript/package.json")));
  return spawn(process.execPath, [cli, "--lsp", "--stdio"], {
    cwd: directory,
    env: {
      ...process.env,
      PATH: `${dirname(process.execPath)}${delimiter}${process.env.PATH ?? ""}`,
    },
    stdio: ["pipe", "pipe", "pipe"],
  });
}

export async function languageServer(directory: string) {
  const child = spawnLanguageServer(directory);
  let nextId = 0;
  let bytes = Buffer.alloc(0);
  let stderr = "";
  const pending = new Map<number, { resolve(value: unknown): void; reject(error: Error): void }>();
  const closed = new Promise((resolveClose) => child.once("close", resolveClose));
  const notify = (method: string, params: unknown) => send({ method, params });

  function send(message: object) {
    const body = Buffer.from(JSON.stringify({ jsonrpc: "2.0", ...message }));
    child.stdin.write(Buffer.concat([Buffer.from(`Content-Length: ${body.length}\r\n\r\n`), body]));
  }

  function fail(error: Error) {
    for (const entry of pending.values()) {
      entry.reject(error);
    }
    pending.clear();
  }

  function request<T = unknown>(method: string, params: unknown): Promise<T> {
    const id = ++nextId;
    return new Promise((resolveRequest, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Timed out: ${method}\n${stderr}`));
      }, 10000);
      pending.set(id, {
        resolve(value) {
          clearTimeout(timer);
          // oxlint-disable-next-line typescript/no-unsafe-type-assertion -- The caller supplies the result type for the requested LSP method.
          resolveRequest(value as T);
        },
        reject(error) {
          clearTimeout(timer);
          reject(error);
        },
      });
      send({ id, method, params });
    });
  }

  child.on("error", fail);
  child.stdin.on("error", fail);
  child.on("exit", (code) => fail(new Error(`Language server exited (${code}): ${stderr}`)));
  child.stderr.on("data", (data) => {
    stderr = (stderr + data.toString()).slice(-4000);
  });
  child.stdout.on("data", (data) => {
    bytes = Buffer.concat([bytes, data]);
    while (true) {
      const split = bytes.indexOf("\r\n\r\n");
      if (split < 0) {
        return;
      }
      const length = Number(
        /content-length:\s*(\d+)/i.exec(bytes.subarray(0, split).toString())![1],
      );
      const end = split + 4 + length;
      if (bytes.length < end) {
        return;
      }
      const message = JSON.parse(bytes.subarray(split + 4, end).toString());
      bytes = bytes.subarray(end);
      if (message.method && message.id !== undefined) {
        send({
          id: message.id,
          result:
            message.method === "workspace/configuration"
              ? message.params.items.map(() => ({}))
              : null,
        });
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
  });
  const uri = pathToFileURL(directory).href;
  try {
    await request("initialize", {
      processId: process.pid,
      rootUri: uri,
      workspaceFolders: [{ uri, name: "schema navigation" }],
      initializationOptions: { runExternalCode: true },
      capabilities: {
        workspace: { didChangeWatchedFiles: { dynamicRegistration: true } },
        general: { positionEncodings: ["utf-16"] },
        textDocument: { definition: { linkSupport: true }, rename: { prepareSupport: true } },
      },
    });
  } catch (error) {
    child.kill();
    await closed;
    throw error;
  }
  notify("initialized", {});
  return {
    request,
    notify,
    open(file: string, text: string, languageId = "typescript") {
      notify("textDocument/didOpen", {
        textDocument: { uri: pathToFileURL(file).href, languageId, version: 1, text },
      });
    },
    async close() {
      fail(new Error("Language server test ended"));
      child.kill();
      await closed;
    },
  };
}
