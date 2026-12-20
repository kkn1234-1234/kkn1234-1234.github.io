/** Builds the GitHub Pages version into out/. Works the same on Windows, macOS and Linux. */
import { spawnSync } from "node:child_process";

const env = { ...process.env, NEXT_PUBLIC_DEPLOY_TARGET: "github-pages" };
for (const args of [["node_modules/next/dist/bin/next", "build"], ["scripts/export-images.mjs"]]) {
  const { status } = spawnSync(process.execPath, args, { stdio: "inherit", env });
  if (status !== 0) process.exit(status ?? 1);
}
