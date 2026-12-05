---
id: 1
date: 2026-12-05
tool: ChatGPT
model: GPT-6.2
stage: planning
---
## Prompt summary
Review the proposed requirements baseline against the TSIS assignment and submission guide before implementation.

## Exact prompt
Review the requirements baseline for my TSIS #01 personal portfolio website. Check the 8 functional requirements, 7 non-functional requirements, 8 user stories, 8 acceptance criteria, privacy constraints and two Agile iterations against the assignment and submission guide. Identify missing requirements, inconsistencies and potential improvements before implementation.

## Complete response
# AI Planning

## Requirements baseline review

**Overall assessment: the requirements baseline meets the minimum numerical criteria, but several technical requirements should be clarified before implementation.**

| Criterion | Required | Proposed | Status |
|---|---:|---:|---|
| Functional Requirements | 8 | 8 | Pass |
| Non-Functional Requirements | 6 | 7 | Pass |
| User Stories | 6 | 8 | Pass |
| Acceptance Criteria | One per story | 8 | Pass |
| Agile Iterations | 2 | 2 | Pass |
| Privacy constraints | Required | Included | Pass |

The proposed static single-page architecture without authentication or a database is appropriate for the project scope.

### Identified issues and recommended corrections

| ID | Issue | Recommended improvement |
|---|---|---|
| R-01 | Language requirements are too general | Explicitly require translation of navigation, buttons, content and page metadata |
| R-02 | Automated grading markers are not explicitly documented | Include all required data-testid and data-section attributes |
| R-03 | Education requirements are insufficiently specific | Include KBTU, major and previous high school |
| R-04 | Technical quality criteria need clarification | Specify UTF-8, HTTPS, image alt text and 375px mobile viewport testing |
| R-05 | Privacy requirements need additional detail | Include asset licensing, truthful content and credential protection |
| R-06 | Testing traceability needs confirmation | Map every acceptance criterion to a test and execute at least 12 tests |

### Conclusion

The proposed requirements provide a suitable foundation for the multilingual portfolio website. The existing requirement IDs and two Agile iterations should be preserved. The identified improvements should be incorporated before implementation to ensure compliance with the assignment and automated grading criteria.

This review evaluates the proposed requirements from our conversation. Actual implementation, testing and deployment have not yet been verified.

## Output used
The planning review was used to improve the requirements baseline before implementation.

## Problems found
Language and grading-marker requirements were not fully explicit; the education criterion was too general; several technical and privacy checks required more precise wording.

## Changes made
- Clarified multilingual content requirements.
- Added mandatory automated grading markers.
- Specified required education information.
- Improved accessibility and responsive layout criteria.
- Clarified privacy, licensing and security requirements.
- Documented testing and traceability constraints.
- Preserved all requirement IDs and both iterations.

Updated files:
- docs/01_requirements.md
- docs/requirements.csv

## Verification sources
- Lesson 14 - Software Engineering - TSIS 01.pdf, slides 18–35 and 49–51.
- TSIS #01 Submission Guide 1.pdf, pages 1–4.
- Proposed docs/01_requirements.md and docs/requirements.csv contents in the conversation.
