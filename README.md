# TSIS #01 personal website

## Student
- Name: Buzhigitov Rollan
- Student ID: 24B031722
- Group: Tue, 13 - 16

## Links
- Public website: https://rollanbuzhigitov.kesug.com (InfinityFree subdomain, HTTPS)
- Repository: https://github.com/FanBroFBT/tsis01-24B031722
- Final release tag: v1.0

## Scope
A personal, multilingual (Kazakh / Russian / English) portfolio website covering education, completed
university subjects, hobbies and extracurricular activities, a university project, future plans and a
contact/privacy section. Built with an AI coding assistant (vibe-coding workflow) and documented through
the TSIS #01 engineering process: requirements, design, implementation, testing, AI-assisted review and
deployment.

## How to run
The site is static (HTML/CSS/JS), located in `src/`. To preview locally, open `src/index.html` in a
browser, or serve the folder with any static file server, e.g.:

```bash
cd src
python3 -m http.server 8080
```

Then open http://localhost:8080 in a browser.

## Repository map
```
tsis01-24B031722/
  README.md            this file
  AGENTS.md            instructions for AI coding agents working on this repo
  LICENSES.md          sources/owners/licenses of reused assets
  submission.json      machine-readable submission metadata
  src/                 website source files (as uploaded to InfinityFree htdocs)
  docs/                requirements, design, testing, AI review, deployment, reflection, checkpoints
    requirements.csv   FR / NFR / US / AC table
    tests.csv          test cases traced to acceptance criteria
    diagrams/          UML and sitemap sources (Mermaid/PlantUML)
    evidence/          screenshots, initial prompt, first AI output
  ai/                  exchange-01.md ... exchange-06.md, logged AI conversations
  submission/          final package: 01_Report.pdf, 02_Source.txt, 03_AI_Evidence.pdf,
                       04_Demo.txt, 05_presentation.pptx
```

> This repository is public. Never commit passwords, tokens, test logins or private data.
> Every hosting platform and public URL used in this project must work over HTTPS.

> In submission.json, `group` must be exactly one of: `Tue, 13 - 16`, `Tue, 16 - 19`, `Thu, 14 - 17`.
