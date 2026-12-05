# Agent instructions

## Scope
This repository contains a static, three-language (kk/ru/en) personal website for Buzhigitov Rollan
(TSIS #01, Software Engineering). An AI coding agent working in this repo should only modify files under
`src/` (website) and `docs/` (documentation), unless explicitly asked to touch submission packaging in
`submission/`. Do not invent biographical facts, credentials, test accounts or achievements that were not
provided by the student.

## Commands
- Preview the site locally: `cd src && python3 -m http.server 8080`
- No build step is required: the site is plain HTML/CSS/JS, no bundler or package manager.
- Deployment: upload the contents of `src/` into the `htdocs/` folder of the InfinityFree hosting account
  via its File Manager or FTP client.

## Conventions
- Keep content, structure and presentation reasonably separated (HTML for structure, a shared CSS file for
  presentation, a small JS file for language switching and any interactivity).
- Every translatable string must exist in all three languages (kk, ru, en); never ship a page with
  untranslated or placeholder text.
- Every main page/section must expose the required automated-check markers:
  - language buttons: `data-testid="lang-kk"`, `data-testid="lang-ru"`, `data-testid="lang-en"`
    (`data-testid="menu"` on the toggle if they are inside a mobile menu)
  - switching language updates `<html lang="kk|ru|en">`
  - content blocks carry `data-section` values from:
    `intro, education, subjects, activities, projects, plans, contact, privacy`
- `<meta charset="utf-8">`, a viewport meta tag and a meaningful `<title>` are required on every page.
- Every image needs real `alt` text; layouts must not introduce horizontal scrolling at 375px width.
- Only HTTPS assets/links; no broken links or missing files.
- Commit in small, meaningful steps (not one giant commit); never commit secrets, tokens, passwords or
  private personal data (phone number, home address, grades, private documents).

## Acceptance criteria
- Site renders correctly and fully in Kazakh, Russian and English on both desktop and mobile widths.
- All `data-testid` and `data-section` markers listed above are present exactly as specified.
- No console errors, no broken links, no insecure (`http://`) assets.
- Public repository: no secrets or private data.
- All hosting platforms, URLs and assets use HTTPS.
