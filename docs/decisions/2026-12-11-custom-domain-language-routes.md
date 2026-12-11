# Decision: language-first URLs for the Kazakhstan custom domain

- Date: 2026-12-11
- Status: owner-approved target architecture, implementation deferred until the authorised migration
- Scope: public Kazakhstan website URL structure only
- Affected guidance: AGENTS.md, docs/01-brand-architecture.md, docs/03-information-architecture.md, docs/07-technical-plan.md

## Decision

On the dedicated Kazakhstan domain (currently proposed as autismkz.com, ownership and availability not confirmed), remove the redundant public country prefix `/kz/`. Use language-first paths and retain the established Russian default homepage, without introducing a language-selection screen. The country identifier remains a separate internal configuration and content metadata field. Do not remove country-specific content or rewrite translations, article slugs or translation keys. A future multi-country platform may use a separate regional domain. This is not approval to create other country versions.

| Current path relative to the GitHub Pages project base | Target path on the dedicated domain |
| --- | --- |
| / | / |
| /kz/ru/ | /ru/ |
| /kz/kk/ | /kk/ |
| /kz/en/ | /en/ |
| /kz/ru/parents/ | /ru/parents/ |
| /kz/ru/professionals/ | /ru/professionals/ |
| /kz/ru/learning/ | /ru/learning/ |
| /kz/{language}/{section}/{slug}/ | /{language}/{section}/{slug}/ |
| /admin/ | /admin/ |

Apply the same prefix transformation to existing nested routes, including professional tools and localised downloads where applicable. Keep the root as the complete Russian homepage, following the 30 October decision, with its canonical URL at /ru/ and x-default pointing to the root. Preserve accessible language switching and actual translation availability.

## Migration acceptance criteria

- Keep the live GitHub Pages site and its current project base and country-language paths unchanged until the future migration is explicitly authorised and tested.
- Build a complete old-to-new route inventory before cutover. Preserve all remaining URL segments, query strings and fragment identifiers where technically possible. Provide route-specific permanent redirects on the new host for legacy /kz/ paths, and an appropriate tested compatibility/redirect strategy for old github.io URLs. Do not promise HTTP 301 redirects on a host that cannot provide them.
- Adapt centralized URL helpers, Astro routes and base, internal Markdown links, search index, generated documents and downloads, CMS URLs and upload paths, canonical/hreflang, sitemap, robots and social metadata. Exclude legacy duplicates from the new sitemap.
- Preserve the existing static Astro architecture and required validation, including npm run check:type-scale, npm run validate and Chromium QA at 360/768/1440 px. Verify actual links, assets, language switches, old URL compatibility and public pages before changing or retiring the existing deployment.
- Hosting choice, domain purchase, DNS configuration, analytics activation, credentials and execution of the migration are separate decisions. None are performed by this record.

## Supersession and implementation status

This decision supersedes the requirement for a visible country prefix in the future dedicated Kazakhstan domain in sections 6 of the brand architecture, 11 of the information architecture and 7/27 of the technical plan. Existing GitHub Pages implementation requirements remain effective until cutover. Historical route examples describe the current site, not the new domain contract. This change documents the approved plan only. No application routes, public content, workflows or hosting settings are changed.
