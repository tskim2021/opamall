import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
export const sha = (bytes) =>
  crypto.createHash("sha256").update(bytes).digest("hex");
export function files(root) {
  const out = {};
  function walk(dir) {
    for (const entry of fs
      .readdirSync(dir, { withFileTypes: true })
      .sort((a, b) => a.name.localeCompare(b.name, "en"))) {
      const p = path.join(dir, entry.name);
      if (entry.isSymbolicLink())
        throw Error("Symlink is not a release input: " + p);
      if (entry.isDirectory()) walk(p);
      else if (entry.isFile())
        out[path.relative(root, p).split(path.sep).join("/")] = sha(
          fs.readFileSync(p),
        );
    }
  }
  walk(root);
  return out;
}
export function sourceManifest(root) {
  const out = {};
  for (const dir of [
    "client",
    "server",
    "shared",
    "drizzle",
    "patches",
    "scripts",
  ])
    for (const [p, h] of Object.entries(files(path.join(root, dir))))
      out[dir + "/" + p] = h;
  for (const p of [
    "package.json",
    "package-lock.json",
    "vite.config.ts",
    "tsconfig.json",
  ])
    out[p] = sha(fs.readFileSync(path.join(root, p)));
  return out;
}
export const manifestHash = (m) =>
  sha(
    JSON.stringify(
      Object.fromEntries(
        Object.entries(m).sort(([a], [b]) => a.localeCompare(b, "en")),
      ),
    ),
  );
