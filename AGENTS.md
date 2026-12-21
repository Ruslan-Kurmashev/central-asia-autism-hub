# Central Asia Autism Hub - repository instructions

## Scope and sources of truth

Work only within the requested scope. Inspect the relevant implementation before proposing or making changes. Preserve user changes and avoid unrelated rewrites.

Treat the approved documents in `docs/` as the product and policy sources of truth:

- `docs/01-brand-architecture.md` for naming, positioning, languages, and routes;
- `docs/02-mvp-scope.md` for included and excluded capabilities;
- `docs/03-information-architecture.md` for navigation and page hierarchy;
- `docs/04-editorial-evidence-medical-safety.md` for claims, sources, review, and medical boundaries;
- `docs/05-privacy-and-data.md` for data collection, analytics, and privacy;
- `docs/06-design-and-accessibility.md` for visual and accessibility requirements;
- `docs/07-technical-plan.md` for architecture, dependencies, validation, and deployment;
- `docs/08-content-material-template.md` for information-material structure and metadata;
- `docs/typography-system.md` for the mandatory type scale, allowed font families, and typography QA.
- `docs/decisions/README.md` for approved current decisions and superseded requirements;
- `docs/AUTISMHUB_VISUAL_STYLE.md` for image references, instructional graphics, stock covers, attribution, and accessibility;
- `docs/visual-references/README.md` and `docs/visual-references/manifest.json` for the supplied mother-and-child style pair and immutable published reference examples;
- `docs/evidence/README.md` for the claim-to-source verification register;
- `docs/audit/article-review-procedure.md` for human article review and `docs/audit/article-review-tracker.json` for its genuine completed statuses;
- `docs/release-and-browser-qa.md` for release status, browser checks, and branch protection limitations.

Read only the documents relevant to the task, but read each selected document completely. Do not silently change an approved policy. If implementation and an approved document conflict, report the conflict before deciding which one to change.

## Authoritative decisions and publication truth

- At the start of a new site task, inspect the current repository and the relevant decision records. A previous session's tool limitations do not establish access limitations in the current session.
- Check GitHub read and write tools before declaring publication impossible. Distinguish missing local files from unavailable repository write permissions.
- Current owner-approved decisions in `docs/decisions/` take precedence over historical plans where they expressly supersede earlier sections. Resolve and document contradictions, rather than silently retaining obsolete policy.
- The parent catalogue shows only the localized navigation label as its H2, without a second Resources for parents title. Preserve counts and category structure. See `docs/decisions/2026-12-17-parent-navigation-heading.md`.
- The parent landing page has one combined `assessment` group. Do not recreate the retired `after-diagnosis` group, duplicate its articles, or change article URLs. See `docs/decisions/2026-10-29-parent-assessment-merge.md`.
- Keep the six-article parent assessment reading sequence curated by topic ID, with diagnostic-route guidance before supplementary tests, then professional roles, results and the first-month plan. All six assessment topics now have RU/KK/EN versions from the 12 November 2026 translation release. Continue showing only actually published translations; do not fabricate availability. See `docs/decisions/2026-10-29-parent-assessment-reading-order.md`.
- Kazakhstan document category return links and the Kazakhstan breadcrumb return to the expanded inline groups in Professional Guidelines (`?documents=kazakhstan#professional-guidelines`). The old card overview remains available only by its existing direct URL; category and article URLs are unchanged. See `docs/decisions/2026-11-28-kazakhstan-document-return.md`.
- Keep external course verification dates in content metadata and editorial records, not on public learning catalogue cards in RU, KK and EN. Preserve useful access and completion information and do not imply unconfirmed credentials. See `docs/decisions/2026-12-18-course-catalogue-review-display.md`.
- The external course catalogue is restricted to structured, free-to-learn programmes with at least three distinct substantive lessons or modules. A single lecture, webinar, masterclass, marathon, or a collection of handouts without a self-directed learning sequence is not eligible. Verify the programme and its free access; introductions, quizzes, and repeated versions of a single video do not count as separate lessons. This rule does not alter the separate event announcement policy. See `docs/decisions/2026-12-17-structured-course-catalogue.md`.
- Keep image examples tied to their exact licensed or project-owned files. Do not claim an illustrative reference is owner-approved when approval cannot be substantiated.
- Protect existing approved instructional images: do not edit a locked asset or its manifest hash without explicit approval of the exact replacement and updated provenance. Run `npm run check:visual-references`. Two source PNGs are documented as Project attachments, not falsely claimed to be in Git.
- Distinguish work prepared locally, committed to GitHub, passed CI, and confirmed on the public site. Never claim publication from a commit alone.
- PR validation and browser QA must be reviewed on the final commit before merging. Browser screenshots and automated assertions do not independently prove clinical accuracy, appropriate visuals, or full accessibility.
- Commit and publication actions still require an explicit user request. Instructions to publish or put changes into the repository count as such a request for the named scope.
- A direct owner request to publish an already approved, limited change activates the fast publication path in `docs/decisions/2026-11-05-direct-publish-fast-path.md`. Commit and trigger deployment promptly without prolonged manual audits, excessive polling or repeated retries.

