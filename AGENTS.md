# Agent instructions

## Project scope

Maintain a static multilingual personal portfolio
website for Software Engineering TSIS #01.

Preserve the approved Lavender Minimalism design,
existing requirements and privacy boundaries.

## Architecture

- src/index.html: semantic HTML and content structure.
- src/styles.css: layout, themes and responsive design.
- src/app.js: application behavior and interactions.
- src/translations.js: multilingual content.
- docs/requirements.csv: requirements baseline.
- docs/tests.csv: executed test records.
- docs/automated_checks.js: reusable browser checks.

## Commands

Start the local development server:

```bash
python3 -m http.server 8000 --directory src
```

Inspect repository changes:

```bash
git status --short
git diff --check
git diff --stat
```

Copy the automated browser test script on macOS:

```bash
pbcopy < docs/automated_checks.js
```

Execute the script in the browser Console
at a 375px viewport width.

## Coding conventions

- Use semantic HTML5.
- Keep CSS and JavaScript organized by responsibility.
- Keep translations separate from presentation.
- Prefer reusable functions over duplicated logic.
- Use meaningful names and named constants.
- Preserve UTF-8 encoding and LF line endings.
- Avoid unnecessary dependencies.
- Do not modify unrelated functionality.

## Functional constraints

- Support Kazakh, Russian and English.
- Preserve all eight mandatory content sections.
- Keep language and theme controls accessible.
- Preserve current section during language switching.
- Respect reduced-motion preferences.
- Preserve responsive behavior at 375px width.

## Required grading markers

Language controls:

- data-testid="lang-kk"
- data-testid="lang-ru"
- data-testid="lang-en"

Mobile navigation:

- data-testid="menu"

Required data-section values:

- intro
- education
- subjects
- activities
- projects
- plans
- contact
- privacy

Additional project marker:

- data-testid="theme-toggle"

## Security and privacy

- Never expose credentials or private information.
- Use HTTPS for public website URLs and external links.
- Do not introduce analytics or visitor tracking.
- Do not introduce authentication or databases
  without an approved scope change.
- Do not add persistent browser storage without
  reviewing the documented architectural decisions.
- Review external assets and licensing.

## Acceptance criteria

Follow AC-01 through AC-09 in docs/requirements.csv.

Verify relevant requirements after every significant
change and perform regression testing before release.

## AI workflow

- Read requirements and relevant source files first.
- Explain proposed changes and their trade-offs.
- Verify important AI-generated recommendations.
- Preserve original prompts and complete responses.
- Record accepted, corrected and rejected suggestions.
- Never fabricate test results or teacher approval.
- Document unresolved issues and limitations honestly.

## Git workflow

- Use small, meaningful commits.
- Review staged changes before committing.
- Preserve development evidence.
- Do not commit secrets or unnecessary personal data.
- Create the v1.0 tag only after final verification.
