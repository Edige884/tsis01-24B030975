---
id: 6
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: review
---

## Prompt summary

Review the current portfolio implementation
against its requirements, security, accessibility
and maintainability criteria.

The review context included 14 project files,
covering source code, requirements, architecture,
privacy documentation and test results.

## Exact prompt

The student uploaded TSIS_Code_Review_Context.txt
in response to the AI request for project context.

## Complete response

Я полностью проверил `TSIS_Code_Review_Context.txt`: все 14 файлов, включая актуальный исходный код после рефакторинга, требования, документацию и результаты тестирования.

# **Шаг 28. Agentic Code Review**

## **28.1. Общий результат ревью**

**Requirements**

Основная функциональность реализована

**Security**

В исходном коде не обнаружено очевидных критических проблем

**Accessibility**

Требуются небольшие улучшения

**Maintainability**

Код организован хорошо, документацию нужно дополнить

Я дополнительно выполнил статические проверки предоставленного исходного кода.

| Проверка                                    | Результат |
| ------------------------------------------- | --------- |
| Обязательные разделы сайта                  | 8/8       |
| Ключи переводов KK                          | 95/95     |
| Ключи переводов RU                          | 95/95     |
| Ключи переводов EN                          | 95/95     |
| Отсутствующие ключи переводов               | 0         |
| Повторяющиеся HTML ID                       | 0         |
| Несуществующие внутренние якоря             | 0         |
| Синтаксические ошибки `app.js`              | 0         |
| Синтаксические ошибки `translations.js`     | 0         |
| Синтаксические ошибки `automated_checks.js` | 0         |

Это результаты реально выполненных статических проверок присланного кода. Новый браузерный аудит я не проводил.

## **28.2. Рекомендации AI**

### **R-01 — Дополнить README.md и AGENTS.md**

Priority: High · Maintainability

Обнаружил, что оба файла до сих пор практически пустые. В них присутствуют заголовки Scope, Commands, Conventions, Acceptance criteria и другие, но отсутствует основное содержание.&#x20;

TSIS_Code_Review_Context.txt



Это важно, поскольку преподаватель отдельно требует заполненные README.md и AGENTS.md.

**Рекомендация:** описать архитектуру проекта, команды запуска и тестирования, структуру репозитория и правила работы с исходным кодом.

Предлагаемое решение: **Accepted.**

### **R-02 — Удалить стандартные метаданные Bolt.new**

Priority: Medium · Requirements and Privacy

В `index.html` остались автоматически сгенерированные метаданные:

```
<meta property="og:image" content="https://bolt.new/static/og_default.png">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="https://bolt.new/static/og_default.png">
```

TSIS_Code_Review_Context.txt

При публикации ссылки в социальных сетях может отображаться стандартное изображение Bolt.new вместо нашего портфолио.

**Рекомендация:** удалить ненужные метаданные. Использование Bolt.new при разработке по-прежнему будет задокументировано в отчёте и AI Evidence.

Предлагаемое решение: **Accepted.**

### **R-03 — Улучшить клавиатурное управление мобильным меню**

Priority: Medium · Accessibility

Сейчас при нажатии Escape меню закрывается, но фокус клавиатуры не возвращается к кнопке меню.

Если пользователь находился внутри меню, он может потерять текущую позицию фокуса после его закрытия.

**Рекомендация:** при закрытии открытого меню через Escape возвращать фокус на кнопку меню.

Предлагаемое решение: **Accepted.**

### **R-04 — Улучшить контраст остальных маленьких надписей**

Priority: Medium · Accessibility

Мы исправили BUG-06 для `.eyebrow`, но класс `.tag` всё ещё использует `--muted-plum`.

В частности, это касается надписей `PREVIOUS EDUCATION` и `COMPLETED SUBJECT`.

COMPLETED SUBJECT

## **Data Mining**

Текущий вариант

# **1.68:1**

COMPLETED SUBJECT

## **Data Mining**

Предлагаемый вариант

# **6.79:1**

Расчётная контрастность на основе цветов из CSS. Не результат нового Lighthouse-аудита.

Первоначальная рекомендация — заменить `muted-plum` во всей тёмной теме.

Однако это также изменит некоторые декоративные элементы и нарушит исходную цветовую палитру.

**Скорректированная рекомендация:** изменить цвет исключительно для `.tag:not(.tag-accent)` в тёмной теме.

Предлагаемое решение: **Corrected.**

### **R-05 — Сохранять язык и тему через localStorage**

Priority: Low · User Experience

Можно было бы сохранять выбранный язык и тему после перезагрузки страницы через `localStorage`.

Однако мы специально выбрали архитектуру без постоянного хранения пользовательских настроек. Это решение уже описано в `03_design.md`.&#x20;

TSIS_Code_Review_Context.txt



Добавление хранилища потребует пересмотра архитектурных решений, документации и тестов.

**Рекомендация:** рассмотреть возможность сохранения настроек.

Предлагаемое решение: **Rejected.** Оставляем существующее поведение.

## **28.3. Дополнительное замечание**

При отключённом JavaScript на узких экранах мобильное меню может оставаться закрытым, поскольку его открытие зависит от JavaScript.

Основной контент при этом доступен, но перед финальной сдачей желательно улучшить резервную навигацию без JavaScript.

Это замечание пока не считается исправленным.

## **28.4. Сводка предложенных решений**

Accepted

# **3**

Corrected

# **1**

Rejected

# **1**

**R-01**

README.md и AGENTS.md

Accepted

**R-02**

Bolt.new metadata

Accepted

**R-03**

Keyboard focus

Accepted

**R-04**

Dark theme tag contrast

Corrected

**R-05**

Persistent localStorage

Rejected

Это предлагаемые решения. Окончательные решения и результаты проверки задокументируем после внесения изменений.

## Output used

- R-01: Improve README.md and AGENTS.md.
- R-02: Remove default Bolt.new social metadata.
- R-03: Restore keyboard focus when closing
  the mobile menu with Escape.
- R-04: Improve dark-theme tag contrast.
- R-05: Consider persistent language and theme
  preferences using localStorage.

## Problems found

- Incomplete repository documentation.
- Unnecessary default social metadata.
- Missing keyboard focus restoration.
- Insufficient contrast of secondary dark-theme tags.
- Potential conflict between persistent storage
  and the documented privacy-conscious architecture.

## Changes made

Accepted:
- R-01: Completed repository documentation.
- R-02: Removed unnecessary Bolt.new metadata.
- R-03: Implemented keyboard focus restoration.

Corrected:
- R-04: Applied a targeted dark-theme CSS rule
  instead of changing the entire color palette.

Rejected:
- R-05: Persistent localStorage was not introduced
  because it conflicts with the existing design decision.

## Verification sources

- README.md
- AGENTS.md
- src/index.html
- src/app.js
- src/styles.css
- docs/03_design.md
- docs/evidence/52_keyboard_focus_fixed.png
- docs/evidence/53_dark_tag_contrast_fixed.png
- docs/evidence/54_post_review_regression.png

Verification results:
- Keyboard focus restoration: PASS.
- Dark theme Lighthouse snapshot: 24/24.
- Post-review automated regression: 17/17 PASS.

Remaining limitation:
Mobile menu interaction requires JavaScript.

Independent user testing and public deployment
verification remain pending.