## Technical boundaries

- Preserve the existing Astro, TypeScript, Markdown Content Collections, and ordinary CSS architecture.
- For the future Kazakhstan custom-domain migration, the owner approved public language-first URLs `/ru/`, `/kk/`, `/en/` without `/kz/`. Keep current GitHub Pages routes unchanged until a separately authorised and tested cutover. Preserve internal country metadata, locale-specific slugs and existing section segments. See `docs/decisions/2026-12-11-custom-domain-language-routes.md`.
- Keep static output and GitHub Pages base-path compatibility.
- Build sitemaps from canonical, indexable rendered pages only. Keep the approved root homepage canonical to RU, exclude the root duplicate and noindex aliases from the sitemap, and preserve their URLs. Emit x-default only for the homepage group and reciprocal hreflang only for actual published equivalents. Run `npm run check:seo` and the transformed-domain SEO gate. See `docs/decisions/2026-12-21-seo-canonical-language-gates.md`.
- Keep structured data factual and centrally generated. Use WebSite, WebPage, Article, BreadcrumbList and confirmed Person authors only as applicable. Preserve original and locale-specific dates, omit ambiguous dates and unconfirmed reviewer/publisher fields, and check rendered JSON-LD in the SEO gate for both host layouts. Open Graph and Twitter Cards remain deferred. See `docs/decisions/2026-12-21-structured-data.md`.
- The non-indexable Cloudflare preview may be updated from the validated Pages artifact on main only when the explicit preview flag is enabled. Keep its credentials in Actions secrets, use only the named preview Worker, and retain all migration and browser gates. No DNS, indexability or production cutover change without separate approval. See `docs/decisions/2026-12-20-cloudflare-preview-automation.md`.
- Production preparation uses a separate Worker and explicit production, indexing and legacy redirect flags. Keep the existing preview non-indexable and retain normal GitHub Pages until the verified production host is separately authorised for legacy redirects. See `docs/decisions/2026-12-20-production-release-compatibility.md`.
- Use the installed versions and existing patterns in `package.json`, `astro.config.mjs`, `src/content.config.ts`, and `src/lib/urls.ts` as the implementation baseline.
- Do not add a backend, database, authentication, accounts, forms, payments, screening tools, diagnostic tools, personal-data collection, or new production dependencies without explicit approval.
- The homepage six-card materials grid prioritises different published information sections, then fills from the least represented sections with distinct existing covers where possible. Retain the actual displayed publication dates and sort the selected cards newest first. Do not revert to an unrestricted six-newest feed. See `docs/decisions/2026-12-17-balanced-homepage-materials.md`.
- The owner approved the root URL opening the full Russian homepage directly instead of the separate language selection screen. Keep the RU/KK/EN homepages and header language switcher. See `docs/decisions/2026-10-30-root-homepage.md`.
- Disclose Cloudflare Workers hosting of autismkz.com, legacy GitHub Pages and existing aggregate zone statistics and Search Console reports in RU/KK/EN. No new tracking scripts or visitor-level profiling. Keep Cloudflare Web Analytics deferred. See `docs/decisions/2026-12-21-cloudflare-hosting-privacy.md`.
- The owner approved a free public page-view badge while deferring Cloudflare Web Analytics. Use the documented Hits SVG image-only implementation and privacy disclosure, not the failed CounterAPI browser client. Never label approximate badge requests as unique visitors, sessions, families or readers. Verify the live endpoint, final CI and deployed page. See `docs/decisions/2026-10-29-public-visit-counter.md`.
- Owner-approved exception dated 2026-10-28: a statically hosted, browser-only first-stage M-CHAT-R may be prepared. Activation requires actual permission scope for website and source repository, original RU/KK/EN instrument integrity, medical and native-language review, privacy QA and verified pages. An initial score of 3-7 is not a completed M-CHAT-R/F result; do not simulate Follow-Up without its full authorised clinical process.
- Do not change routes, schemas, translation keys, slugs, publication filtering, or evaluation logic incidentally.

