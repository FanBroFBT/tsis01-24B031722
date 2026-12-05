# T3. Software design and UML

## Architecture overview
The site is a single static page (`src/index.html`) composed of clearly labelled sections
(`data-section="intro|education|subjects|activities|projects|plans|contact|privacy"`), styled by one
shared stylesheet (`src/styles.css`) and made interactive by one small script (`src/app.js`). All visible
text lives in three JSON dictionaries (`src/i18n/kk.json`, `ru.json`, `en.json`); `app.js` reads the
dictionary for the currently selected language and fills every element that carries a `data-i18n` key,
then sets `<html lang>` to match. See `docs/diagrams/component.mmd` for the full component breakdown and
`docs/diagrams/sitemap.mmd` for the page/section map.

## Navigation
Because the whole site is one page, navigation is implemented as same-page anchor links
(`#education`, `#projects`, etc.) in a sticky header, collapsing into a `data-testid="menu"` toggle on
narrow (mobile) viewports. See `docs/diagrams/wireframe-desktop.mmd` and `wireframe-mobile.mmd`.

## Language-switching mechanism
Three buttons (`data-testid="lang-kk"`, `lang-ru`, `lang-en`) call a single `setLanguage(code)` function in
`app.js`. That function: (1) looks up the matching i18n JSON object already loaded in memory, (2) walks
every element with a `data-i18n="key"` attribute and replaces its text with the translated string, and
(3) sets `document.documentElement.lang = code`. The chosen language is also saved to `localStorage` so a
returning visitor sees their last chosen language again (a client-side convenience only, never shared
between visitors or devices).

## Storage approach
No backend or database is used. The only "storage" is the browser's own `localStorage`, used solely to
remember the visitor's last language choice. All content is static and ships inside the three i18n JSON
files, which keeps the project within InfinityFree's free static-hosting tier.

## Design decisions and trade-offs

1. **Single-page site with anchor-based sections** instead of separate HTML pages per section.
   - *Trade-off accepted:* individual sections are not separately indexable by search engines and the
     whole page's HTML/CSS/JS loads at once.
   - *Benefit:* one consistent header/navigation/language state across the whole visit, simpler
     mobile navigation, and no risk of forgetting to update the language switcher on a page that was
     added later.

2. **JSON dictionaries + JavaScript-driven text replacement** instead of three fully duplicated HTML files
   (`index-kk.html`, `index-ru.html`, `index-en.html`).
   - *Trade-off accepted:* the content is unreadable without JavaScript enabled (a no-JS visitor only sees
     the default-language fallback text embedded in the HTML).
   - *Benefit:* every section of text exists in exactly one place per language, so updating a sentence
     never risks the three language versions drifting out of sync (directly supports NFR-07
     maintainability and FR-11 translation parity).

3. **Heroicons (MIT) instead of a full icon-font framework** (e.g. Font Awesome) for section icons.
   - *Trade-off accepted:* a slightly smaller icon selection than a large commercial icon font.
   - *Benefit:* simpler licensing (MIT, no attribution file required beyond `LICENSES.md`), and only the
     handful of SVG icons actually used are shipped, keeping the page lightweight (supports NFR-06).

## Checkpoint log
- **Checkpoint #02 (design approval):** sitemap, wireframes, UML diagrams and the multilingual plan above
  will be reviewed with the teacher; any requested changes will be appended here with the date.
