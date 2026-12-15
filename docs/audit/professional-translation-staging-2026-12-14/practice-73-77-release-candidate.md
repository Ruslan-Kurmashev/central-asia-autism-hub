# Practice guides 73-77: owner-authorized release candidate

Date: 2026-12-15. Base f87bc00097607d5c337499baa59598881ac1cf7e. The owner explicitly requested removing draft status and matching the Russian original dates after reviewing the source, language, metadata and technical reports. The documented separate AI-assisted editorial comparison of 14 December (practice-73-77-language-comparison.md) checked structures, terminology, safety wording, numerical examples, references, and resource parity. The checked flag represents that scoped comparison and the owner's explicit release authorization. No independent human native-language, clinical or legal review or source-register sign-off is claimed. Some source-access limitations remain as documented in the source comparison. No evidence status or human audit tracker status is elevated.

## Date policy

All five RU originals were first published 2026-10-15 and last substantively updated 2026-12-14, with review due 2027-01-15. All ten translations retain originalPublishedAt and displayPublishedAt 2026-10-15, updatedAt 2026-12-14, and reviewDueAt 2027-01-15. The first-release metadata is separately assigned to the candidate at 2026-12-15T12:28:27Z, in compliance with Document 08's ISO timestamp rule and the immutable original-date policy. This is the owner-authorized candidate timestamp, not proof of a successful public deployment. Confirm deployment separately. No RU source files are modified.

Affected translation keys: professionals-g03, professionals-t01, professionals-t02, professionals-t03, professionals-t04. Both KK and EN versions for every key now have draft false and translationStatus checked in the release candidate.

## Required narrowly scoped technical corrections

The localized practice generator previously accepted only an unquoted day-only publication date, contrary to the approved ISO timestamp format for new releases. It now validates real ISO dates or timezone-aware timestamps, including quoted YAML values, preserving the all-ten-or-none release gate, checked requirement and private draft output protection. The directory regression check previously required the localized draft marker unconditionally, even when all direct items were published. It now requires the marker only when at least one of the five localized practice entries is genuinely a draft, retaining the exact status count and all route and content assertions. No check is disabled and no site design, schema, dependencies, workflow or route is changed. Article bodies, sources, safety metadata, resource specs and original dates remain identical.

## Pre-release gates

Base CI: all four workflows passed (49538190647, 49538190733, 49538190545, 49538190762). External link audit: 1379 unique URLs, 1137 reachable, 0 confirmed 404/410, 242 inconclusive. Four moderate dependency findings remain, no high/critical. New candidate requires its own CI and Chromium QA for all changed published routes, including the ten new translations, and all 20 localized downloads in the generated build. The prior five RU-only practice route checks do not establish readiness of these new routes. PR remains draft; no merge or public deployment authorized in this step.
