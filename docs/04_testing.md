# T6. Testing, security and quality

## Requirements traceability
Every acceptance criterion (AC) from `docs/requirements.csv` is mapped to at least one test case in
`docs/tests.csv` (`ac_id` column). Tests without an `ac_id` are additional checks (navigation, links,
security, accessibility, browser compatibility, error handling, manual review) requested by the submission
guide beyond the per-requirement traceability.

| AC | Covered by test(s) |
| --- | --- |
| AC-01 (language switch) | T-01 (RU), T-02 (KK), T-03 (EN), T-10 (translation parity) |
| AC-02 (education section) | T-04 |
| AC-03 (projects / fit-slot-gym link) | T-05 |
| AC-04 (activities section) | T-06 |
| AC-05 (contact section) | T-07 |
| AC-06 (plans section) | T-08 |
| AC-07 (mobile menu, no horizontal scroll) | T-09 |
| AC-08 (no untranslated placeholder text) | T-10 |

## Automated checks
No automated test runner/CI is set up for this static site (out of scope for a one-page static portfolio).
Checks that can be done without a human (view-source inspection, browser dev tools Network/Console tabs,
keyboard-only navigation) are listed as T-11 through T-16 in `docs/tests.csv` and are run manually by the
student using browser developer tools, since that gives the most reliable picture of the actual deployed
HTTPS site.

## Manual user testing
At least one test (T-17) is executed with a second person (a friend or classmate) who did not build the
site: they are asked to open the live URL on their own device, browse all sections in all three languages,
and report anything confusing or broken. Their feedback and the date of the session are recorded directly
in the `actual` / `date` columns of `tests.csv` for T-17, plus any extra notes below once the session has
happened.

## Defects and corrections
All 17 tests (T-01 through T-17) were executed on the live site at https://rollanbuzhigitov.kesug.com on
2026-12-05/06 and passed.

| Defect found | Fix | Commit | Re-test result |
| --- | --- | --- | --- |
| During T-12, DevTools initially showed a "1 issue" badge in Console/Issues; investigation traced this to the uBlock Origin Lite browser extension blocking a request, not to a defect in the site itself. No real 404s or mixed-content (http://) requests were found in the Network tab. | No site defect to fix. As an unrelated, minor best-practice cleanup, added `<link rel="icon" href="data:,">` to `src/index.html` to stop the browser from requesting a non-existent favicon. | *(to be filled in with the commit hash once pushed)* | T-12 result: PASS |

## HTTPS, input validation, secrets, authentication, failure handling, backup
- **HTTPS:** the site is only ever accessed via `https://rollanbuzhigitov.kesug.com`; InfinityFree provides
  a free SSL certificate for its subdomains (verified in T-13).
- **Input validation:** the site has no forms or user input fields (no login, no comment box, no search),
  so there is no server-side input to validate; the only interactive controls are read-only navigation,
  language buttons and a mailto: link.
- **Secret handling:** no API keys, passwords or tokens exist anywhere in this project; `has_auth` is
  `false` in `submission.json` because there is no authentication to secure.
- **Authentication:** not implemented (not required by the brief for this content). A cosmetic login was
  deliberately not added, since the submission guide states a cosmetic login without real access control
  receives no credit.
- **Graceful failure:** if a translation file (`i18n/*.json`) fails to load, `app.js` catches the error
  (see its `.catch()` block) and logs it to the console instead of crashing the page; with JavaScript
  disabled entirely, the page still shows readable English fallback text embedded directly in the HTML
  (see T-16) — this is recorded as a known limitation in `submission.json`.
- **Backup of source files:** the full source is version-controlled and backed up in the public GitHub
  repository (`https://github.com/FanBroFBT/tsis01-24B031722`), independent of the InfinityFree hosting
  account.
