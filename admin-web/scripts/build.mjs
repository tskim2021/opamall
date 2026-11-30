import fs from "node:fs";
import path from "node:path";
import { spawnSync } from "node:child_process";
import { files, sourceManifest, manifestHash, sha } from "./release-lib.mjs";
const root = path.resolve(import.meta.dirname, "..");
process.chdir(root);
const sources = sourceManifest(root),
  sourceSha256 = manifestHash(sources);
const dist = path.join(root, "dist");
fs.rmSync(dist, { recursive: true, force: true });
for (const [tool, args] of [
  ["vite", ["build"]],
  [
    "esbuild",
    [
      "server/_core/index.ts",
      "--platform=node",
      "--packages=external",
      "--bundle",
      "--format=esm",
      "--outdir=dist",
    ],
  ],
]) {
  const result = spawnSync(path.join(root, "node_modules/.bin", tool), args, {
    stdio: "inherit",
    env: process.env,
  });
  if (result.status !== 0) process.exit(result.status || 1);
}
if (sourceSha256 !== manifestHash(sourceManifest(root)))
  throw Error("Source changed during build");
const html = path.join(dist, "public/index.html");
fs.writeFileSync(
  html,
  fs
    .readFileSync(html, "utf8")
    .replace(
      "</head>",
      `<meta name="opamall-source" content="${sourceSha256}"></head>`,
    ),
);
const provenance = {
  schema: 1,
  project: "opamall-web-admin",
  baseline: "November-2026-source-reconciled",
  sourceSha256,
  lockSha256: sha(fs.readFileSync("package-lock.json")),
  sources,
};
fs.writeFileSync(
  path.join(dist, "source-provenance.json"),
  JSON.stringify(provenance, null, 2) + "\n",
);
fs.writeFileSync(
  path.join(dist, "release-manifest.json"),
  JSON.stringify(
    {
      schema: 1,
      project: provenance.project,
      sourceSha256,
      files: files(dist),
    },
    null,
    2,
  ) + "\n",
);
console.log("OPAmall source fingerprint:", sourceSha256);
