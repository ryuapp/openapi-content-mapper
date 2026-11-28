import { Buffer } from "node:buffer";
import process from "node:process";
import { PassThrough } from "node:stream";
import { assert, vi } from "vite-plus/test";

const stdio: { stdin: NodeJS.ReadableStream; stdout: NodeJS.WritableStream } = process;
let session = 0;

export async function createMapper() {
  const stdin = new PassThrough();
  using input = vi.spyOn(stdio, "stdin", "get");
  input.mockReturnValue(stdin);
  await import(new URL(`../src/mapper.ts?protocol-test=${++session}`, import.meta.url).href);

  return (...chunks: Buffer[]) => {
    const stdout = new PassThrough();
    const output: Buffer[] = [];
    stdout.on("data", (chunk) => output.push(chunk));
    using stream = vi.spyOn(stdio, "stdout", "get");
    stream.mockReturnValue(stdout);
    for (const chunk of chunks) {
      stdin.write(chunk);
    }
    return output;
  };
}

export function encodeFrames(messages: readonly (object | string)[]) {
  return Buffer.from(
    messages
      .map((message) => {
        const body =
          typeof message === "string" ? message : JSON.stringify({ jsonrpc: "2.0", ...message });
        return `Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`;
      })
      .join(""),
  );
}

export function readResponses(chunks: Buffer[]) {
  const output = Buffer.concat(chunks);
  const responses = [];
  let offset = 0;
  while (offset < output.length) {
    const end = output.indexOf("\r\n\r\n", offset);
    assert.notStrictEqual(end, -1);
    const header = /^Content-Length: (\d+)$/i.exec(output.toString("ascii", offset, end));
    assert.ok(header);
    offset = end + 4 + Number(header[1]);
    assert.ok(offset <= output.length);
    responses.push(JSON.parse(output.toString("utf8", end + 4, offset)));
  }
  return responses;
}

export async function requestMapper(requests: readonly (object | string)[]) {
  const send = await createMapper();
  return readResponses(send(encodeFrames(requests)));
}
