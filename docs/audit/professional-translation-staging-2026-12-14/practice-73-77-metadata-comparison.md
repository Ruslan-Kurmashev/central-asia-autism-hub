# Metadata synchronization for practice guides 73-77

Date: 2026-12-14. Base commit: 5f87b2861e8147c5af98f8b5172bffdb28ac44cd. Scope: five original RU articles and ten draft KK/EN translations. No body edits, new publication or review approval. Read AGENTS.md, Documents 04 and 08, evidence README, decision register, content schema and translation parity checker.

## Bibliographic corrections

- NICE CG170: first publication 28 August 2013, update 14 June 2021. Official source https://www.nice.org.uk/guidance/cg170/chapter/Key-priorities-for-implementation. Corrected five RU publicationYear fields from 2021 to 2013. Existing translated years already correct. Accessed 2026-12-14.
- ASHA AAC Practice Portal: publisher explicitly recommends n.d. citation (Citing Practice Portal Pages), https://www.asha.org/practice-portal/professional-issues/augmentative-and-alternative-communication/. Removed unsupported 2025 from four RU entries. Omitted publicationYear in all locales. Accessed 2026-12-14.
- IRIS FBA elementary and secondary modules: new bibliographic evidence resolves earlier uncertainty about dates. Official module citations specify (2009, 2025). Sources https://iris.peabody.vanderbilt.edu/module/fba-elem/cresource/resources/p07/ (indexed official text, direct access unavailable) and https://iris.peabody.vanderbilt.edu/module/fba-sec/cresource/resources/p07/ (official HTML accessed). Use publicationYear 2009 and note 2025 revision in all six records. Earlier source audit's statement that no fixed date was established is superseded for these two modules only. Existing linked section access dates retained rather than implying full section re-reading.
- PubMed confirms GAS PMID 37317629, DOI 10.2340/jrm.v55.6498, 14 June 2023, and FCT PMID 41464031 and author identifiers. No changes to these source records. NG217 public chapter identifies original publication 27 April 2022 and updated 30 January 2025. Existing publicationYear 2022 correct. No broader evidence or legal sign-off inferred.
- Other existing source titles, URLs, dates and notes preserved, including locale-specific legal editions. Access dates may legitimately differ between different language editions. Direct consolidated Health Code availability and complete source verification remain limited as described in the source comparison report.

## Publication metadata

All five RU original publishedAt values remain 2026-10-15. All ten translated originalPublishedAt and displayPublishedAt values remain 2026-10-15. Translation actual publishedAt remains absent until actual release. All fifteen updatedAt values are 2026-12-14, the date of the substantive editorial changes. Preserve reviewDueAt 2027-01-15 instead of postponing scheduled review. Updated versionNote in every locale to document the substantive December revision. Existing metadata history retained below and in Git. All RU draft false/source and KK/EN draft true/pending values unchanged. No externalReviewer added.

## Comparison

- family-referral / ru: 10 reference records, 1 source metadata entries modified.
- family-referral / kk: 10 reference records, 1 source metadata entries modified.
- family-referral / en: 10 reference records, 1 source metadata entries modified.
- individual-support-plan / ru: 8 reference records, 2 source metadata entries modified.
- individual-support-plan / kk: 8 reference records, 2 source metadata entries modified.
- individual-support-plan / en: 8 reference records, 2 source metadata entries modified.
- aac-feature-matching / ru: 5 reference records, 2 source metadata entries modified.
- aac-feature-matching / kk: 5 reference records, 2 source metadata entries modified.
- aac-feature-matching / en: 5 reference records, 2 source metadata entries modified.
- structured-fba / ru: 10 reference records, 4 source metadata entries modified.
- structured-fba / kk: 10 reference records, 4 source metadata entries modified.
- structured-fba / en: 10 reference records, 4 source metadata entries modified.
- environment-access / ru: 7 reference records, 2 source metadata entries modified.
- environment-access / kk: 7 reference records, 2 source metadata entries modified.
- environment-access / en: 7 reference records, 2 source metadata entries modified.

All 120 reference entries (40 per locale) compared. Normalized source identities and publication years now agree within each of the five translation groups. Existing source titles, exact URLs, body text, author/editor, conflicts, risk/disclaimer, source/draft flags, routes, original dates and review dates preserved. All eight existing ASD-0219 to ASD-0226 ledger claims, titles and exact URLs still match published RU frontmatter and remain pending. No claim ledger changes. Checks applied to all 15 files before commit. No full npm validation claimed for this revision before Actions completion.

