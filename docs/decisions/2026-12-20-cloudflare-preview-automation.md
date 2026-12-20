# Automatic non-indexable Cloudflare preview updates

- Date: 2026-12-20
- Status: owner-approved automation preparation for the existing preview Worker. No production cutover approval.
- Supersedes only the manual-only preview deployment procedure of the 19 December decision. All production release gates remain.

## Implementation and safety

Reuse the validated GitHub Pages artifact from the existing main-branch deployment workflow. The Cloudflare preview job depends on the successful build, not on the Pages deployment, and does not change the Pages artifact or its deployment job. It extracts the same static build, runs the existing migration unit tests and adapter, retains robots disallow and noindex, runs representative and changed-page Chromium QA, and uploads a short-lived inspection artifact before deploying.

The job runs only on main and only when repository variable CLOUDFLARE_PREVIEW_ENABLED equals true. The target is the existing autismkz-preview-319 Worker, with workers.dev enabled and no custom-domain routes. Wrangler is pinned to 4.176.0, the version used in the successful 20 December manual deployment. Credentials are scoped to the deploy step, not the build or the PR. Store CLOUDFLARE_PREVIEW_API_TOKEN and CLOUDFLARE_ACCOUNT_ID as Actions secrets, never committed values. Restrict the cloudflare-preview GitHub environment to main where supported. The temporary token must be rotated or replaced with a dedicated scoped credential before expiration.

The preview was manually deployed on 20 December 2026 and tested on the live workers.dev URL. Root and all three locales returned 200, two legacy paths on that host returned 301, a generated PDF returned 200 and application/pdf, an unknown route returned 404, and all carried noindex, nofollow. Browser navigation, locale switches, search and an article were also observed. The new automated workflow itself is not verified until its own first enabled run passes.

The hosted smoke step repeats those eight response checks after deployment. A Cloudflare failure makes its job fail but does not prevent the independent GitHub Pages deploy job. Disable the flag to suspend later preview deployments. Keep production DNS unchanged, retain non-indexable preview headers, and verify old github.io compatibility, CMS authentication and rollback before separately authorizing cutover.

Affected paths: .github/workflows/deploy.yml, .github/workflows/validate.yml, wrangler.preview.json, AGENTS.md, docs/decisions/README.md. No source content, publication dates or architecture changes.
