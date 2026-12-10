# Feeding and nutrition translation preparation - 2026-12-09

## Scope and status

Six existing Russian parent articles were translated into English and Kazakh as a single batch. Twelve Markdown files remain drafts with translationStatus: pending. No changes to main, Russian source files, navigation architecture, or image assets were made in this batch. The content commit is 4475f4d2e54e181edc2118a6ffeb532109c997a3. The original source publication dates and translation keys were preserved; updatedAt records the translation preparation date. The new assessment version note omits internal P1 and QA workflow labels. Source version history remains available in Git.

| Russian source | Translation slug | Source blob | References | H2 | H3 | Body links |
|---|---|---|---:|---:|---:|---:|
| otsenka-trudnostey-pitaniya | feeding-assessment | 50d2b42ce49f72581d6c56115fec37cec7229be5 | 13 | 21 | 9 | 6 |
| feeding-therapy | feeding-therapy | efcfe6894ff5863b523c63352d27eeeeb5f294c0 | 8 | 13 | 5 | 9 |
| behavioral-feeding-interventions | behavioral-feeding-interventions | 0107b882bc46c24e47a26a33ae225eb65f8f8b37 | 8 | 8 | 0 | 5 |
| sensory-based-feeding-approaches | sensory-based-feeding-approaches | 659638af3e7a34b4cadb45f4e4525b5066d9e587 | 8 | 7 | 0 | 5 |
| dietitian-nutrition-support | dietitian-nutrition-support | e8da554b12cb5a4b8315c2d3932bc5a73db91a55 | 7 | 11 | 0 | 6 |
| arfid-assessment-support | arfid-assessment-support | e0479d0918cc152e654f068522fc109ca295b07b | 9 | 14 | 4 | 5 |
| Total per language | | | 53 | 74 | 18 | 36 |

## Checks and limitations

All pairs passed authoring-time checks for source record counts, heading counts, body link counts, and numerical token equivalence after normalizing decimal/thousands formats and excluding URL digits. The food-chaining anchor is retained. The final tree contains all twelve expected blobs, matching their authoring SHAs. The repeated aggregate readback succeeded for the first three pairs; a connector error interrupted the second aggregate readback. The remaining blobs were checked at authoring and confirmed by SHA. Existing destinations were checked against repository metadata; links between the six draft articles require coordinated release. The old sensory-based-strategies destination is localized to the sensory environmental support route. No prohibited editorial punctuation was identified in the authored drafts.

User journey browser QA succeeded on the content commit (run 48415533514). This does not constitute rendering or medical review of draft pages. The public translation parity script excludes draft entries. No separate local npm validation or independent clinical/native-language review is claimed. No Pages deployment for this batch was performed.

## Source and localization decisions

- Conti et al., PMID 40402836, is in Nutrition Reviews (online 2025, issue March 2026; DOI 10.1093/nutrit/nuaf052), rather than The Journal of Nutrition as stated in the Russian assessment source. EN and KK reference descriptions correct the journal and distinguish the online and issue dates, retaining the 2025 online year. Synchronize the Russian reference before release.
- The assessment article mentions an autism-specific 2025 scoping review without an identifiable corresponding reference record. The statement remains in the translations. Identify the intended publication and cite it consistently before release; do not assume which of the other articles' scoping reviews is intended.
- Assessment and nutrition-support certainty labels and other editorial evidence levels should be distinguished from formal GRADE ratings. No formal regrading or new systematic review was performed.
- The assessment translations explicitly clarify that ongoing choking with impaired breathing requires immediate emergency help. The Russian source currently calls for urgent medical assessment. Synchronize this safety clarification with the original before publication.
- Legal-source localization: verified English eGov verification service, retained Russian fallback with language labels where the Kazakh service redirects to the general portal. Indexed Adilet versions were used for the law on psychological activity and the health code; direct accessibility and current legal applicability were not established in this audit. Other orders and medical licensing issuance service retain Russian source URLs with language indication where matching versions could not be verified.
- No project-owned supplementary downloads, videos or audio were identified in these articles. Original scientific titles and source identities retained.
- High-risk feeding therapy, behavioral feeding interventions and ARFID assessment/support require responsible clinical editorial review before release. Kazakh clinical terminology requires native-language review. No independent review is claimed.

## Existing missing cover assets

The recursive repository tree does not contain these original paths under public/images/editorial/photos/:
- parent-food-plate.jpg
- parent-feeding-meal.jpg
- parent-feeding-table-utensils.jpg
- parent-feeding-food-textures.jpg
- parent-nutrition-meal-planning.jpg
- parent-arfid-food-variety.jpg

The translated metadata preserves the original image references and localizes alternative text. No unapproved replacement was selected. Restore or verify the authorized original assets and their provenance before release.

## Release gate

