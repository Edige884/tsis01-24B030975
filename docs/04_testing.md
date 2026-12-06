# Testing, security and quality

## Automated checks

## Manual user testing

## Defects and corrections

## HTTPS, input validation, secrets, authentication, failure handling, backup


## Initial prototype defect log

### BUG-01 - Inconsistent header layout across languages

Date: 2026-12-06

Environment: Safari, macOS, local website.

Expected result:
Language and theme controls remain consistently
positioned when switching between KK, RU and EN.

Actual result:
In Kazakh and Russian, the controls wrap onto a
second row and move to the left. The English
version retains a single-row header.

Result: FAIL

Severity: Medium

Root cause:
The header uses a constrained flex container with
flex-wrap enabled. Longer translated navigation
labels cause the controls to move to another row.

Evidence:
- docs/evidence/15_header_bug_kk.png
- docs/evidence/16_header_bug_ru.png
- docs/evidence/17_header_reference_en.png

Status: Open. Correction and regression testing required.

### IMP-04 - Repeatable scroll reveal animations

Date: 2026-12-06
Environment: Safari, macOS, local website.

Expected result:
Reveal animations replay when the visitor scrolls
back up and subsequently returns to a section.

Actual result:
Elements animate only during their first appearance.

Root cause:
The IntersectionObserver stops observing elements
after their initial appearance.

Proposed improvement:
Continue observing reveal elements and reset their
animation state when they leave the viewport below.
Preserve reduced-motion accessibility.

Status: Open. Implementation and regression testing required.

## Debugging and regression testing

Date: 2026-12-06
Environment: macOS, Safari, local HTTP server.
Tester: Student.

### BUG-01 - Header layout correction

Correction:
The header layout was updated to maintain consistent
positioning of language and theme controls across
Kazakh, Russian and English.

Actual result:
The student verified the corrected layout in all
three language versions.

Result: PASS
Status: Closed.

Evidence:
- docs/evidence/19_header_fixed_kk.png
- docs/evidence/20_header_fixed_ru.png
- docs/evidence/21_header_fixed_en.png

### IMP-04 - Repeatable scroll animations

Correction:
The scroll reveal mechanism was updated to allow
animations to replay when the visitor returns to
previously viewed content.

Actual result:
The student confirmed that animations replay during
repeated downward scrolling.

Result: PASS
Status: Completed.

Verification method: Manual scrolling test.

### Theme regression check

The light and dark theme functionality was checked
after the navigation and animation corrections.

Result: PASS

Evidence:
- docs/evidence/22_dark_theme_fixed.png

Further mobile, accessibility, browser compatibility
and deployed-site testing will be documented separately.

## T5 - Three-language experience

Date: 2026-12-06
Environment: Safari, macOS, localhost.
Tester: Student.

| Verification | Expected result | Actual result | Status |
|---|---|---|---|
| Kazakh language | Complete Kazakh content | Kazakh content displayed | PASS |
| Russian language | Complete Russian content | Russian content displayed | PASS |
| English language | Complete English content | English content displayed | PASS |
| HTML lang attribute | kk, ru, en | Correct value for each language | PASS |
| Page title | Localized page title | Title changes with language | PASS |
| Character encoding | Correct Cyrillic and Kazakh characters | Characters displayed correctly | PASS |
| Navigation and buttons | Localized interface | Interface translated | PASS |
| Section preservation | Current section remains visible | Projects section preserved | PASS |
| Header consistency | Controls remain on the right | Consistent layout across languages | PASS |

The multilingual interface was manually reviewed.
Language attributes and page titles were checked
using the Safari JavaScript Console.

Evidence:
- docs/evidence/23_translation_kk.png
- docs/evidence/24_translation_ru.png
- docs/evidence/25_translation_en.png
- docs/evidence/26_language_section_preserved.png

Deployed-site language verification will be performed
after deployment to InfinityFree.
