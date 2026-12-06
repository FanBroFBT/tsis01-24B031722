# First usable output (before correction)

`first-output-kk.json` is the first usable Kazakh-language dictionary Claude generated in response
to the exact initial prompt in `initial-prompt.txt` (see ai/exchange-02.md). It is reproduced here
exactly as first generated, with its two factual errors intact, for honest evidence:

1. `site.title`, `intro.title`, `footer.rights` used the Kazakh name spelling "Роллан Бужіғітов"
   instead of the student's official document spelling "Роллан Бужигитов".
2. `education.school172` claimed the School-Gymnasium No. 172 certificate was an honors
   "\u00abко\u0301к дипломмен\u00bb" ("Blue Diploma"), which the student later clarified was factually
   incorrect - it is a standard, non-honors certificate.

Both issues were caught by the student after reviewing the deployed site and corrected across all
three language files in a dedicated fix commit (see ai/exchange-04.md and docs/04_testing.md).
The corrected, currently-published version is at `src/i18n/kk.json` in the repository root.
