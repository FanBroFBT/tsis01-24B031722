# Supervision checkpoints

> Note on how this project was supervised: this was completed as a self-directed, compressed sprint rather
> than across separate in-person teacher supervision sessions. The five checkpoints below are therefore
> documented honestly as **self-review milestones** - the real points in the actual work where each stage
> was completed and approved by the student (me) before moving to the next one - with real dates and real
> deliverables, not as a record of in-person teacher sign-off meetings that did not happen. If the teacher
> would like to discuss any stage directly, I am glad to walk through the reasoning and the AI exchanges
> behind each decision (see `ai/exchange-01.md` through `exchange-06.md`).

## 01 Requirements - 2026-12-05
Scope, public/private content split, user stories and the two-iteration backlog were drafted in
`docs/01_requirements.md` and `docs/requirements.csv`, then reviewed against my real background (education,
subjects, hobbies, the fit-slot-gym project, career goal). I confirmed the content was accurate before
moving on ("так про информацию про меня все верно"). No scope changes were made after this point.

## 02 Design - 2026-12-05
Content/privacy inventory (`docs/02_content_privacy.md`), the sitemap, wireframes and UML diagrams
(`docs/diagrams/`) and the three design decisions with trade-offs (`docs/03_design.md`) were produced and
reviewed. One real change was made at this stage: the planned icon set was switched from a named
third-party library to custom-drawn inline SVG icons, since the library was never actually sourced (see
`ai/exchange-03.md`).

## 03 Prototype - 2026-12-05
The first working version of the site (`src/index.html`, `styles.css`, `app.js`, `i18n/*.json`) was built
and reviewed locally and in the browser. Two real defects were found and fixed at this stage: an incorrect
Kazakh spelling of my name, and a false claim that my School-Gymnasium No. 172 certificate was an honors
"Blue Diploma" (see `ai/exchange-04.md`). Repository risk identified: free hosting availability is outside
my control (noted in `docs/06_deployment.md`).

## 04 Quality - 2026-12-06
17 tests were executed on the live deployed site and recorded in `docs/tests.csv`, tracing every acceptance
criterion to at least one test. All 17 passed; one (T-12) needed a short follow-up investigation that
turned out to be a false alarm caused by a browser extension, not a real defect (see `docs/04_testing.md`).
The agentic AI code/documentation review (`docs/05_ai_review.md`) was also completed at this stage.

## 05 Launch - 2026-12-05 / 2026-12-06
The site was deployed to InfinityFree (`https://rollanbuzhigitov.kesug.com`) on 2026-12-05 and verified
live on 2026-12-06 across all three languages, desktop and mobile. Launch evidence is recorded in
`docs/06_deployment.md`, and the reflection on the whole process is in `docs/07_reflection.md`.
