# AutismHub decision register

This directory records explicit, owner-approved changes to product policy or technical standards that supersede older planning statements. An entry is not evidence that a technical implementation was changed unless linked code or a verified commit is also present.

## Decision rules

1. Use an ISO date and descriptive filename.
2. State the decision, why it was made, affected paths, and which earlier rule it supersedes.
3. Explicitly distinguish approved intent from implementation and independently verified operation.
4. Update the relevant canonical `docs/` policy and `AGENTS.md` in the same change.
5. Do not silently reinterpret decisions. Amend them with a new dated record.
6. Never use a decision log to override medical safety, licensing, privacy, or repository access constraints.

## Current records

- [2026-12-21: Structured data for discoverability](2026-12-21-structured-data.md). Add a conservative JSON-LD graph to canonical pages and article breadcrumbs, using visible and approved data, with rendered-output checks on both host layouts.

- [2026-12-21: Canonical sitemap and language metadata gates](2026-12-21-seo-canonical-language-gates.md). Exclude noncanonical and noindex routes, restrict x-default to homepages, validate actual reciprocal language variants before release.

- [2026-12-21: Cloudflare hosting and aggregate-statistics disclosure](2026-12-21-cloudflare-hosting-privacy.md). Document primary Cloudflare hosting, legacy GitHub Pages and existing aggregate statistics in RU/KK/EN without adding tracking scripts.

- [2026-12-20: Production release and legacy compatibility preparation](2026-12-20-production-release-compatibility.md). Separate production Worker, staged explicit activation, and route-specific GitHub Pages HTML redirects only after verified production.

- [2026-12-20: Cloudflare preview automation](2026-12-20-cloudflare-preview-automation.md). Opt-in main-only updates of the existing non-indexable preview from the validated Pages artifact. Production cutover remains separate.

- [2026-12-18: Course catalogue verification display](2026-12-18-course-catalogue-review-display.md). Preserve source and verification metadata for editorial use without showing verification dates on public course cards.

- [2026-12-17: Assessment flow circular illustrations](2026-12-17-assessment-flow-icons.md). Match the five stage icons and file library icon to the approved homepage and professional directory illustration style.

- [2026-12-17: Introductory guideline article thumbnail](2026-12-17-guideline-appraisal-thumbnail.md). Show the existing approved cover beside the numbered G01 article in the professional guidelines list, preserving the seven country flags.

- [2026-12-17: Professional library circular illustrations](2026-12-17-professional-library-icons.md). Replace six directory icons and their corresponding detail-header illustrations with the approved homepage visual language.

- [2026-12-17: Balanced homepage materials](2026-12-17-balanced-homepage-materials.md). Six cards represent different published information sections with distinct covers; older articles may be selected to maintain diversity. Preserve genuine dates.

- [2026-12-17: Full-height homepage evidence ornament](2026-12-17-homepage-evidence-braid-full-height.md). Keep the approved four motifs and left panel, extend the braid almost the full panel height at its right edge without distortion.

- [2026-12-17: Final homepage evidence arrangement and braid](2026-12-17-homepage-evidence-braid.md). Supersedes the earlier right-side panel arrangement: brand panel left, four sources right, new narrow alternating Kazakh-inspired braid from owner reference.

- [2026-12-17: Homepage evidence ornament and layout correction](2026-12-17-homepage-evidence-ornament.md). Move the branded panel right on desktop; keep the introduction first on mobile and replace the clipped ornament with three connected, fully contained Kazakh-inspired motifs.

- [2026-12-17: Parent catalogue navigation heading](2026-12-17-parent-navigation-heading.md). Remove the redundant Resources for parents heading, preserving one accessible localized navigation heading and the catalogue.

- [2026-12-16: Branded homepage evidence block](2026-12-16-homepage-evidence-design.md). Replace the four equal cards with the approved asymmetric layout, original logo, restrained ornament and custom circular illustrations in RU, KK and EN.

- [2026-12-19: Custom-domain preview preparation](2026-12-19-custom-domain-preview.md). Isolated non-indexable artifact for autismkz.com, no DNS or production cutover.
- [2026-12-11: Language-first public URLs on the Kazakhstan custom domain](2026-12-11-custom-domain-language-routes.md). Remove `/kz/` only during the approved future migration, preserve all locale and content relationships, and keep the live GitHub Pages routes until cutover.

- [2026-12-10: Professional library header](2026-12-10-professional-library-header.md). Remove the overall Published count from the top-level professional directory in all locales. Keep area and catalogue counts and genuine publication statuses.

