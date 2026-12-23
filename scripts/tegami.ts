import { join } from "node:path";
import { parseArgs } from "node:util";
import { $ } from "dax";
import { tegami, type PublishPlan } from "tegami";
import { createCli } from "tegami/cli";
import { github } from "tegami/plugins/github";
import { NpmPublishTask } from "tegami/providers/npm";

const lockPath = ".tegami/publish-lock.yaml";
let publishPlan: PublishPlan | undefined;
const readyForRelease = new Set<string>();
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
        if (!readyForRelease.has(pkg.id)) {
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

async function stageAndRelease(plan: PublishPlan) {
  const head = (await $`git rev-parse HEAD`.text()).trim();
  const releaseCommit = (
    await $`git log --first-parent -1 --format=%H -- ${lockPath}`.text()
  ).trim();
  const tasks = plan.tasks.filter((task) => task instanceof NpmPublishTask);
  if (tasks.length !== plan.getPackagesToPublish().length) {
    throw new Error("Expected one npm task per release package.");
  }
  const tags = new Set((await $`git tag --points-at ${releaseCommit}`.text()).split(/\r?\n/));
  const untagged = tasks.filter(({ pkg }) => {
    const tag = plan.packages.get(pkg.id)?.git?.tag;
    if (!tag) {
      throw new Error(`Missing release tag for ${pkg.name}.`);
    }
    return !tags.has(tag);
  });
  if (head !== releaseCommit) {
    if (untagged.length > 0) {
      throw new Error(`Missing release tags. Run the release workflow at ${releaseCommit}.`);
    }
    console.log(`Release at ${releaseCommit} is already tagged. Skipping this commit.`);
    return;
  }

  const statuses = await Promise.all(untagged.map((task) => task.status()));
  await Promise.all(
    untagged.map(async ({ pkg }, index) => {
      if (statuses[index] === "pending") {
        const tag = plan.packages.get(pkg.id)?.npm?.distTag;
        await $`pnpm stage publish --no-git-checks ${tag ? ["--tag", tag] : []}`.cwd(pkg.path);
      }
    }),
  );
  for (const { pkg } of tasks) {
    readyForRelease.add(pkg.id);
  }
  await release.publish();
  console.log("GitHub releases are ready. Approve any staged versions on npm to publish them.");
}

const { tokens } = parseArgs({ allowPositionals: true, strict: false, tokens: true });
const [command] = tokens;
if (tokens.length === 1 && command?.kind === "positional" && command.value === "ci") {
  const { status } = await release.getPublishStatus();
  if (status === "pending") {
    if (!publishPlan) {
      throw new Error("Missing Tegami publish plan.");
    }
    await stageAndRelease(publishPlan);
  } else {
    await createCli(release).parseAsync(["version"]);
  }
} else {
  await createCli(release).parseAsync();
}
