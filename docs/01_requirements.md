# T1. Requirements baseline and Agile plan

## Audience
Primary visitors are expected to be: KBTU faculty and teaching staff reviewing this TSIS submission,
prospective employers or collaborators in game development and software engineering, and friends/family
who want to learn about Rollan's background, studies and interests. The site must therefore read well to
both an academic reviewer (clear structure, traceable engineering evidence) and a casual visitor (simple
navigation, short readable sections).

## Goals
- Present an accurate, honest personal profile: education path, completed KBTU subjects, hobbies, one real
  project and future plans (Game Development).
- Make the content fully usable in Kazakh, Russian and English, on both desktop and mobile.
- Demonstrate a traceable software-engineering process: requirements -> design -> implementation ->
  testing -> AI-assisted review -> deployment, with a vibe-coding workflow (Claude as the primary AI coding
  assistant).

## Scope
In scope: a static multilingual personal website with the sections `intro, education, subjects,
activities, projects, plans, contact, privacy`; language switching; responsive layout; accessibility
basics (alt text, headings, contrast); deployment to a free InfinityFree HTTPS subdomain.

Out of scope: user authentication/login (no restricted content is planned, `has_auth: false`), a backend
database or CMS, blog/comments functionality, payment or e-commerce features, and any content about other
identifiable people without their permission.

## Constraints
- Free hosting only (InfinityFree), no purchased domain or subscription.
- Must support kk/ru/en, with correct `<html lang>` switching and the automated-check `data-testid` /
  `data-section` markers defined in the submission guide.
- No private personal data (phone number, home address, grades, documents) may be published.
- Static site: HTML, CSS and vanilla JavaScript (no server-side language required for this content).

## Risks
- **Translation quality** — automated translation into Kazakh/Russian may miss nuance; mitigated by manual
  review of every string by the student before each checkpoint.
- **Scope creep** — adding too many sections late could break the responsive layout or the 3-language
  parity; mitigated by freezing the section list (see Scope) after Checkpoint #01.
- **Over-sharing** — personal content (hobbies, education) could accidentally include private details;
  mitigated by the classification exercise in `02_content_privacy.md` before any content is written.
- **AI-generated inaccuracies ("hallucinated" achievements or dates)** — mitigated by verifying every
  AI-produced biographical sentence against what the student actually provided, before it is committed.

## Backlog (prioritized, 2 iterations)

### Iteration 1 - core site (must-have)
| Priority | Item |
| --- | --- |
| High | FR-01 language switch kk/ru/en on every page |
| High | FR-02 home/intro page |
| High | FR-03 education section |
| High | FR-04 subjects section |
| High | FR-06 projects section (fit-slot-gym) |
| High | FR-08 contact + privacy statement |
| Medium | FR-05 hobbies/activities section |
| Medium | FR-07 future plans section |

### Iteration 2 - polish and accessibility (should-have)
| Priority | Item |
| --- | --- |
| High | FR-09 mobile navigation menu |
| High | FR-11 full translation parity, no placeholders |
| Medium | FR-10 consistent navigation labels/titles |
| Medium | NFR-06 performance budget per page |
| Medium | NFR-07 separation of HTML/CSS/JS for maintainability |

## Checkpoint log
- **Checkpoint #01 (requirements approval)** will record the teacher's feedback on scope, the
  public/private content split and the backlog above; any changes made after that review will be appended
  here with the date.