Resolve the source-reference discrepancy and missing citation, harmonize safety wording, verify medical and legal wording, verify original cover assets and obtain editorial approval. Then update publication metadata consistently, run mandatory validation and browser checks, and verify the actual Pages deployment and public language routes. The drafts are not published.


## Targeted correction pass - 9 December 2026

This section supersedes the unresolved bibliography, emergency wording, editorial confidence and missing-cover findings above. It is an AI-assisted targeted correction, not a completed human article review.

- Corrected the Conti et al. journal in Russian to Nutrition Reviews (DOI 10.1093/nutrit/nuaf052, online 2025-05-22, issue March 2026). English and Kazakh already contained the correct journal.
- Added Simeon et al., Pediatric Reports, 2025, DOI 10.3390/pediatric17020035 to the three assessment articles. PubMed PMID 40126234 confirms 61 included experimental studies, methodological inconsistency and small samples. Named this review explicitly rather than attributing an unspecified review. The review by Akyurek and Koca Senturk (PMID 40850595, 11 RCTs, online August 2025, issue January 2026) was also cross-checked against its abstract. Neither review establishes a universal intervention.
- In RU/EN/KK assessment, separated ongoing choking with abnormal breathing from other urgent medical assessment indications. Added NHS guidance covering infants and older children (last reviewed 2024-10-28) and Kazakhstan government emergency numbers 103/112. UK emergency numbers are not applicable locally. The source list has 16 records per assessment version, 56 records per language in the six-article batch.
- Replaced unsupported high/low/moderate confidence labels with descriptions of study limitations or clinical guidance in the assessment, feeding therapy, behavioral feeding, sensory feeding and dietitian/nutrition support articles in all three languages. No formal GRADE reassessment is claimed. ARFID treatment wording already distinguishes the specific studied population and outcome and was not changed in this targeted pass.
- Indexed official Adilet texts corroborate the June 2026 nutrition orders No. 68 (G26RR000068) and No. 70 (V2600039213), the July 2026 psychological activity law (Z2600000332), and the 2025 teacher professional standards (G25HP000031). Direct retrieval of several official URLs failed. Clarified in all assessment versions that the currently applicable wording and qualification requirements must be checked before selecting a service. Full current legal status, effective-date provisions, ARFID-specific standard and remaining regulatory sources are not confirmed. No new legal entitlement or clinical qualification is asserted.
- The six cover paths are intentionally generated rather than committed. All six are registered in scripts/sync-editorial-photos.mjs and docs/editorial-image-sources.md. Job 148702445585 in prior run 48415533514 logged successful download and verification of all six exact JPEG files, including 154 article photos overall. No cover replacements or new image rights claims. Final live rendering still requires verification after publication.
- Three source comparisons added to docs/evidence/claims-register.csv with pending status. No independent review, formal GRADE evaluation or native-language sign-off is claimed. Original publication dates and draft/pending translation status are retained. The human review tracker has not been changed.

Release remains blocked pending final technical validation, responsible human editorial approval (especially for high-risk content), confirmation of current legal wording, and appropriate Kazakh language review. This correction pass does not authorize merge or publication. All twelve translations remain drafts. No public page changes are claimed.


## Parent-facing readability pass - 9 December 2026

Owner requested improvement of all six articles after a sequential content audit. All 18 RU/EN/KK files have been edited in the existing translation branch, not main. The intended audience remains parents and families. No new template, component, image, publication route or professional review status was introduced.

- Assessment: moved the emergency/urgent medical section immediately after the introduction, removed duplicated lists and sections, explained PFD and FEAST in ordinary language and shortened the questions for practitioners. All original numerical findings are retained. The RU body decreased from 2,245 to 1,814 whitespace-delimited words. There are 17 main sections instead of 21.
- Feeding therapy: placed safety ahead of intervention discussion, combined repeated evidence sections, added a table connecting family concerns to potential assessment/support and a hypothetical food-chaining example. The example is not an individual treatment protocol. Kept the food-chaining anchor and evidence limitations.
- Behavioural approaches: explained the six-child and 42-child studies without unexplained acronyms, distinguished parent-reported outcomes from objective clinical benefit, added a comparison of supportive practice and coercive warning signs, and clarified emergency action. Parent-training trial PMID 30101320 confirms 11 sessions and parent-completed outcomes. No instructions for escape extinction or nonremoval are provided.
- Sensory approaches: illustrated texture and temperature preferences, non-compulsory exploration and the distinction between participation, actual food intake and swallowing safety. Preserved the 11-study and 61-study reviews and six-child M-SOS comparison and their limitations.
- Nutrition: added a table of questions about iron, calcium, fibre and overlapping supplements, supported by NHS What to feed young children (English-language general dietary information). Not a diagnosis or supplement prescription. Retained NICE CG170 restrictions on exclusion diets for core autism features, and the original quantitative research.
- ARFID: corrected the conclusion to describe an eating disorder, not a care pathway. Clarified diagnosis and differential considerations using the MSD Manual professional entry updated January 2026, added a non-diagnostic comparison table, brought urgent care forward, and explained treatment findings in plain language. The trial of 98 children aged 6-12 with low weight remains explicitly population- and outcome-specific. Government emergency guidance was added to the ARFID and behavioural articles. The Kazakh government introduction is used for corresponding KK emergency citations. Russian fallback sources are language-labelled in EN.

