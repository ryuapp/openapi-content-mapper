import { globSync, readFileSync } from "node:fs";
import { join, sep } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, test } from "vite-plus/test";
import { transform } from "../src/mapper.ts";
import { openProject } from "../src/references.ts";
import { snapshotVariants } from "../thirdparty/snapshot-options.ts";

const directory = fileURLToPath(new URL("../thirdparty/", import.meta.url));
const documents = globSync("**/*.{yaml,yml,json}", { cwd: directory })
  .map((path) => path.split(sep).join("/"))
  .toSorted();

const cases = documents.flatMap((document) =>
  (snapshotVariants[document] ?? [{}]).map(({ suffix, options }) => ({
    document,
    snapshot: `${document}${suffix ?? ""}.snap.ts`,
    options,
  })),
);

test.each(cases)(
  "generates thirdparty/snapshots/$snapshot",
  async ({ document, snapshot, options }) => {
    const file = join(directory, document);
    const source = readFileSync(file, "utf8").replaceAll("\r\n", "\n");
    const { project } = openProject({ options });
    const result = transform(source, file.endsWith(".json") ? `${file}c` : file, project);
    expect(result.diagnostics).toBeUndefined();
    await expect(result.text).toMatchFileSnapshot(join(directory, "snapshots", snapshot));
  },
);