- Professional document reviews use plain national flags under `docs/decisions/2026-11-25-professional-document-flags.md`. Shared flags are allowed only for matching document jurisdictions. No flag artwork changes or decorative additions.
- Preserve the six professional directory circular illustrations, reused in their detail headers, in the approved homepage visual language. See `docs/decisions/2026-12-17-professional-library-icons.md`.
- The professional library landing header displays only the six area and 77 catalogue counts in RU/KK/EN. Do not restore its overall Published count. Keep individual publication statuses, linked articles and nested catalogue counts truthful. See `docs/decisions/2026-12-10-professional-library-header.md`.
- The seven country folders in Professional Guidelines use the same local plain SVG flags instead of number badges. Keep the introductory article numbered 1 and preserve all other numbering, counts, links and disclosure behavior. See `docs/decisions/2026-12-02-professional-directory-country-flags.md`.
- Homepage announcements retain all published verified listings after expiry, with localized archive labels, current listings first, newest event start dates first within each group, and three cards per page. Never restore unpublished or unverified records, except the two specifically owner-approved provisional Lada notices dated 9 and 10 December 2026, explicitly labelled as such and retaining sourceVerified=false. This is not a general exception. See `docs/decisions/2026-12-04-announcement-archive.md` and `docs/decisions/2026-12-04-lada-provisional-announcements.md`.
- The About overview uses actual locale-specific published resource counts, explicit editorial limitations and prospective collaboration options. Do not portray resource counts as impact or confirmed partnerships. Keep the existing Our Team and Our Experts links, profiles and pages unchanged in the 2 December 2026 overview update. See `docs/decisions/2026-12-02-about-positioning.md`.

## Mandatory regional editorial photography

- Apply the regional visual standard to new and replacement editorial photographs across RU, KK and EN.
- Prioritise authentic, permission-cleared photographs taken in Kazakhstan and Central Asia, with documented provenance wherever available. Prefer locally produced materials and scenes that reflect the relevant family, educational, healthcare and everyday settings.
- Evaluate regional relevance by documented context, setting and activity, not by assumptions about a person's nationality, ethnicity or skin colour based on appearance.
- When no suitable regional photograph is available, prefer a meaningful photograph of relevant objects, toys, books or learning materials rather than an unrelated generic portrait.
- Inspect the exact original image, its composition, aspect ratio, licence, source and alt text. Present the exact proposed photograph for owner approval before publication. Do not silently substitute another photograph.
- Preserve approved assets, authentic third-party documentary materials and locked instructional references. This rule does not authorise a bulk replacement of existing photographs or override evidence, copyright or accessibility safeguards.
- See `docs/AUTISMHUB_VISUAL_STYLE.md` and `docs/decisions/2026-12-05-regional-editorial-photography.md`.

