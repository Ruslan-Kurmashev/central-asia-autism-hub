# Canonical sitemap and language metadata gates

**Date:** 2026-12-21
**Decision:** Owner-approved first SEO remediation package.

The audit inspected the 785 HTML files in the validated custom-domain artifact and sampled the public website. The sitemap listed 783 URLs, including 13 noindex compatibility aliases and the noncanonical root duplicate. All 769 remaining self-canonical indexable pages had unique titles and descriptions. The shared layout emitted a root x-default link on 766 internal indexable pages. The Russian-only observation diary incorrectly advertised the three homepages as equivalents.

## Approved scope

- Keep the existing root URL and its RU canonical. Keep root x-default on the root and all three equivalent homepages, omit x-default elsewhere (optional Google annotation).
- Make the Russian-only diary self-referencing in hreflang, with existing localized navigation fallback clearly labelled unavailable. Do not invent translations.
- Filter generated sitemap entries using actual rendered HTML canonical and robots metadata. Remove the root duplicate and nonindexable HTML without deleting the route. Fail if a canonical/indexable URL is absent, any URL is unknown, duplicate or invalid, or language alternates are missing, mismatched or nonreciprocal.
- Repeat the read-only SEO gate on the transformed custom-domain artifact. Keep preview nonindexability, production flags, legacy redirects, article publication dates, metadata and source routes unchanged.
- Do not add social metadata, structured data or DNS changes in this package.

## Affected paths

Shared BaseLayout, Russian diary, package build scripts, new Python SEO gate, PR/deployment workflows, AGENTS.md, the technical plan and release QA standard. This supersedes the earlier unrestricted sitemap and root x-default implementation, not the approved root homepage policy.

The gate checks rendered SEO metadata, not Google's decisions. Verify the pull request and public production after release.

Google Search Central references:
- https://developers.google.com/search/docs/specialty/international/localized-versions
- https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
