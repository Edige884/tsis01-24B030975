import { translations } from "./translations.js";

const html = document.documentElement;
const LANGUAGES = ["kk", "ru", "en"];
const DEFAULT_LANG = "en";
const THEMES = ["light", "dark"];
const DEFAULT_THEME = "light";
const SECTION_SCROLL_OFFSET = 140;

let currentLang = DEFAULT_LANG;
let currentTheme = DEFAULT_THEME;

/* ---------- Language ---------- */

function setText(el, value) {
  if (el && typeof value === "string") {
    el.textContent = value;
  }
}

function lookup(lang, path) {
  return path.split(".").reduce((obj, key) => (obj ? obj[key] : undefined), translations[lang]);
}

function translateElements(lang, attribute, update) {
  document.querySelectorAll(`[${attribute}]`).forEach((el) => {
    const value = lookup(lang, el.getAttribute(attribute));
    if (typeof value === "string") {
      update(el, value);
    }
  });
}

function applyLanguage(lang) {
  if (!LANGUAGES.includes(lang)) {
    lang = DEFAULT_LANG;
  }
  currentLang = lang;
  html.lang = lang;
  html.dir = "ltr";

  translateElements(lang, "data-i18n", setText);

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
  const scrollPos = window.scrollY + SECTION_SCROLL_OFFSET;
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
    theme = DEFAULT_THEME;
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

  const setMenuOpen = (isOpen) => {
    menuBtn.setAttribute("aria-expanded", String(isOpen));
    nav.classList.toggle("is-open", isOpen);
    updateMenuLabel();
  };

  const closeMenu = () => setMenuOpen(false);

  menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setMenuOpen(!isOpen);
  });

  nav.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      closeMenu();
    }
  });

  document.addEventListener("keydown", (event) => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isOpen) {
      closeMenu();
      menuBtn.focus();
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
  applyTheme(DEFAULT_THEME);
  setupMobileMenu();
  setupReveal();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
