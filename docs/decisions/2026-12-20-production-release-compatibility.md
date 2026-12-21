# Production release and previous-host compatibility

- Date: 2026-12-20
- Status: owner-approved preparation only. Domain attachment, indexing and legacy redirect activation each require separate approval.
- The 20 December automated preview deployment (Actions run 50675183698) passed the full build, migration and browser checks, preview deploy and eight live HTTP checks.

## Implementation

Retain the proven post-build migration adapter for the initial launch. This minimizes content and route-source changes and keeps the original build available for rollback. The production artifact copies the validated preview. By default it remains non-indexable. Only explicit production indexing replaces the preview robots policy and global noindex header. Security headers persist and the admin path retains noindex. Correct relative Decap preview paths in transformed copies without modifying source folders, backend or auth. Live authenticated CMS editing is not yet verified.

Production has a separate static Worker autismkz-production and a Wrangler configuration for autismkz.com only, not www. Disable workers.dev and version preview URLs. The workflow consumes the artifact from successful automated preview QA and deploys only when CLOUDFLARE_PRODUCTION_ENABLED is true. It requires the separately scoped CLOUDFLARE_PRODUCTION_API_TOKEN (including permissions required for the selected custom domain) and existing account ID. Never reuse a leaked token or commit secrets. The existing temporary preview token expires on 27 December 2026 and must be replaced for durable automation. Restrict production deployment environment to main where supported.

## Old GitHub Pages host

GitHub Pages is static. Cloudflare 301 rules cannot redirect requests received by github.io. The compatibility artifact retains original assets, downloads, sitemap, admin and genuine 404. Each existing public HTML route gets a specific equivalent new URL with instant meta refresh, canonical, visible fallback link and a fixed-target script preserving query and fragment when JavaScript works. This is a client-side HTML redirect, not HTTP 301. Without JavaScript the meta refresh still navigates to the mapped route, but may not preserve query/fragment. Validate every target against the migrated artifact. No catch-all redirect to the homepage.

Only when CLOUDFLARE_LEGACY_REDIRECTS_ENABLED and CLOUDFLARE_PRODUCTION_INDEXING are both true, and that revision's production deploy and live smoke succeed, may Pages switch to the redirect artifact. If that optional preparation fails, Pages retains its current deployed version. Setting the legacy flag false and dispatching the workflow restores the regular Pages build. Do not remove the old host during migration.

## Activation order and required checks

1. Merge preparation only with production, indexing and legacy flags absent or false.
2. Create and configure durable least-privilege deployment credentials; separately approve enabling production flag. This attaches the custom domain and publishes a noindex copy. Check certificate, root, all languages, PDF, redirects, 404, headers, search and CMS access before proceeding.
3. Separately approve production indexing and verify public robots, admin exclusion, canonical URLs and sitemap.
4. Separately approve legacy redirect flag and verify actual old-host links and fallback. Keep backups/rollback.
5. Register the verified domain in search tooling.

No DNS change or new public deployment is performed by this decision. Production and legacy workflow jobs have not yet been executed. PR CI checks both candidate modes and legacy artifact generation without deploying them.
