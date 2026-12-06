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

### BUG-05 - Russian mobile hero buttons break layout at 375px

Date: 2026-12-06
Environment: Safari Responsive Design Mode, 375x812, localhost.

Expected result:
Hero action buttons should remain aligned and readable
on the mobile layout in all three languages.

Actual result:
In the Russian version, the hero buttons shift and the
layout becomes inconsistent. Kazakh and English remain
visually correct at the same width.

Status: FAIL

Severity: Medium

Possible cause:
Russian button labels are longer and exceed the space
available in the mobile hero actions container.

Evidence:
- docs/evidence/27_mobile_ru_buttons_bug.png
- docs/evidence/28_mobile_kk_reference.png
- docs/evidence/29_mobile_en_reference.png

### BUG-05 - Correction and regression testing

Date: 2026-12-06
Environment: Safari, macOS, 375x812 viewport.

Correction:
Replaced the mobile hero actions layout with a
two-column CSS grid and shortened the Russian
project button label.

Actual result:
Both buttons are aligned in a single row.
Kazakh and English layouts remain functional.
No horizontal overflow was detected after correction.

Result: PASS
Status: Closed.

Evidence:
- docs/evidence/34_mobile_ru_fixed.png

## Mobile responsiveness testing

Date: 2026-12-06
Environment: Safari Responsive Design Mode, macOS.
Viewport: 375x812 pixels.

All three language versions were tested.
No horizontal overflow was detected.
The Russian hero button layout defect (BUG-05)
was corrected and successfully retested.

Evidence:
- docs/evidence/33_mobile_overflow_test.png
- docs/evidence/34_mobile_ru_fixed.png

## Accessibility testing

Keyboard navigation was tested in Google Chrome.
Interactive elements were reachable using Tab.

The semantic HTML inspection returned:
- Main elements: 1
- H1 elements: 1
- Navigation elements: 1
- Images without alt attributes: 0
- Buttons without labels: 0
- Character encoding: UTF-8
- Localized accessible button labels: present

Reduced-motion support was verified using
Chrome DevTools emulation.

Animations were disabled while content
remained visible and accessible.

Evidence:
- docs/evidence/35_keyboard_accessibility.png
- docs/evidence/36_accessibility_console.png
- docs/evidence/37_reduced_motion.png

## Browser compatibility

Browsers: Safari and Google Chrome on macOS.

Evidence:
- docs/evidence/38_browser_safari.png
- docs/evidence/39_browser_chrome.png

## Security and privacy

The browser security inspection returned:
- Forms: 0
- Password inputs: 0
- External HTTP links: 0
- Insecure resources: 0
- External HTTPS scripts: 0
- Local storage items: 0
- Session storage items: 0

Existing analytics cookies were initially detected
in the regular localhost browser session.

The check was repeated in a private Safari session.
No JavaScript-accessible cookies were detected.

The source security scan inspected five files.
All four pattern-based security checks passed:
- GitHub tokens
- Private keys
- Hardcoded credentials
- Insecure resources

The student also reviewed public content against
the project's privacy classification.

Evidence:
- docs/evidence/40_security_console.png
- docs/evidence/41_security_source_check.png

## Automated testing

Script: docs/automated_checks.js
Environment: Safari, localhost, 375px viewport.

Total automated checks: 17
Passed: 17
Failed: 0

Evidence:
- docs/evidence/42_automated_tests.png

## Requirements traceability summary

Source: docs/tests.csv

Recorded test cases: 22
PASS: 21
FAIL: 1
Acceptance criteria mapped: 9 of 9

The failed test represents the original BUG-05.
A separate regression test confirms its correction.

Evidence:
- docs/evidence/43_test_traceability.png

## Remaining verification

- Independent user testing after InfinityFree deployment.
- Public HTTPS website testing after deployment.
- Complete Git history security inspection.
- Quantitative color contrast verification.
- Graceful failure and asset loading verification.

The current checks are not a complete security
or accessibility audit.


## BUG-06 — Dark theme text contrast

Date: 2026-12-06
Severity: Medium
Status: Resolved

Problem:
The Lighthouse dark theme snapshot returned
23 of 24 successful accessibility checks.
The eyebrow text used a low-contrast plum color.

Root cause:
The eyebrow CSS class used the same text color
in both light and dark themes.

Correction:
Added a dark-theme-specific eyebrow rule
using the existing soft-lavender color variable.
The rule was placed near the original eyebrow
definition after the first correction did not apply.

Verification:
The light theme Navigation audit scored 100/100.
The initial dark theme Snapshot passed 23/24 checks.
The corrected dark theme passed 24/24 checks,
as confirmed by the student.

Evidence:
- docs/evidence/44_accessibility_lighthouse_light.png
- docs/evidence/45_accessibility_lighthouse_dark.png
- docs/evidence/46_accessibility_lighthouse_dark_fixed.png

Limitation:
Lighthouse does not establish full WCAG compliance.
The exact cause of the initially unapplied CSS
override was not conclusively identified.


## Asset loading verification

Date: 2026-12-06
Environment: Google Chrome, localhost.

All four required website resources returned
HTTP status 200:
- index.html
- styles.css
- app.js
- translations.js

