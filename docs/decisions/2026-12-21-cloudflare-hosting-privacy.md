# Cloudflare hosting and aggregate-statistics disclosure

**Date:** 2026-12-21
**Decision:** Owner-approved privacy documentation update

## Scope

Disclose Cloudflare Workers Static Assets as the primary host for autismkz.com and GitHub Pages as the legacy compatibility host. Describe the existing Cloudflare zone dashboard's aggregate traffic and operational metrics and Google Search Console's indexing and aggregate search-performance reports. Distinguish technical data processing by hosting providers from the project's editorial use of aggregate reports. Request and badge counts are not counts of individual people.

Keep the Hits image-only counter and existing privacy boundaries. Cloudflare Web Analytics remains deferred. No new tracking script, advertising tag, personal profiles, medical data collection or visitor-level analytics are approved.

## Rationale and superseded policy

The previous hosting disclosure referred only to GitHub Pages. The owner has activated the production custom domain and confirmed the existing Cloudflare statistics and Search Console setup. The current policy must reflect these changes without implying zero provider logging or legal certification. This decision supersedes the hosting-only and deferred-custom-domain wording in the previous privacy policy and public counter decision, not its restrictions.

## Affected paths

- `src/components/AboutPolicies.astro` (RU, KK, EN)
- `docs/05-privacy-and-data.md`
- `AGENTS.md`
- `docs/decisions/README.md`

## Verification

The provider documentation is referenced in the canonical privacy policy. The production domain migration and owner-provided dashboard observations establish the need for the disclosure. This record is not proof that the revised public text has deployed. Verify the pull request checks and all three public language pages after release.
