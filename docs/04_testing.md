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
