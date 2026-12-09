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