### Readback and parity

All 18 files were re-read from GitHub and compared with 48bf2d7fa7c8e48274c564406a3bf9e2169bb7c5. The comparison verified unchanged publishedAt, translationKey, draft, translationStatus, slug and featuredImage fields, identical original body link targets (36 per language), and no loss of distinct numeric tokens in the article bodies after stripping list numbering and URLs. The additional 103 and 112 tokens in the behavioural and ARFID articles are supported by official gov.kz guidance. All original research source URLs were retained. Two government emergency reference URLs were replaced with verified language-labelled alternatives in the assessment translations. The source count is now 60 records per language: 16, 8, 9, 8, 8 and 11. H2/H3 counts are 69/18 per language. Four comparison tables per language were introduced. The custom body punctuation check detected no prohibited em/en dashes or prose semicolons. This is a limited authoring/readback check, not npm validation or human editorial approval.

Approximate RU word counts before -> after: assessment 2245 -> 1814, feeding therapy 1327 -> 1435, behavioural 662 -> 850, sensory 583 -> 760, nutrition 1262 -> 1403, ARFID 1561 -> 1779. Practical examples and clarifications increased the length of several articles rather than forcing arbitrary word limits.

Selected current source checks: NICE CG170 and NG69 recommendations, indexed PubMed records PMID 31642526, 30101320, 39760303, 38977355, 40708203, 42019720, MSD Manual professional ARFID entry, NHS What to feed young children and official gov.kz emergency guidance. Direct PubMed retrieval encountered CAPTCHA on some pages, so search-indexed abstracts were used for those targeted comparisons. This is not a full claim-by-claim audit or retraction search of all 60 references. Native Kazakh and responsible human medical/editorial review remain pending. Current legal wording is still not fully established; no independent review is claimed. All 12 translation drafts remain unpublished. The draft PR #287 is the release/CI review location. No merge or deploy authorized in this task.

## Release preparation - 10 December 2026

The owner explicitly requested correction and publication after disclosure of the previous review limitations. This authorises preparation of the release, not a claim of independent clinical or native-language review. The previous draft-only conclusion is superseded for the release candidate, subject to mandatory technical checks before merge.

- Fixed three duplicate claim IDs (ASD-0104 to ASD-0106 assigned to the new feeding records in error). These feeding records now use ASD-0216 to ASD-0218. There are 218 unique IDs, and verification remains pending human claim-level sign-off.
- Reviewed the RU/KK/EN versions in parallel for heading structure, references, numerical findings, emergency warnings, contraindications and key conclusions. Rechecked the indexed PubMed abstracts of PMID 31642526, 30101320, 40850595, 42019720, 39760303, 38977355, 40708203, 27449267 and 40126234. The NHS dietary source and MSD Manual diagnostic explanation were checked again. The original source limitations remain. This is an AI-assisted editorial comparison, not independent review or a full-text, claim-level retraction audit of all sources.
- Official indexed Adilet texts for Orders 68 and 70 (G26RR000068 and V2600039213) confirm the amended lists; the indexed mental health standard V2000021712 contains F50.8. The texts do not establish an individual service's regulatory status. The articles do not promise a separate ARFID pathway. Removed categorical statements about regulatory status of service names where not established. Official gov.kz pages in Russian and Kazakh confirm 103 and 112. Current legal application to individual services is not asserted.
- Clarified in all three behavioural articles that the current feeding activity should stop if coughing, choking or suspected aspiration occurs and that dehydration requires urgent medical assessment. This is not advice to stop usual food or drink in a dehydrated child.
- The 12 translations are now release candidates with draft: false and translationStatus: checked, reflecting the documented editorial comparison of source and translations, not independent human medical or native-language review. Explicit disclosure of this limitation was added to evidenceLimitations in each translation. The proposed first publication date is 2026-12-10; originalPublishedAt and displayPublishedAt remain tied to the source publication date. All six Russian original publication dates remain unchanged. No cover changes.
- Previous PR validation run 48431588264 failed on the duplicate IDs. Previous browser run 48431588295 passed, but translations were then drafts and not covered as published changed routes. External URL diagnostic 48431588232 reported an unrelated 404 for a Kazakhstan clinical protocol PDF in the professional section. That source is outside the feeding article scope and has not been silently replaced. Final validation and changed-route browser QA must be checked on the actual release revision. No merge or public deployment is claimed by this record.
