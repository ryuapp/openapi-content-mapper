import { parseArgs } from "node:util";
import { $ } from "dax";
import { tegami } from "tegami";
import { createCli } from "tegami/cli";
import { github } from "tegami/plugins/github";

const lockPath = ".tegami/publish-lock.yaml";
const release = tegami({
  lockPath,
  conventionalCommits: true,
  ignore: ["@openapi-content-mapper/workspace"],
  plugins: [
    github({
      repo: "ryuapp/openapi-content-mapper",
      versionPr: { base: "main" },
    }),
  ],
  npm: {
    client: "pnpm",
    trustedPublish: {
      provider: "github",
      workflow: "release.yaml",
    },
  },
});

const { tokens } = parseArgs({ allowPositionals: true, strict: false, tokens: true });
const [command] = tokens;
let args: string[] | undefined;
if (tokens.length === 1 && command?.kind === "positional" && command.value === "ci") {
  const { status } = await release.getPublishStatus();
  if (status === "pending") {
    const head = (await $`git rev-parse HEAD`.text()).trim();
    const releaseCommit = (
      await $`git log --first-parent -1 --format=%H -- ${lockPath}`.text()
    ).trim();
    if (head !== releaseCommit) {
      throw new Error(`Release is pending. Run the release workflow at ${releaseCommit}.`);
    }
    args = ["publish"];
  } else {
    args = ["version"];
  }
}

await createCli(release).parseAsync(args);
