---
id: 3
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: testing
---

## Prompt summary

Review the mobile responsiveness test results
and investigate the viewport width discrepancy.

## Exact prompt

норм?

[The original prompt included a screenshot of Safari
Responsive Design Mode configured to 375x812, with
the JavaScript Console reporting a width of 441px.]

## Complete response

Почти правильно, но заметил один важный момент. В Safari установлено разрешение **375 × 812**, однако Console показывает ширину **441px**.

| Параметр | Результат | Статус |
|---|---|---|
| viewportWidth | 441 | Нужно 375 |
| documentWidth | 441 | Нужно проверить |
| horizontalOverflow | false | PASS |
| currentLanguage | en | PASS |
| sections | 8 | PASS |

Пока нельзя считать проверку на 375px успешно пройденной.

## Что делать

**1.** Нажми `Command + 0`, чтобы сбросить масштаб страницы.

**2.** Обнови сайт через `Command + Option + R`.

**3.** Вставь в Console следующую команду:

```javascript
console.table({
  screenWidth: screen.width,
  viewportWidth: window.innerWidth,
  clientWidth: document.documentElement.clientWidth,
  documentWidth: document.documentElement.scrollWidth,
  visualWidth: window.visualViewport.width,
  viewportMeta: document.querySelector('meta[name="viewport"]')?.content
});
```

Она поможет определить, почему фактическая ширина отличается от установленной.

**СКРИНШОТ:** пока не сохраняй под названием `33_mobile_overflow_test.png`.

Пришли результат новой команды. Проверим, связано ли это с настройками Safari или с адаптивностью самого сайта.

## Output used

The diagnostic JavaScript command was executed
in the Safari Console to verify the actual viewport
and document dimensions.

## Problems found

The configured responsive viewport was 375 pixels,
but the initial JavaScript measurement returned
441 pixels.

The initial test could not be accepted as valid
evidence of responsiveness at 375 pixels.

## Changes made

Reset the browser zoom and refreshed the page.

Repeated the diagnostic check and confirmed
that the viewport, client, document and visual
widths were all 375 pixels.

No website source code changes were required
for this viewport measurement discrepancy.

Subsequent automated testing confirmed that
all three language versions passed the
375px horizontal overflow checks.

## Verification sources

- docs/evidence/33_mobile_overflow_test.png
- docs/evidence/42_automated_tests.png
- docs/automated_checks.js
- docs/tests.csv
- docs/04_testing.md
