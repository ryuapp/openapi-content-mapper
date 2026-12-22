import { copyFile, readFile, writeFile } from "node:fs/promises";
import { join, posix, resolve } from "node:path";
import { $ } from "dax";

const manifest = JSON.parse(await readFile("package.json", "utf8"));
const { directory, access } = manifest.publishConfig;

function packagePath(path: string) {
  return posix.relative(directory, path);
}

manifest.files = manifest.files.map(packagePath);
if (manifest.exports) {
  const entry = manifest.exports["."];
  entry.types = `./${packagePath(entry.types)}`;
  entry.import = `./${packagePath(entry.import)}`;
}
if (manifest.typescript) {
  const { exec } = manifest.typescript.contentMapper;
  exec[1] = packagePath(exec[1]);
}
delete manifest.devDependencies;
manifest.publishConfig = { access };

await Promise.all([
  writeFile(join(directory, "package.json"), JSON.stringify(manifest, null, 2) + "\n"),
  copyFile("README.md", join(directory, "README.md")),
  copyFile("LICENSE", join(directory, "LICENSE")),
]);
await $`vp pm pack --pack-destination ${resolve(directory)}`;
