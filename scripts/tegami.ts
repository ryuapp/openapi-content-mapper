import { join } from "node:path";
import { parseArgs } from "node:util";
import { $ } from "dax";
import { tegami, type PublishPlan } from "tegami";
import { createCli } from "tegami/cli";
import { github } from "tegami/plugins/github";
import { NpmPublishTask } from "tegami/providers/npm";

const lockPath = ".tegami/publish-lock.yaml";
let publishPlan: PublishPlan | undefined;
const published = new Set<string>();
const release = tegami({
  lockPath,
  conventionalCommits: true,
  ignore: ["@openapi-content-mapper/workspace"],
  plugins: [
    {
      name: "npm-stage",
      afterPreflight({ plan }) {
        publishPlan = plan;
      },
      willPublish({ pkg }) {
        if (!published.has(pkg.id)) {
          throw new Error(`Run pnpm tegami ci to stage ${pkg.name} before creating a release.`);
        }
        return false;
      },
    },
    {
      name: "format-changelogs",
      async applyCliDraft(draft) {
        const files = this.graph
          .getPackages()
          .filter((pkg) => draft.getPackageDraft(pkg.id)?.changelogs?.length)
          .map((pkg) => join(pkg.path, "CHANGELOG.md"));
        if (files.length > 0) {
          await $`vp fmt ${files}`;
        }
      },
    },
    github({
      repo: "ryuapp/openapi-content-mapper",
      versionPr: { base: "main" },
    }),
  ],
  npm: { client: "pnpm" },
});

async function stageOrFinalize(plan: PublishPlan) {
  const head = (await $`git rev-parse HEAD`.text()).trim();
  const releaseCommit = (
    await $`git log --first-parent -1 --format=%H -- ${lockPath}`.text()
  ).trim();
  if (head !== releaseCommit) {
    throw new Error(`Release is pending. Run the release workflow at ${releaseCommit}.`);
  }

  const tasks = plan.tasks.filter((task) => task instanceof NpmPublishTask);
  if (tasks.length !== plan.getPackagesToPublish().length) {
    throw new Error("Expected one npm task per release package.");
  }
  const statuses = await Promise.all(tasks.map((task) => task.status()));
  const pending = tasks.filter((_, index) => statuses[index] === "pending");
  if (pending.length === 0) {
    for (const { pkg } of tasks) {
      published.add(pkg.id);
    }
    await release.publish();
    console.log("Confirmed npm publication and finalized GitHub releases.");
    return;
  }
  await Promise.all(
    pending.map(async ({ pkg }) => {
      const tag = plan.packages.get(pkg.id)?.npm?.distTag;
      await $`pnpm stage publish --no-git-checks ${tag ? ["--tag", tag] : []}`.cwd(pkg.path);
    }),
  );
  console.log(
    "Approve the staged versions on npm, then re-run this workflow to create GitHub releases.",
  );
}

const { tokens } = parseArgs({ allowPositionals: true, strict: false, tokens: true });
const [command] = tokens;
if (tokens.length === 1 && command?.kind === "positional" && command.value === "ci") {
  const { status } = await release.getPublishStatus();
  if (status === "pending") {
    if (!publishPlan) {
      throw new Error("Missing Tegami publish plan.");
    }
    await stageOrFinalize(publishPlan);
  } else {
    await createCli(release).parseAsync(["version"]);
  }
} else {
  await createCli(release).parseAsync();
}
