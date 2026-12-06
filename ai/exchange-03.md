---
id: 3
date: 2026-12-05
tool: Claude (claude.ai web chat)
model: Claude (version as shown in the chat UI at time of use - confirm exact label before final submission)
stage: planning
---
## Prompt summary
Before any code was written, asked Claude to produce the T2 content/privacy review and the T3 design and
UML documentation: a content inventory per language, a public/private/omitted classification of personal
details, a privacy/ethics risk assessment, the site architecture, the language-switching mechanism, design
decisions with trade-offs, and the UML/sitemap/wireframe diagram sources.

## Exact prompt
"давай начнем делать по шагам с чего начнем и тд и тп" (the student then approved continuing step by step
through T2 and T3 once the requirements step was confirmed correct).

## Complete response
Claude produced docs/02_content_privacy.md (content inventory table, asset/license inventory, a
public/private/omitted classification table with reasoning, a 5-point privacy/ethics risk assessment, and
a draft privacy statement), updated LICENSES.md, and produced docs/03_design.md (architecture overview,
navigation approach, language-switching mechanism, storage approach, three documented design decisions
with trade-offs) together with five diagram source files in docs/diagrams/ (sitemap.mmd,
wireframe-desktop.mmd, wireframe-mobile.mmd, usecase.puml, component.mmd).

## Output used
All of the above files were used as the basis for T2 and T3 in the final submission, with one correction
made after the student's icon-choice answer (see Problems found).

## Problems found
The initial draft of the asset inventory assumed the project would use the third-party Heroicons icon set
(MIT license). After asking the student and getting the answer "наверное будем использовать готовые
иконки" without a specific library preference, Claude switched the plan to simple custom-drawn inline SVG
icons instead, to avoid needing to actually source and verify a real external icon library inside the
chat session; LICENSES.md, docs/02_content_privacy.md and docs/03_design.md were all updated to describe
the icons honestly as custom-made rather than as a named third-party library that was never actually
downloaded.

## Changes made
Replaced every mention of "Heroicons (MIT License)" with "Custom-made simple SVG icons, drawn for this
project / Original work, no external license needed" across LICENSES.md, docs/02_content_privacy.md and
docs/03_design.md, matching what was actually implemented in src/index.html.

## Verification sources
Re-read the edited files after the change to confirm the icon description now matches the inline SVG code
actually written into src/index.html (no external icon font or library is loaded by the page).
