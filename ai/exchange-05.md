---
id: 5
date: 2026-12-06
tool: ChatGPT
model: GPT-6.2
stage: refactoring
---

## Prompt summary

Review the existing JavaScript source code and
identify maintainability improvements without
changing the website functionality or design.

## Exact prompt

(base) edige@Mac tsis01-24B030975 % wc -l src/index.html src/styles.css src/app.js src/translations.js

     344 src/index.html

     909 src/styles.css

     198 src/app.js

     369 src/translations.js

    1820 total

(base) edige@Mac tsis01-24B030975 % cat src/app.js

import { translations } from "./translations.js";

const html = document.documentElement;

const LANGUAGES = ["kk", "ru", "en"];

const DEFAULT_LANG = "en";

const THEMES = ["light", "dark"];

let currentLang = DEFAULT_LANG;

let currentTheme = "light";

/* ---------- Language ---------- */

function setText(el, value) {

  if (el && typeof value === "string") {

    el.textContent = value;

  }

}

function lookup(lang, path) {

  return path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), translations[lang]);

}

function applyLanguage(lang) {

  if (!LANGUAGES.includes(lang)) {

    lang = DEFAULT_LANG;

  }

  currentLang = lang;

  html.lang = lang;

  html.dir = "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {

    setText(el, lookup(lang, el.getAttribute("data-i18n")));

  });

  document.querySelectorAll("[data-i18n-title]").forEach((el) => {

    const value = lookup(lang, el.getAttribute("data-i18n-title"));

    if (typeof value === "string") {

      el.textContent = value;

      document.title = value;

    }

  });

  document.querySelectorAll("[data-i18n-description]").forEach((el) => {

    const value = lookup(lang, el.getAttribute("data-i18n-description"));

    if (typeof value === "string") {

      el.setAttribute("content", value);

    }

  });

  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {

    const value = lookup(lang, el.getAttribute("data-i18n-aria"));

    if (typeof value === "string") {

      el.setAttribute("aria-label", value);

    }

  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {

    btn.setAttribute("aria-pressed", btn.dataset.lang === lang ? "true" : "false");

  });

  applyThemeLabel();

  updateMenuLabel();

}

function setLanguage(lang) {

  const activeSection = getCurrentSection();

  applyLanguage(lang);

  if (activeSection) {

    activeSection.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });

  }

}

function prefersReducedMotion() {

  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;

}

function getCurrentSection() {

  const sections = Array.from(document.querySelectorAll("main section[id]"));

  const scrollPos = window.scrollY + 140;

  let current = sections[0];

  for (const section of sections) {

    if (section.offsetTop <= scrollPos) {

      current = section;

    }

  }

  return current;

}

/* ---------- Theme ---------- */

function applyThemeLabel() {

  const toggle = document.querySelector('[data-testid="theme-toggle"]');

  if (!toggle) return;

  const isDark = currentTheme === "dark";

  toggle.setAttribute("aria-pressed", isDark ? "true" : "false");

  const key = isDark ? "header.themeDark" : "header.themeLight";

  const label = toggle.querySelector(".theme-btn-label");

  const text = lookup(currentLang, key);

  setText(label, text);

  toggle.setAttribute("aria-label", text);

  toggle.title = text;

}

function applyTheme(theme) {

  if (!THEMES.includes(theme)) {

    theme = "light";

  }

  currentTheme = theme;

  html.setAttribute("data-theme", theme);

  applyThemeLabel();

}

/* ---------- Mobile menu ---------- */

function updateMenuLabel() {

  const menu = document.querySelector('[data-testid="menu"]');

  if (!menu) return;

  const key = menu.getAttribute("aria-expanded") === "true" ? "header.menuClose" : "header.menuOpen";

  menu.setAttribute("aria-label", lookup(currentLang, key));

}

function setupMobileMenu() {

  const menuBtn = document.querySelector('[data-testid="menu"]');

  const nav = document.getElementById("site-nav");

  if (!menuBtn || !nav) return;

  const closeMenu = () => {

    menuBtn.setAttribute("aria-expanded", "false");

    nav.classList.remove("is-open");

    updateMenuLabel();

  };

  menuBtn.addEventListener("click", () => {

    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

    menuBtn.setAttribute("aria-expanded", isOpen ? "false" : "true");

    nav.classList.toggle("is-open", !isOpen);

    updateMenuLabel();

  });

  nav.addEventListener("click", (event) => {

    if (event.target.closest("a")) {

      closeMenu();

    }

  });

  document.addEventListener("keydown", (event) => {

    if (event.key === "Escape") {

      closeMenu();

    }

  });

}

/* ---------- Reveal on scroll ---------- */

function setupReveal() {

  const items = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || prefersReducedMotion()) return;

  html.classList.add("reveal-enabled");

  const observer = new IntersectionObserver(

    (entries) => {

      entries.forEach((entry) => {

        if (entry.isIntersecting) {

          entry.target.classList.add("is-visible");

        } else if (entry.rootBounds && entry.boundingClientRect.top >= entry.rootBounds.bottom) {

          entry.target.classList.remove("is-visible");

        }

      });

    },

    { threshold: 0 }

  );

  items.forEach((el) => observer.observe(el));

}