- Preserve the owner-approved 16 December 2026 homepage evidence block: original brand mark, asymmetric light introductory panel, restrained ornament, four original circular illustrations, existing type tokens and localized content. See `docs/decisions/2026-12-16-homepage-evidence-design.md`. Scope is this block only. The final 17 December correction puts the panel on the left on desktop, first on mobile, and reserves a separate right-hand strip for four alternating Kazakh-inspired horn-scroll motifs based on the owner's reference without clipping or text overlap. See `docs/decisions/2026-12-17-homepage-evidence-braid.md`. Preserve the approved braid at nearly full panel height and close to its right edge, with proportional scaling and no overlap. See `docs/decisions/2026-12-17-homepage-evidence-braid-full-height.md`.

## Mandatory typography and publication law (all changes)

- Use only `--type-*` font-size tokens and `--font-*` family tokens from `src/styles/typography.css` in site CSS and Astro components.
- Do not introduce raw `px`, `rem`, `em`, `vw`, or `clamp()` font-size declarations outside the token file, including article-specific and mobile styles.
- Keep titles and article structure semantic. Do not create extra font stacks or page-specific font scales.
- The rule applies to every new and existing page, parent/professional/research article, glossary entry, course listing, card, translation, page template, interactive component, responsive view, print/PDF layout and CMS preview.
- All content must use the shared layouts and semantic Markdown headings: page titles are rendered by the layout; article body starts at H2 and uses H3 for nested subsections. Do not insert manually styled headings, inline font CSS, HTML `<font>` tags or custom per-article typography.
- Changing typography tokens requires a documented design-system decision; never silently shrink text for RU/KK/EN translations or patch a single page.
- Production deployment must still pass `npm run check:type-scale` and `npm run validate` in the existing CI pipeline. Required browser checks stay enabled. A routine approved image or copy replacement need not wait for another broad manual responsive/zoom audit before the commit; use existing automated browser QA and risk-based manual review. A CI pass is not a claim of full accessibility.
- The identical CMS font token stylesheet must be kept in sync with the source. See `docs/typography-system.md` for the binding policy, checklist and exception process.
- Run `npm run check:type-scale` after any CSS, layout, component, Markdown, CMS or content-style change.


## Editorial and medical safety

- Never use the U+2014 em dash in repository text, interface copy, content, metadata, templates or documentation. Use the ordinary ASCII hyphen-minus (`-`) instead.
- Also prohibit U+2013 en dash in user-facing article text, headings, section labels, metadata descriptions, cards, navigation and other editorial copy, including numeric ranges like `1-3`. Preserve URL syntax, source code, exact licensed screening instruments and immutable third-party text. The article punctuation checker enforces the user-facing rule across content and site copy.
- Never use the semicolon (`;`) as prose punctuation in articles, translations, metadata descriptions, research explainers or learning listings. Use a comma or rewrite the sentence for clarity. Preserve semicolons required by URLs, HTML entities and code. `npm run check:article-punctuation` enforces this rule across all content languages and collections.
- Do not invent medical, scientific, legal, service, organisation, address, price, prevalence, or Kazakhstan-specific claims.
- Use traceable sources for factual, medical, scientific, and Kazakhstan-specific claims. Distinguish confirmed facts, inferences, assumptions, and unknowns.
- Distinguish screening, assessment, diagnosis, triage, support, and treatment. Never imply that a screening result diagnoses autism.
- Do not provide individual diagnosis, medication advice, treatment protocols, cure claims, guaranteed outcomes, or instructions to abandon established care.
- AI is not an author, evidence source, independent reviewer, or final medical decision-maker.
- Record `externalReviewer` only when a real independent reviewer is documented.
- A source-to-claim registry match or CI pass does not establish human editorial approval. Use `pending` until the responsible reviewer genuinely signs off; run `npm run check:evidence-register` and `npm run check:translation-parity` to check integrity.
- Keep new or unapproved content at `draft: true`. Do not set `translationStatus: checked` without a real documented check.

## Reader-facing editorial language

- Internal project identifiers, intervention matrix codes (such as CRE-001 and TECH-001), internal risk category codes (such as S2), and workflow labels must not appear in public article headings, prose, tables, link labels, metadata displayed to readers, or downloadable educational materials in any language. Keep them in internal registries and technical documentation. Express substantive evidence limitations and safety precautions in ordinary reader-facing language. Preserve recognized clinical or scientific identifiers, source citations, official instrument names, editorial transparency, stable routes, and technical anchor IDs. Apply this rule to new articles, translations and each article review. Do not treat it as a medical evidence change.
- See `docs/decisions/2026-12-06-public-content-no-internal-codes.md`.

