# T7. AI workflow and agentic review

## Context given to the agent
Claude was given the full repository context built up across this project (requirements in
docs/requirements.csv, the content/privacy review, the design decisions in docs/03_design.md, the deployed
site's source files in src/, and the test results in docs/tests.csv) and asked to review the implementation
against: the stated functional/non-functional requirements, basic security practice, accessibility, and
maintainability, as the submission guide's T7 requires. Claude was asked to flag anything that should
change, and to keep each suggestion evidence-based rather than speculative.

## Review findings

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
| --- | --- | --- | --- | --- |
| R-01 | Add an explicit favicon link so the browser does not silently request a non-existent `/favicon.ico` on every page load | accepted | Small, safe best-practice cleanup with no downside; removes one unnecessary network request | `src/index.html` (`<link rel="icon" href="data:,">`); re-checked in test T-12 |
| R-02 | Validate every i18n JSON file for syntax correctness after each manual edit, not just once at creation | accepted | Manual edits to `kk.json`/`ru.json`/`en.json` (e.g. the name/diploma fix) are an easy place to introduce a typo that silently breaks the language switcher | `python3 -c "import json; json.load(...)"` run after every JSON edit in this project; see exchange-01, exchange-04 |
| R-03 | Keep content/bugfix commits separate from feature commits so the repository history shows what was built vs. what was corrected and why | accepted | Matches the submission guide's "commit regularly with meaningful messages" rule and makes the Kazakh-name/diploma correction auditable as its own change | Git commit history on `main` (separate "feat:" and "fix:" commits); `ai/exchange-04.md` |
| R-04 | Use the Heroicons icon library (MIT license) for section icons | corrected | The suggestion assumed a specific third-party icon library would be downloaded and used, but no Heroicons files were ever actually sourced or verified in this session; claiming an MIT-licensed external library the project does not actually contain would be a false attribution. Corrected to simple custom-drawn inline SVG icons, which matches what was really implemented. | `LICENSES.md`, `docs/02_content_privacy.md` (asset table), `docs/03_design.md` (decision #3), `src/index.html` (inline `<svg>` icons) |
| R-05 | Add a cosmetic "demo login" page so the site demonstration looks more feature-complete | rejected | The TSIS #01 submission guide explicitly states a cosmetic login without real access control receives no credit, and this project has no content that actually requires authentication (`has_auth: false`). Adding a fake login would misrepresent the site's security model and contradict the guide's own instructions. | `submission.json` (`"has_auth": false`), `docs/04_testing.md` (authentication section) |
| R-06 | Mark purely decorative icons with `aria-hidden="true"` instead of giving them empty/misleading alt text | accepted | The icons next to subject/activity titles are decorative (the heading text already conveys the meaning), so hiding them from assistive technology avoids redundant announcements while real content (headings, descriptions) stays accessible | `src/index.html` (`aria-hidden="true"` on every inline `<svg class="icon">`); test T-14 |

## Summary
Of the six findings above, four were straightforward accepted improvements, one required a correction
because the AI's first suggestion did not match what was actually implemented (and would have introduced a
false license claim if left unchecked), and one was rejected because it conflicted directly with the
submission guide's own rules on cosmetic authentication. Every finding was verified against the actual
repository files and, where applicable, against a specific test in `docs/tests.csv` before being accepted.
