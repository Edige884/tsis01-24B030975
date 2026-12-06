# AI workflow and agentic code review

Date: 2026-12-06
Tool: ChatGPT
Model: GPT-6.2
Implementation platform: Bolt.new

## AI workflow

AI assistance was used throughout the project
development lifecycle:

- Exchange 01: Requirements planning.
- Exchange 02: Initial implementation.
- Exchange 03: Testing.
- Exchange 04: Debugging.
- Exchange 05: Refactoring.
- Exchange 06: Agentic code review.

The interaction records are stored in the ai/
directory.

## Context engineering

The AI review was supplied with 14 project files,
including the requirements baseline, architecture,
privacy documentation, repository instructions,
test records, automated checks and website source.

The review focused on:

- Requirements and acceptance criteria.
- Security and privacy.
- Accessibility.
- Code quality and maintainability.

The existing design, three-language functionality,
privacy boundaries and deployment constraints
were preserved.

## Recommendation evaluation

| ID | Suggestion | Decision | Reason | Evidence (commit, file, test) |
|---|---|---|---|---|
| R-01 | Complete README.md and AGENTS.md | accepted | Improves documentation, reproducibility and context engineering | README.md; AGENTS.md |
| R-02 | Remove default Bolt.new social metadata | accepted | Removes unnecessary external preview references unrelated to the portfolio | src/index.html |
| R-03 | Restore keyboard focus after closing the mobile menu with Escape | accepted | Improves keyboard accessibility and prevents loss of navigation focus | src/app.js; docs/evidence/52_keyboard_focus_fixed.png |
| R-04 | Replace the muted plum color throughout the dark theme | corrected | Applied a targeted rule to non-accent tags instead of changing the entire visual palette | src/styles.css; docs/evidence/53_dark_tag_contrast_fixed.png |
| R-05 | Store language and theme preferences in localStorage | rejected | Persistent storage conflicts with the documented session-only architecture and is not required by the acceptance criteria | docs/03_design.md; src/app.js |

## Refactoring

The JavaScript implementation was improved by:

- Introducing a reusable translateElements function.
- Centralizing mobile menu state management.
- Introducing the DEFAULT_THEME constant.
- Introducing the SECTION_SCROLL_OFFSET constant.

The refactoring preserved the original functionality
within the tested scope and reduced duplicated logic.

The app.js file contained 198 lines before and
198 lines after the initial refactoring.

## Human verification

The student inspected the proposed code changes
and performed manual and automated verification.

Post-refactoring regression testing:
- Automated checks: 17/17 PASS.
- Manual checks: 10/10 PASS.

Post-review verification:
- R-03 keyboard focus restoration: PASS.
- R-04 dark theme Lighthouse snapshot: 24/24.
- Final automated regression checks: 17/17 PASS.

Evidence:
- docs/evidence/50_refactoring_automated_tests.png
- docs/evidence/51_refactoring_mobile_menu.png
- docs/evidence/52_keyboard_focus_fixed.png
- docs/evidence/53_dark_tag_contrast_fixed.png
- docs/evidence/54_post_review_regression.png

## Decision summary

Accepted recommendations: 3
Corrected recommendations: 1
Rejected recommendations: 1

## Remaining limitations

- Language and theme preferences reset after reload.
- Interactive mobile navigation requires JavaScript.
- Automated accessibility checks do not establish
  complete WCAG compliance.
- Independent user testing and public HTTPS website
  verification remain pending until deployment.

## Conclusion

AI assistance supported requirements engineering,
implementation, testing, debugging, refactoring
and code review.

The student evaluated recommendations instead of
accepting every AI-generated suggestion automatically.

Accepted and corrected changes were implemented
and verified within the documented testing scope.
The rejected recommendation was excluded to preserve
the existing architectural and privacy decisions.
