# Structured data for discoverability

**Date:** 2026-12-21
**Decision:** Owner approved implementation through a checked pull request. Open Graph and Twitter Cards remain deferred.

## Scope

- Centralize a JSON-LD graph in BaseLayout using existing metadata and canonical URL.
- Use WebSite on the root and canonical Russian homepage with the same site identity, WebPage on public canonical pages, and Article plus BreadcrumbList on the shared article template.
- Breadcrumbs use the actual visible hierarchy, including Kazakhstan and international document groups. Preserve all routes and query/fragment links.
- A Person author is included only when the visible author name matches a confirmed, public-profile-approved team member. Never infer authorship, clinical credentials, accreditation, official status or independent review.
- Article datePublished is emitted only when the real page publication date matches the visible original article publication date. Do not silently substitute one date for the other. Omit dateModified, hidden editorial dates and unconfirmed publisher/reviewer fields.
- Use only the existing local featured image when available. Do not create social cards or change content, design, or translation metadata.

## Implementation and verification

The existing postbuild and transformed-domain SEO gate checks JSON parsing, coverage, types, URL/ID consistency, article headline, visible date, image existence, and breadcrumb targets. The preview-wide HTTP noindex policy remains unchanged. This is a technical validation, not a Google rich-result or indexing guarantee.

The technical standard in Document 07 is supplemented by this record. No previously approved content safety or publication rules are superseded. Publication requires the existing release process and live verification.
