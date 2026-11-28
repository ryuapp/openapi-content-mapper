import { resolve } from "node:path";
import { openProject } from "../src/references.ts";

export function fixtureProject(file: string) {
  if (file === "recursive-containers.yaml") {
    return openProject({
      configFileName: resolve("tests/fixtures/tsconfig.json"),
      options: { referenceFiles: ["references/recursive-value.yaml"] },
    }).project;
  }
  if (file === "discriminator-external-inheritance.yaml") {
    return openProject({
      configFileName: resolve("tests/fixtures/tsconfig.json"),
      options: { referenceFiles: ["references/inherited-base.yaml"] },
    }).project;
  }
  if (file === "uri-self.yaml") {
    return openProject({
      configFileName: resolve("tests/fixtures/tsconfig.json"),
      options: { referenceFiles: ["references/uri-shared.yaml", "references/uri-event.yaml"] },
    }).project;
  }
  if (file === "openapi-32-external.yaml") {
    return openProject({
      configFileName: resolve("tests/fixtures/tsconfig.json"),
      options: { referenceFiles: ["references/openapi-32.yaml"] },
    }).project;
  }
  if (
    file !== "external.yaml" &&
    file !== "cyclic-external.yaml" &&
    file !== "repeated-external.yaml" &&
    file !== "pointer-external.yaml" &&
    file !== "external-path-item.yaml"
  ) {
    return undefined;
  }
  const opened = openProject({
    configFileName: resolve("tests/fixtures/tsconfig.json"),
    options: {
      referenceFiles:
        file === "external-path-item.yaml"
          ? ["references/path-item.yaml", "references/parameters.yaml", "references/user.yaml"]
          : file === "pointer-external.yaml"
            ? ["references/pointer.yaml"]
            : file === "cyclic-external.yaml"
              ? ["references/cycle-a.yaml", "references/cycle-b.yaml"]
              : [
                  "references/category.yaml",
                  "references/user.yaml",
                  "references/animal.yaml",
                  "references/dog.yaml",
                ],
    },
  });
  if (opened.result.optionDiagnostics.length > 0) {
    throw new Error(JSON.stringify(opened.result.optionDiagnostics));
  }
  return opened.project;
}
