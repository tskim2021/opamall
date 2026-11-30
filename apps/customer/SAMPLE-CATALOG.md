# Customer catalog, build 2 — 2026-11-30

This change belongs to `apps/customer`, bundle ID `net.opamall.app`. It does not deploy `admin-web`, `apps/admin` or the main PHP storefront.

| Validated server session | Native catalog |
| --- | --- |
| Guest | 10 cosmetic samples |
| Demo member `test1` | Same 10 samples |
| Other authenticated member | Existing active products/categories, unchanged |
| Logout / account switch | Clear displayed products, reload server decision; clear sample bag on identity change |
| Network or malformed response | Error/retry, no stale normal-member products |

Fixtures are fictional cosmetics, clearly marked as samples with example prices. Original packaging is drawn in React Native. No medicines are renamed, real stock changed, or reviews fabricated. Sample bag quantity/removal stays local and never calls payment or production cart endpoints.

The existing web login authenticates the password. The catalog uses the same WebView cookie store and server-validated member, never a client-supplied username. Bridge messages require the expected HTTPS origin/path/request generation and payload shape. No member ID, password or session cookie is exposed to JavaScript. Responses use `private, no-store` and `Vary: Cookie`.

## Deployment / rollback

New files under `/var/www/opamall/native-app/`: `catalog-policy.php`, `sample-catalog.php`, `catalog-data.php`, `catalog-v2.php`, `catalog-bridge.php`.

The old `catalog.php` remains unchanged for build 1 compatibility. **Installed build 1 does not gain this feature by restarting; install build 2.** Build 1 cannot reliably synchronize native fetch with the web login session. Keep the new endpoints while build 2 is installed.

Server backup: `/root/opamall-deploy-backups/customer-samples-20261130/native-app-before.tar.gz`. Rollback is native-app-specific; do not restore the shop database or administrator. The requested demo member was created only after verifying its ID was absent. It is an ordinary level-2 member without customer data or marketing subscriptions. No passwords are committed to this public repository.

`npm ci` now installs this app's dependencies independently. The old lockfile linked to another local shopping project; do not restore it. Explicit SDK-compatible `expo-font` prevents an incompatible peer module from resolving. Checks: `npm run typecheck`, `node --test tests/catalog-message.test.mjs`, `php tests/catalog-policy.php`; iOS: `cd ios && pod install`. Native builds, device QA, TestFlight upload and review submission remain distinct verification steps.

## App Review disclosure — include before submission

OPAmall is a membership shopping app. Guests and the supplied demo account see ten explicitly labeled cosmetic samples and a local sample bag. Samples do not take payments, create real orders or ship products. Normal members see the existing OPAmall catalog, including health/medical personal-import products, and use the existing website checkout inside the app. The catalog distinction is visible and does not depend on reviewer detection, device, geography or review dates.

The sample account alone does not expose normal-member checkout. Before submitting, provide a separate authorized normal-member review account privately and explain the full catalog/checkout. Do not describe the app as cosmetics-only or conceal normal functionality. Apple requires features and product changes to be described and accessible: [App Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) (2.1, 2.3.1, 2.5.19).

The disposable normal-member QA fixture must be removed after verification; it is not a permanent review credential. This record does not mean App Store review was submitted or approved.
