---
id: 2
date: 2026-12-05
tool: Claude (claude.ai web chat)
model: Claude (version as shown in the chat UI at time of use - confirm exact label before final submission)
stage: implementation
---
## Prompt summary
After the requirements, content/privacy and design documents were approved, asked Claude to build the
actual multilingual website: HTML structure, CSS styling and JavaScript language-switching logic, matching
the required data-testid/data-section markers from the submission guide, with an explicit instruction to
avoid a "gamer" visual style because the brief is academic and the teacher is strict, and with no profile
photo available.

## Exact prompt
"вайбовое под геймдизайн не надо так как это учебный проект а преподаватель очень строгий фотографию не
нашел к сожелению"

## Complete response
Claude generated src/index.html (one-page site with all required sections and data-section/data-testid
attributes), src/styles.css (a neutral navy/graphite palette, responsive layout with a collapsing mobile
menu below 720px), src/app.js (fetches the active i18n dictionary, replaces data-i18n text, sets
<html lang>, remembers the chosen language in localStorage, toggles the mobile menu) and three i18n
dictionaries (src/i18n/kk.json, ru.json, en.json) translating every string. Simple hand-drawn inline SVG
icons were used instead of a third-party icon font, and an initials avatar ("RB") replaced the missing
photo.

## Output used
All generated files (index.html, styles.css, app.js, the three i18n JSON files) were used, after the
student reviewed the live rendered site.

## Problems found
After reviewing the deployed Kazakh version, the student found two factual/content problems: (1) the
Kazakh spelling of the name used an informal/incorrect variant instead of the student's official document
spelling, and (2) the site claimed the School-Gymnasium No. 172 certificate was an "honors" / "Blue
Diploma", which the student clarified was incorrect - it is a standard certificate (see exchange-04 for
the fix).

## Changes made
Site committed to the repository and later deployed to InfinityFree; the two content errors above were
corrected in a follow-up exchange before the final push.

## Verification sources
Manually opened the rendered site in the browser (localhost preview, then the live InfinityFree URL) in
all three languages and checked every section against the approved content/design documents.