- [2026-12-09: Internal version history for other approaches](2026-12-09-other-approaches-version-notes.md). Remove routine public version-note blocks from the four topics in this subgroup and their translations, retaining the audit history and essential safety disclosures.

- [2026-12-06: No internal codes in public content](2026-12-06-public-content-no-internal-codes.md). Keep internal matrix identifiers and risk codes out of reader-facing content in all languages, while retaining practical safety explanations and stable technical identifiers.

- [2026-12-06: Supplementary resource localization](2026-12-06-supplementary-resource-localization.md). Audit downloads and external resource languages as part of article translation, preserve rights and explicitly label unavailable or unconfirmed language versions.

- [2026-12-05: Regional editorial photography](2026-12-05-regional-editorial-photography.md). Prioritise authentic Kazakhstan and Central Asia photography, context-relevant alternatives and exact image approval before publication.

- [2026-12-04: Two provisional Lada announcements](2026-12-04-lada-provisional-announcements.md). Owner expressly requested all three selected events after disclosure of the remaining uncertainties. The two Lada notices are individually allowed with visible provisional labels, without marking them source-verified.

- [2026-12-04: Permanent announcement archive](2026-12-04-announcement-archive.md). Retain verified published notices after expiry, label them as past events, and paginate the complete chronological list.

- [2026-12-02: About positioning and editorial transparency](2026-12-02-about-positioning.md). Improve the public overview, dynamic localized resource counts, editorial workflow and collaboration options. Team and expert pages, profiles and labels remain unchanged.

- [2026-12-02: Country flags in Professional Guidelines](2026-12-02-professional-directory-country-flags.md). Replace seven country-folder number badges with matching existing plain flags; keep the introduction numbered and preserve navigation.

- [2026-11-28: Kazakhstan document return navigation](2026-11-28-kazakhstan-document-return.md). Return links reopen the inline five-category catalogue rather than the separate card overview, retaining all canonical article and category URLs.

- [2026-11-25: Plain country flags for professional document reviews](2026-11-25-professional-document-flags.md). Shared national flags identify issuing jurisdictions, without decorative graphics. Other article-cover rules are unchanged.

- [2026-11-12: Six assessment articles in RU/KK/EN](2026-11-12-parent-assessment-three-languages.md). The newly completed translations supersede the historical four-article count for KK/EN, preserving actual translation publication dates and the established six-article reading order.

- [2026-11-05: Fast path for direct publication requests](2026-11-05-direct-publish-fast-path.md). A direct publication instruction triggers a prompt minimal commit and existing CI/Pages workflow without lengthy duplicate checks or polling. Mandatory safety and CI gates remain in force.

- [2026-10-30: Root opens full homepage](2026-10-30-root-homepage.md). Replaces the mandatory English-language selection screen with the existing Russian homepage, retaining RU/KK/EN switching.

- [2026-10-29: Multilingual public page-view badge](2026-10-29-public-visit-counter.md). Owner-approved static Hits counter replacing failed CounterAPI, subject to final CI and public deploy verification.

- [2026-10-29: Curated parent assessment reading order](2026-10-29-parent-assessment-reading-order.md). Reorders the original four assessment articles within the combined six-item topic without changing article content or URLs.

- [2026-10-29: ASCII hyphen for all article and section copy](2026-10-29-editorial-hyphen-rule.md). Replaces typographic long dashes in user-facing RU, KK and EN content while preserving licensed instrument wording and protected source code.

- [Combined parent assessment and post-diagnosis navigation](2026-10-29-parent-assessment-merge.md). The separate after-diagnosis topic is retired from the parent landing page, with canonical article URLs retained.

- [2026-10-28: M-CHAT-R first-stage screening exception](2026-10-28-mchat-r-browser-screening.md). Owner approved preparation and requested publication. Electronic licence scope, human language checks and final medical/privacy gates are not assumed completed.

- [Decap CMS accurately documented](2026-10-26-decap-cms.md)
- [Removed research navigation categories](2026-10-26-research-navigation.md)
- [Structured course catalogue and first cleanup](2026-12-17-structured-course-catalogue.md)
- [Free-to-learn course catalogue](2026-10-26-free-learning.md)
- [Visual system and release verification](2026-10-26-visual-release-qa.md)
- [Protected instructional character references](2026-10-26-instructional-character-guard.md)
- [Dependency update and security alert workflow](2026-10-26-dependency-maintenance.md)
- [Editorial evidence and multilingual QA gates](2026-10-26-evidence-editorial-qa.md)

Source of decisions: project owner instructions confirmed on 26 October 2026. Current working state must still be checked in GitHub.