- For the four topics in the parent support subgroup `other` (Other approaches and their limitations), do not display routine version-history notes or populate `versionNote` in RU, KK or EN articles. Retain the former notes and future substantive update history in internal audit documentation and Git. Preserve publication/update metadata, evidence limitations, independent-review transparency, source citations, medical boundaries and any necessary reader-facing safety correction or retraction notice. This is a scoped presentation exception, not permission to hide clinically important corrections or change other sections.
- See `docs/decisions/2026-12-09-other-approaches-version-notes.md`.

## Supplementary resource localization

- For every RU/KK/EN translation, audit linked supplementary resources as well as article text. Translate project-owned downloadable PDF, DOCX, XLSX, worksheets, cards and text-bearing graphics before claiming complete localization. Use verified same-language official external editions and government pages where available. Clearly label the actual language beside a fallback link or download and do not imply that an unverified translation exists. Check audio/subtitle availability, state when unconfirmed, preserve original scientific citations and rights, and record remaining gaps. Never translate or redistribute protected third-party materials without appropriate rights. This rule does not authorize unrelated retroactive edits.
- See `docs/decisions/2026-12-06-supplementary-resource-localization.md`.

## Change workflow

Before editing:

1. inspect the relevant files and current Git status;
2. state the files to change and why;
3. identify material risks or assumptions;
4. avoid dependencies, broad refactors, formatting sweeps, moves, and deletions unless explicitly requested.

After editing:

1. run the smallest relevant check;
2. run `npm run validate` for changes that can affect the Astro build or content schema;
3. distinguish automated checks from manual or unverified checks;
4. report files changed, what changed, what was not changed, checks run, and remaining risks.

Do not commit, push, deploy, publish content, enable GitHub Pages, or set a draft live unless the user explicitly requests that action.

### Direct publication fast path

When the owner says "publish", "publish now", "put it on the site" or an equivalent direct instruction for a specified approved change:

1. Locate the exact source file and asset, check that the requested replacement and usage rights are clear, and make only the requested edit. Do not re-audit unrelated content.
2. Commit promptly to the authorised publishing branch (normally `main`) through available GitHub tools. A local clone and an extra confirmation are not prerequisites. The existing push workflow initiates build, validation and Pages deployment.
3. Leave CI, clinical/licensing safeguards and branch protection intact. Never skip a failing gate or publish an unapproved draft, instrument or high-risk medical claim solely to save time.
4. Check the relevant deployment result and public URL when immediately available. Do not spend an extended session repeatedly polling a stalled GitHub Pages service, rerunning the same checks, or waiting for unrelated workflows.
5. If hosting remains pending or fails for an external reason, give a short factual status with the commit and Actions links. State "committed, deploy pending/failed", not "published". Do not claim an external service can be forced to deploy instantly.

Do not promise further off-session monitoring or action without a separately requested scheduled task.

## Multi-agent workflow

Use subagents only when the task has independent tracks that materially benefit from separate context or parallel work. Prefer them for repository exploration, evidence review, accessibility review, test analysis, and other read-heavy audits. Do not delegate simple changes.

Use `evidence_reviewer` for independent claim-to-source review and `qa_accessibility` for independent technical and accessibility checks. Run agents that edit overlapping files sequentially, with one primary writer at a time. The primary agent owns final decisions, integrates findings, and reports disagreements or unverified items.

## Code review priorities

Prioritize:

1. unsafe or unsupported medical and scientific claims;
2. accidentally published drafts or unchecked translations;
3. broken routes, links, assets, or GitHub Pages base paths;
4. invalid or misleading content metadata;
5. accessibility and keyboard regressions;
6. privacy-boundary violations;
7. language-version inconsistencies;
8. responsive layout and build failures.

Avoid style-only findings unless they affect correctness, maintainability, accessibility, or user understanding.