/* ---------- Init ---------- */

function init() {

  document.querySelector(".lang-switch")?.addEventListener("click", (event) => {

    const btn = event.target.closest(".lang-btn");

    if (btn && btn.dataset.lang !== currentLang) {

      setLanguage(btn.dataset.lang);

    }

  });

  document.querySelector('[data-testid="theme-toggle"]')?.addEventListener("click", () => {

    applyTheme(currentTheme === "dark" ? "light" : "dark");

  });

  applyLanguage(DEFAULT_LANG);

  applyTheme("light");

  setupMobileMenu();

  setupReveal();

}

if (document.readyState === "loading") {

  document.addEventListener("DOMContentLoaded", init);

} else {

  init();

}

## Complete response

Посмотрел весь `app.js`. Код уже достаточно хорошо организован: функции разделены по назначению, переводы вынесены в отдельный файл, используются проверки допустимых языков и тем.

Переписывать весь сайт не нужно.

# **Шаг 24.1. Refactoring Analysis**

Общий размер исходного кода:

**styles.css**

909 строк

**translations.js**

369 строк

**index.html**

344 строк

**app.js**

198 строк

**Всего**

**1820 строк**

## **Что можно улучшить в&#x20;**`app.js`

| Проблема                                                      | Предлагаемое решение                             |
| ------------------------------------------------------------- | ------------------------------------------------ |
| Повторяющийся код обработки переводов                         | Создать общую функцию `translateElements()`      |
| Дублирование логики открытия и закрытия мобильного меню       | Создать общую функцию управления состоянием меню |
| Повторение значения `"light"`                                 | Ввести константу `DEFAULT_THEME`                 |
| Фиксированное значение `140` при определении текущего раздела | Вынести в именованную константу                  |

Это не критические ошибки, а возможности улучшения поддерживаемости кода.

# **Шаг 25. Refactoring Implementation**

Начнём с самого заметного дублирования — обработки переводов.

## **25.1. Как изменится структура**

До рефакторинга

**applyLanguage()**

Перевод текста

Отдельный цикл

Перевод title

Отдельный цикл

Перевод description

Отдельный цикл

Перевод aria-label

Отдельный цикл

После рефакторинга

**applyLanguage()**

**translateElements()**

Общая логика поиска и обработки переводов

Text

Title

Meta

ARIA

Функциональность останется прежней, но повторяющаяся логика будет находиться в одном месте.

## **25.2. Вносим изменения**

Вставь в Terminal:

```
python3 - <<'PY'
from pathlib import Path

p = Path("src/app.js")
js = p.read_text(encoding="utf-8")

helper = '''function translateElements(lang, attribute, update) {
  document.querySelectorAll(`[${attribute}]`).forEach((el) => {
    const value = lookup(lang, el.getAttribute(attribute));
    if (typeof value === "string") {
      update(el, value);
    }
  });
}

'''

anchor = "function applyLanguage(lang) {"

assert js.count(anchor) == 1
assert "function translateElements(" not in js

js = js.replace(anchor, helper + anchor, 1)

start = js.index('  document.querySelectorAll("[data-i18n]")')
end = js.index('  document.querySelectorAll(".lang-btn")', start)

replacement = '''  translateElements(lang, "data-i18n", setText);

  translateElements(lang, "data-i18n-title", (el, value) => {
    el.textContent = value;
    document.title = value;
  });

  translateElements(lang, "data-i18n-description", (el, value) => {
    el.setAttribute("content", value);
  });

  translateElements(lang, "data-i18n-aria", (el, value) => {
    el.setAttribute("aria-label", value);
  });

'''

js = js[:start] + replacement + js[end:]

p.write_text(js, encoding="utf-8")
print("Translation refactoring completed.")
PY
```

## **25.3. Проверяем изменения**

```
git --no-pager diff -- src/app.js
```

Затем:

```
wc -l src/app.js
```

Пришли результаты этих двух команд.

Мы пока изменяем только механизм обработки переводов. Дизайн, анимации, мобильное меню, безопасность и пользовательский контент не затрагиваем. Сохранение прежнего поведения подтвердим отдельным Regression Testing.

## Output used

- Reusable translateElements function.
- Centralized mobile menu state management.
- Named constants for the default theme and
  section scroll offset.

## Problems found

- Repeated translation processing logic.
- Duplicated mobile menu state updates.
- Repeated default theme value.
- Unnamed numeric scroll offset.

## Changes made

Introduced translateElements() to centralize
translation lookup and DOM updates.

Introduced setMenuOpen() to centralize mobile
menu state management.

Introduced DEFAULT_THEME and
SECTION_SCROLL_OFFSET constants.

The app.js file contained 198 lines before
and 198 lines after the complete refactoring.

The visual design and website functionality
were preserved within the tested scope.

## Verification sources

- src/app.js
- docs/automated_checks.js
- docs/04_testing.md
- docs/evidence/50_refactoring_automated_tests.png
- docs/evidence/51_refactoring_mobile_menu.png

Automated regression testing: 17/17 PASS.
Manual regression testing: 10/10 PASS.
No regressions detected within the tested scope.
