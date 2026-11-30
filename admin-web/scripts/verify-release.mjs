import fs from "node:fs";
import path from "node:path";
import assert from "node:assert/strict";
import { files, sourceManifest, manifestHash } from "./release-lib.mjs";
const root = path.resolve(import.meta.dirname, ".."),
  dist = path.resolve(process.argv[2] || path.join(root, "dist"));
export function verify(root, dist) {
  const approved = JSON.parse(
      fs.readFileSync(path.join(dist, "release-manifest.json")),
    ),
    provenance = JSON.parse(
      fs.readFileSync(path.join(dist, "source-provenance.json")),
    );
  assert.equal(approved.project, "opamall-web-admin");
  assert.equal(
    approved.sourceSha256,
    manifestHash(sourceManifest(root)),
    "Source/build mismatch: rebuild and repeat candidate QA",
  );
  assert.equal(provenance.sourceSha256, approved.sourceSha256);
  const actual = files(dist);
  delete actual["release-manifest.json"];
  if (process.argv.includes("--deployment")) {
    const compatPath = path.join(dist, "deployment-compat.json");
    const compat = JSON.parse(fs.readFileSync(compatPath));
    for (const [name, hash] of Object.entries(compat.files)) {
      assert.ok(
        name.startsWith("public/assets/") && !approved.files[name],
        "Invalid compatibility path",
      );
      assert.equal(actual[name], hash, "Compatibility asset changed");
      delete actual[name];
    }
    delete actual["deployment-compat.json"];
  }
  assert.deepEqual(
    actual,
    approved.files,
    "Missing, added or modified build files",
  );
  const html = fs.readFileSync(path.join(dist, "public/index.html"), "utf8");
  assert.ok(
    html.includes(`name="opamall-source" content="${approved.sourceSha256}"`),
  );
  assert.ok(
    !html.includes("importmap"),
    "Legacy patched bundle is not a source release",
  );
  for (const match of html.matchAll(
    /(?:src|href)="(\/admin\/assets\/[^"?#]+)"/g,
  ))
    assert.ok(
      actual["public" + match[1].slice("/admin".length)],
      "Missing entry asset " + match[1],
    );
  const manifest = JSON.parse(
    fs.readFileSync(path.join(dist, "public/.vite/manifest.json")),
  );
  for (const entry of Object.values(manifest))
    for (const p of [entry.file, ...(entry.css || []), ...(entry.assets || [])])
      assert.ok(actual["public/" + p], "Missing Vite asset " + p);
  for (const source of [
    "client/src/pages/AdminLogin.tsx",
    "client/src/pages/AdminAnalytics.tsx",
    "client/src/pages/AdminOrdersNew.tsx",
    "client/src/pages/admin/OrderDetail.tsx",
  ])
    assert.ok(
      manifest[source.replace("client/", "")],
      "Admin route absent: " + source,
    );
  return {
    ok: true,
    sourceSha256: approved.sourceSha256,
    files: Object.keys(actual).length,
  };
}
console.log(JSON.stringify(verify(root, dist)));
