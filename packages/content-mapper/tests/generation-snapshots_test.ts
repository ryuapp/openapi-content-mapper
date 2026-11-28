import { expect, test } from "vite-plus/test";
import { readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import { transform } from "../src/mapper.ts";
import { openProject } from "../src/references.ts";
import { fixtureProject } from "./fixture-projects.ts";

const directory = resolve("tests/fixtures");
const fixtures = readdirSync(directory)
  .filter((file) => /\.(?:yaml|jsonc)$/.test(file))
  .toSorted();

for (const navigation of [false, true]) {
  const name = navigation ? "generated types (navigation: true): %s" : "generated type file: %s";
  test.each(fixtures)(name, async (file) => {
    const path = join(directory, file);
    const result = transform(
      readFileSync(path, "utf8"),
      path,
      fixtureProject(file),
      navigation,
      navigation,
    );
    expect(result.diagnostics).toBeUndefined();
    if (navigation) {
      expect(result.text).toMatchSnapshot();
    } else {
      await expect(result.text).toMatchFileSnapshot(join("snapshots/types", `${file}.snap.ts`));
    }
  });
}

for (const format of ["yaml", "jsonc"]) {
  const files = [
    `api.openapi.${format}`,
    `models/pet.openapi.${format}`,
    `shared/address.openapi.${format}`,
  ];
  test.each(files)("generated module types: %s", (file) => {
    const root = join(directory, "modules");
    const path = join(root, file);
    const { project, result: configuration } = openProject({
      configFileName: join(root, "tsconfig.json"),
      options: { referenceFiles: files },
    });
    expect(configuration.optionDiagnostics).toEqual([]);
    const result = transform(readFileSync(path, "utf8"), path, project, true, true);
    expect(result.diagnostics).toBeUndefined();
    expect(result.text).toMatchSnapshot();
  });
}
