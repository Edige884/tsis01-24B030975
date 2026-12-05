# Design

## Sitemap and wireframes

The portfolio is a single-page website with eight anchored sections: introduction, education, subjects, activities, projects, future plans, contact and privacy. The language selector and theme switch are part of the header. The sitemap and the desktop and mobile wireframes are stored in `docs/diagrams/`.

- `sitemap.mmd`: navigation structure.
- `wireframe-desktop.svg`: low-fidelity desktop layout.
- `wireframe-mobile.svg`: low-fidelity mobile layout.

The student selected a lavender-inspired visual identity with a light default theme and an optional dark theme. Georgia is used for display headings and system sans-serif for body text. The desktop layout uses a sticky translucent header and a responsive project-card grid; narrow screens use a single column with wrapping navigation and visible language and theme controls. The hero includes an original geometric monogram instead of a private photograph. The wireframes represent intended layout, not implemented functionality.

## UML diagrams

- `sequence.mmd`: interaction between a visitor, browser interface, language controller and translation dictionary when switching languages.
- `component.mmd`: dependencies between the static website components and external services.
- `diagram-preview.md`: browser-readable Markdown previews of the Mermaid diagrams, derived from the source files.

## Architecture and page structure

The planned implementation is a static, single-page website with semantic HTML, CSS and JavaScript. InfinityFree serves static website files over HTTPS. No server-side application, database, authentication, analytics or contact form is planned.

| File | Responsibility |
|---|---|
| `src/index.html` | Semantic page structure, default English content, navigation, section markers and language buttons |
| `src/styles.css` | Layout, responsive breakpoints, theme, keyboard focus and reduced-motion behavior |
| `src/translations.js` | Kazakh, Russian and English content and page metadata |
| `src/app.js` | Language switching, theme switching, translated content updates and navigation behavior |

The HTML structure uses a header, navigation, main content sections and footer. The eight content blocks use the required `data-section` values: intro, education, subjects, activities, projects, plans, contact and privacy. All external links use HTTPS. The source files are intended to be directly deployable without a build step. If the AI tool generates a different structure, the implementation and this document must be reconciled before release.

## Navigation

Section links use stable HTML anchors and do not reload the page. The language selector remains visible in the header; on small screens controls wrap instead of overflowing. If a collapsible mobile menu is introduced, its button must have `data-testid="menu"` and appropriate accessible state. Keyboard users can reach all links and controls, with a visible focus indicator. The page should have no horizontal scrolling at a 375 px viewport. Motion is optional and respects reduced-motion preferences.

## Language switching

The default page language is English (`en`). The language controls use `data-testid="lang-kk"`, `data-testid="lang-ru"` and `data-testid="lang-en"`. Selecting a language retrieves matching strings from the translation dictionary, updates essential visible content, navigation labels, buttons, accessible labels and page metadata, sets `document.documentElement.lang` to `kk`, `ru` or `en`, and updates the selected control state. The current section and scroll position should be preserved. The display name is Едіге in Kazakh, Едиге in Russian and Yedige in English. Language content follows `docs/02_content_privacy.md` and requires student verification. UTF-8 is used throughout.

## Visual identity and interaction

| Color | HEX | Intended use |
|---|---|---|
| Sage beige | `#C6C3B2` | Secondary surfaces |
| Soft lavender | `#CFCAE0` | Light cards and dark-theme text accents |
| Lavender purple | `#9576C2` | Decorative accents and borders |
| Deep violet | `#482C77` | Primary controls and light-theme headings |
| Muted plum | `#705578` | Secondary accents |
| Warm off-white | `#F8F7F3` | Default page background |
| Dark ink | `#30233C` | Light-theme body text |
| Dark plum | `#21192E` | Dark-theme background |
| Pale lavender | `#E7E1F1` | Dark-theme body text |

Light Lavender is the default. Dark Lavender is optional and changes CSS custom properties without changing content or navigation. The theme button uses an accessible translated label and state; it remains visible on narrow screens. Its planned marker is `data-testid="theme-toggle"` (an additional project marker, not a course requirement). Colors are chosen for the intended hierarchy; actual contrast must be checked in both themes before release. Decorative lavender is not used for small low-contrast text.

Cards may have a subtle hover elevation, and sections may fade in on scroll. Language and theme updates may use brief transitions without hiding essential content. Reduced-motion preferences disable nonessential movement and smooth scrolling. Content remains available without scroll animation. The geometry and icons are original SVG/CSS elements; no private photo or external font download is planned. The wireframes are colored layout sketches, not screenshots of a completed website.

## Storage

Content is stored in static source files. The selected language and theme are held in memory for the current page session; the page defaults to English and Light Lavender after a full reload. No cookies, local storage, visitor tracking or database is required. No visitor personal information is collected by application features. The hosting provider and external services may have their own privacy practices. Credentials are kept outside the repository.

## Design decisions and trade-offs

| Decision | Benefits | Trade-offs |
|---|---|---|
| Static HTML, CSS and JavaScript instead of a full application framework | Simple deployment, few dependencies, easy source inspection | More manual organization as functionality grows |
| Single-page layout with anchored navigation | Simple navigation and consistent language switching | Long pages require careful section hierarchy and mobile layout |
| Central translation dictionary instead of three separate HTML pages | Less duplicated markup and easier translation consistency | Every translation key and dynamic update must be verified; JavaScript is required for switching |
| No authentication, database or contact form | Smaller attack surface and no application collection of visitor data | No private content or direct on-site messaging |
| Session-only language and theme selection instead of persistent browser storage | Minimal privacy impact and simpler behavior | Preferences reset after a full reload |
| Two themes using CSS custom properties | Consistent visual identity and visitor choice | More contrast and interaction testing is required |
| Subtle optional animation with reduced-motion support | Visual feedback without essential content depending on motion | Additional CSS and accessibility checks |

## Reused components

The proposed design uses standard HTML elements, CSS and browser JavaScript APIs, system fonts and original layout elements. No external images, logos, icon libraries or UI frameworks are planned. Actual dependencies and reused assets must be inspected and recorded in `LICENSES.md` after implementation.

## Verification plan

The design supports FR-01 to FR-09 and NFR-01 to NFR-08. Acceptance criteria AC-01 to AC-09 will be linked to executed tests in `docs/tests.csv`. Planned checks include all language versions, section navigation, mobile layout, keyboard accessibility, theme switching, contrast and reduced-motion behavior, valid links, privacy, HTTPS and deployed-site behavior. These are planned checks, not completed tests.