## Historical metadata before this pass

- src/content/pages/kz/ru/professional-tools-family-referral.md | updatedAt 2026-10-18 | Первая русскоязычная редакция. Инструменты оригинальные, не заменяют официальные медицинские или образовательные формы Казахстана.
- src/content/pages/kz/kk/professional-tools-family-referral.md | updatedAt 2026-12-14 | Орыс тіліндегі алғашқы редакция. Авторлық құралдар Қазақстанның ресми медициналық немесе білім беру бланкілерін алмастырмайды. Аударма редакциялық тексеруді күтуде.
- src/content/pages/kz/en/professional-tools-family-referral.md | updatedAt 2026-12-14 | First Russian edition. Original tools, not replacements for official medical or educational forms in Kazakhstan. Translation pending editorial review.
- src/content/pages/kz/ru/professional-tools-individual-support-plan.md | updatedAt 2026-10-15 | Первая редакция: WHO ICF, NICE CG170, ASHA AAC и приказ РК №92 о сопровождении. Не заменяет формы организаций Казахстана.
- src/content/pages/kz/kk/professional-tools-individual-support-plan.md | updatedAt 2026-12-14 | Алғашқы орыс тіліндегі редакция: WHO ICF, NICE CG170, ASHA AAC және ҚР №92 бұйрығы. Қазақстан ұйымдарының бланкілерін алмастырмайды. Аударма редакциялық тексеруді күтуде.
- src/content/pages/kz/en/professional-tools-individual-support-plan.md | updatedAt 2026-12-14 | First Russian edition based on WHO ICF, NICE CG170, ASHA AAC and Kazakhstan Order No. 92. Does not replace institutional forms in Kazakhstan. Translation pending editorial review.
- src/content/pages/kz/ru/professional-tools-aac-feature-matching.md | updatedAt 2026-10-15 | Первая редакция, профессиональная база ASHA AAC Practice Portal, WHO ICF, NICE CG170. Отдельные устройства и лицензии требуют индивидуальной проверки.
- src/content/pages/kz/kk/professional-tools-aac-feature-matching.md | updatedAt 2026-12-14 | Алғашқы орыс тіліндегі редакция: ASHA AAC Practice Portal, WHO ICF, NICE CG170. Жекелеген құрылғылар мен лицензияларды бөлек тексеру қажет. Аударма редакциялық тексеруді күтуде.
- src/content/pages/kz/en/professional-tools-aac-feature-matching.md | updatedAt 2026-12-14 | First Russian edition based on the ASHA AAC Practice Portal, WHO ICF and NICE CG170. Devices and licences require individual checks. Translation pending editorial review.
- src/content/pages/kz/ru/professional-tools-structured-fba.md | updatedAt 2026-10-18 | Первая редакция. Основана на NICE CG170, IRIS Center FBA и правилах компетенции специалистов в Казахстане.
- src/content/pages/kz/kk/professional-tools-structured-fba.md | updatedAt 2026-12-14 | Алғашқы орыс тіліндегі редакция: NICE CG170, IRIS Center FBA және Қазақстандағы мамандар құзыретінің қағидалары. Аударма редакциялық тексеруді күтуде.
- src/content/pages/kz/en/professional-tools-structured-fba.md | updatedAt 2026-12-14 | First Russian edition based on NICE CG170, IRIS Center FBA and professional competence rules in Kazakhstan. Translation pending editorial review.
- src/content/pages/kz/ru/professional-tools-environment-access.md | updatedAt 2026-10-15 | Первая редакция. Основные источники NICE CG170, WHO ICF, приказ РК №92 и типовые правила образования.
- src/content/pages/kz/kk/professional-tools-environment-access.md | updatedAt 2026-12-14 | Алғашқы орыс тіліндегі редакция: NICE CG170, WHO ICF, ҚР №92 бұйрығы және білім берудің үлгілік қағидалары. Аударма редакциялық тексеруді күтуде.
- src/content/pages/kz/en/professional-tools-environment-access.md | updatedAt 2026-12-14 | First Russian edition based on NICE CG170, WHO ICF, Kazakhstan Order No. 92 and model education rules. Translation pending editorial review.

## Open release gates

Previous revision Actions: Validate pull requests and User journey browser QA succeeded, Public SVG counter smoke succeeded, External URLs and dependency health failed. Investigate actual failing links in next technical QA stage. New revision requires its own CI checks. Owner editorial responsibility and source limitations remain. Independent medical/legal/native-language review not claimed. No merge or deploy authorized in this step.