Total transferred data: 71.9 kB.
No failed resource requests were observed.

Result: PASS

Evidence:
- docs/evidence/48_asset_loading.png

## Graceful failure verification

JavaScript was disabled using Chrome DevTools.

The main content and CSS styling remained visible.
Standard links remained accessible according to
the student's manual verification.

Language switching, theme switching and other
JavaScript-dependent features require JavaScript.

Result: PASS for basic static content availability.

Evidence:
- docs/evidence/49_javascript_disabled.png


## Git history security verification

Date: 2026-12-06

The available local Git history was scanned
for common credential patterns.

Results:
- GitHub tokens: PASS
- Private keys: PASS
- Hardcoded credentials: PASS
- AWS access keys: PASS

No matching credential patterns were detected.

This pattern-based scan does not guarantee
the absence of every possible secret.

Result: PASS

Evidence:
- docs/evidence/47_git_history_security.png


## Updated local testing summary

Recorded test cases: 28
PASS: 26
FAIL: 2
Acceptance criteria covered: 9/9

The two historical failures represent BUG-05
and BUG-06. Both defects were corrected
and successfully retested.

Remaining verification:
- Independent user testing after deployment.
- Public HTTPS website testing.
- Final release verification.

## T7 — Post-refactoring regression testing

Date: 2026-12-06

Refactoring changes:
- Introduced a reusable translateElements function.
- Centralized mobile menu state management.
- Introduced DEFAULT_THEME constant.
- Introduced SECTION_SCROLL_OFFSET constant.

Automated regression testing:
- Total checks: 17
- PASS: 17
- FAIL: 0

Student-reported manual regression testing:
- Three-language switching: PASS
- Localized content and controls: PASS
- Current section preservation: PASS
- Theme switching: PASS
- Language preservation: PASS
- Mobile menu opening and closing: PASS
- Menu navigation: PASS
- Escape key behavior: PASS
- Repeated scroll animations: PASS
- Console error inspection: PASS

No regressions were detected within the tested scope.

Evidence:
- docs/evidence/50_refactoring_automated_tests.png
- docs/evidence/51_refactoring_mobile_menu.png


## T7 — Post-review verification

Date: 2026-12-06

The student implemented and verified three accepted
AI recommendations and one corrected recommendation.

One recommendation concerning persistent browser
storage was rejected with documented justification.

Verification results:
- Post-refactoring automated tests: 17/17 PASS.
- Post-refactoring manual tests: 10/10 PASS.
- Keyboard focus restoration: PASS.
- Dark theme tag contrast: PASS.
- Lighthouse dark theme snapshot: 24/24.
- Post-review automated regression: 17/17 PASS.

Updated test record summary:
- Total records: 32.
- PASS: 30.
- Historical FAIL: 2.
- Acceptance criteria coverage: 9/9.

Both historical defects were corrected and retested.

Evidence:
- docs/evidence/50_refactoring_automated_tests.png
- docs/evidence/51_refactoring_mobile_menu.png
- docs/evidence/52_keyboard_focus_fixed.png
- docs/evidence/53_dark_tag_contrast_fixed.png
- docs/evidence/54_post_review_regression.png

Remaining verification:
- Independent user testing.
- Public HTTPS website testing.
- Final release verification.

## Independent user testing

Date: 2026-12-06
Tester: Independent user 01 (anonymous)
Device: iPhone 15
Browser: Mobile Safari
Environment: Public InfinityFree HTTPS website

| Test | Result |
|---|---|
| Public website availability | PASS |
| Three-language switching (KK, RU, EN) | PASS |
| Navigation across all eight sections | PASS |
| Light and dark theme switching | PASS |
| Mobile menu functionality | PASS |
| GitHub profile link | PASS |
| Navigation usability and text readability | PASS |

### Results

- Total checks: 7
- Passed: 7
- Failed: 0
- Defects reported: 0

### User feedback

The independent tester provided positive feedback
on the website's responsive design and adaptation
to mobile devices.

The tester appreciated the availability of both
light and dark themes, the clear portfolio structure,
concise content and inclusion of relevant information.

The animations were described as visually pleasant,
and the selected color palette was positively received.

This feedback is an English paraphrase of the
original verbal feedback reported by the student.

### Conclusion

The independent user testing confirmed that the
deployed website was functional and convenient
to use on the tested mobile device.

No additional defects or requests for changes
were reported.

Evidence:
- docs/evidence/61_independent_user_testing.png

The tester's personal information was omitted
to respect privacy.

## Final deployed website testing

Date: 2026-12-06
Environment: Public InfinityFree HTTPS website.

- HTTPS verification: PASS.
- Automated regression: 17/17 PASS.
- Manual deployment testing: 10/10 PASS.
- Independent user testing: 7/7 PASS.
- Static resource loading: 4/4 PASS.

Final test record summary:
- Total records: 37.
- PASS: 35.
- Historical FAIL: 2.
- Acceptance criteria coverage: 9/9.

Both historical failures were corrected and retested.

No new defects were reported during deployment testing.
The results apply to the documented test environments
and do not establish complete security or WCAG compliance.

Source files are backed up in the Git repository.
No application authentication or input forms are implemented.
