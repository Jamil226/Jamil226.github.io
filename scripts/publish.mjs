// Publishes dist/ to the main branch, which GitHub Pages serves.
// The source stays on the vue branch. Run with: npm run publish-site
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const git = (args, cwd) => execFileSync("git", args, { cwd, encoding: "utf8" }).trim();
if (!existsSync("dist/about.html")) throw new Error("Run npm run build first.");
if (git(["status", "--porcelain"])) throw new Error("Commit your changes first, so the published site matches the source.");

const source = git(["rev-parse", "--short", "HEAD"]);
const dir = mkdtempSync(join(tmpdir(), "publish-"));
git(["fetch", "origin", "main"]);
git(["worktree", "add", "--detach", dir, "origin/main"]);
try {
  for (const name of readdirSync(dir)) if (name !== ".git") rmSync(join(dir, name), { recursive: true });
  cpSync("dist", dir, { recursive: true });
  writeFileSync(join(dir, ".nojekyll"), "");
  writeFileSync(join(dir, "README.md"), "# Muhammad Jamil: personal website\n\nThis branch holds the built site that GitHub Pages serves. Don't edit it by hand: the source is on the [`vue` branch](../../tree/vue).\n");
  git(["add", "-A"], dir);
  if (git(["status", "--porcelain"], dir)) {
    const trailer = process.env.COMMIT_TRAILER ? ["-m", process.env.COMMIT_TRAILER] : [];
    git(["commit", "-m", `Publish site from vue@${source}`, ...trailer], dir);
    git(["push", "origin", "HEAD:main"], dir);
    console.log("Published. It should be live within a couple of minutes.");
  } else console.log("Nothing changed since the last publish.");
} finally {
  git(["worktree", "remove", "--force", dir]);
}
