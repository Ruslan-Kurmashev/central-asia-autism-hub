# Custom-domain preview preparation

- Date: 2026-12-19
- Status: owner-approved isolated preview preparation, not cutover approval
- Domain: autismkz.com, registration confirmed by owner. Planned hosting: Cloudflare static assets. Existing GitHub Pages remains the live release.
- Target URL contract: [2026-12-11 decision](2026-12-11-custom-domain-language-routes.md).

## Implementation

Build and validate the existing static Astro source with the existing workflow, including generated downloads. The preview adapter (python scripts/prepare-custom-domain.py) produces a separate dist-custom-domain directory without modifying dist, source articles, content directories, slugs, publication dates, or design. It maps site-owned URLs, moves rendered locale directories to language-first paths, updates local search, canonical/hreflang, sitemap and CMS public URL fields, and checks file/anchor targets. External URLs and repository/counter identifiers are preserved. Download copies are unchanged except their legacy local hyperlink targets, including in bundled archives. PDF link changes are checked against original page text, dimensions and content streams.

The preview produces explicit 301 rules for old language routes on the future host, and preview-only robots disallow and X-Robots-Tag noindex rules. These rules are not deployed or remotely tested. Old github.io compatibility, actual redirect behavior, release headers, CMS authentication and public-domain indexing remain release gates. Canonical and sitemap URLs use the intended final domain, not the preview host.

The migration PR runs normal validation first, then the adapter and the same browser QA with an explicit preview flag. Its artifact is not deployed. Local tests must not be reported as hosted QA. The adapter is an interim migration mechanism, not a decision to maintain two production websites or replace the approved static Astro architecture. Review the final canonical build approach before cutover. Production default, the existing GitHub Pages deploy workflow, DNS and hosting credentials are unaffected.

## Release gate

Confirm successful PR CI and inspect the artifact; separately authorize a non-indexable Cloudflare staging deployment, verify real redirects, HTTP headers, all languages, downloads, CMS and search, then explicitly authorize the domain cutover and removal of preview noindex safeguards. Keep the existing public site until rollback and compatibility are tested. Do not merge this preview as the new production site.
