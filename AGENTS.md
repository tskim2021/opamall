# Current source release — 2026-11-30

The maintained web administrator source is `admin-web/`. Read `ops/admin-release/SOURCE-RELEASE.md` before editing or deployment. Use its lockfile/build/QA/deployment path. Do not rebuild `/root/opamall-admin-src` or copy an older binary over production. The source build has its own `source-provenance.json` and `release-manifest.json`; source edits invalidate QA and require a new isolated verification.

The previous binary-only snapshot and its tools remain recovery records below. `verify_release.py`/`deploy_verified.py` apply to that old snapshot only; routine source releases use `admin-web/scripts/verify-release.mjs` and `ops/admin-release/deploy_source.py` with matching QA evidence.

# Previous recovery baseline and continuing safety rules

Read `ops/admin-release/README.md` and `ops/admin-release/release-lock.json` before modifying or deploying the web administrator.

- `apps/admin` is the native order-notification app. It is not the web administrator.
- The verified web admin runs from `/var/www/opamall-admin/api/dist` on the existing server, via PM2 `opamall-admin`, port 4002.
- `/root/opamall-admin-src` does NOT reproduce the verified November runtime. The audited build fails, and November changes are missing. Do not deploy its build output, remove the prebuild guard, or silently change the approved manifest to make checks pass.
- A successful source build alone does not establish equivalence. Reconcile missing November features in an isolated project first, then verify login, analytics with real DB totals, order search/detail, and relevant regressions in the browser before approving a replacement release.
- Use `ops/admin-release/verify_release.py` before deployment. `deploy_verified.py` checks only by default; `--apply` changes production and preserves the previous dist. It cannot accept new source output until a reviewed release baseline is recorded.
- Preserve admin HTML cache headers, the login cache-only Clear-Site-Data header, and process TZ=Asia/Seoul.
- Do not run migrations, reset customer data, alter user permissions, execute refunds, or send messages merely to test a deployment.
- Backups containing DB dumps, `.env`, PM2 environment, maintenance fixtures or server configuration stay private. This GitHub repository is public.
- Record evidence and distinguish an approved binary snapshot from a fully reproducible source tree. Never claim full source parity while `full_source_matches_runtime` is false.
