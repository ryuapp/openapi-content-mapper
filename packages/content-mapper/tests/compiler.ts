import { dirname, join, resolve } from "node:path";
import { createFileSystemLayer } from "typescript/fs";
import { API, formatDiagnostics } from "typescript/sync";
import type { FileNotifications, Program, Snapshot } from "typescript/sync";

function result(program: Program) {
  const diagnostics = [
    ...program.getConfigFileParsingDiagnostics(),
    ...program.getProgramDiagnostics(),
    ...program.getGlobalDiagnostics(),
    ...program.getSyntacticDiagnostics(),
    ...program.getSemanticDiagnostics(),
  ];
  return { diagnostics, output: formatDiagnostics(diagnostics, program) };
}

export function checkSources(sources: Record<string, string>) {
  const directory = resolve("tests/.generated/type-sources");
  const configFile = join(directory, "tsconfig.json");
  const files = Object.keys(sources);
  const config = JSON.stringify({
    compilerOptions: {
      strict: true,
      noEmit: true,
      module: "nodenext",
      target: "es2022",
      lib: ["es2022", "dom", "dom.iterable"],
      types: [],
      skipLibCheck: true,
    },
    files,
  });
  using api = new API();
  using snapshot = api.createSnapshot({
    openProjects: [configFile],
    fileSystem: createFileSystemLayer([
      [configFile, config],
      ...files.map((file) => [join(directory, file), sources[file]] as const),
    ]),
  });
  return result(snapshot.getConfiguredProject(configFile)!.program);
}

export function checkProject(project: string) {
  using session = projectSession(project);
  return session.check();
}

export function projectSession(project: string) {
  const configFile = resolve(project.endsWith(".json") ? project : join(project, "tsconfig.json"));
  const api = new API({ cwd: dirname(configFile), runExternalCode: true });
  let snapshot: Snapshot;
  try {
    snapshot = api.createSnapshot({ openProjects: [configFile] });
  } catch (error) {
    api.close();
    throw error;
  }

  function check() {
    const configured = snapshot.getConfiguredProject(configFile);
    if (!configured) {
      throw new Error(`TypeScript did not load ${configFile}`);
    }
    return result(configured.program);
  }

  return {
    check,
    update(fileNotifications: FileNotifications) {
      const next = snapshot.update({ fileNotifications, ensurePrograms: true });
      snapshot.dispose();
      snapshot = next;
      return check();
    },
    [Symbol.dispose]() {
      snapshot.dispose();
      api.close();
    },
  };
}
