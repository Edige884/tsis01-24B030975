(async () => {
  const results = [];

  const check = (test, passed) => {
    results.push({
      test,
      result: passed ? "PASS" : "FAIL"
    });
  };

  const sections = [
    "intro", "education", "subjects", "activities",
    "projects", "plans", "contact", "privacy"
  ];

  const languages = ["kk", "ru", "en"];
  const initialLanguage = document.documentElement.lang;
  const titles = [];

  const delay = () => new Promise(
    resolve => setTimeout(resolve, 150)
  );

  check("All 8 required sections", sections.every(
    s => document.querySelectorAll(
      `[data-section="${s}"]`
    ).length === 1
  ));

  check("Language button markers", languages.every(
    l => document.querySelectorAll(
      `[data-testid="lang-${l}"]`
    ).length === 1
  ));

  check("Mobile menu marker",
    !!document.querySelector('[data-testid="menu"]'));

  check("UTF-8 encoding",
    document.characterSet === "UTF-8");

  check("Viewport metadata",
    !!document.querySelector('meta[name="viewport"]'));

  check("Image alt attributes",
    document.querySelectorAll("img:not([alt])").length === 0);

  check("Internal navigation targets",
    [...document.querySelectorAll('a[href^="#"]')]
      .every(a => !!document.getElementById(
        a.getAttribute("href").slice(1)
      )));

  for (const lang of languages) {
    const button = document.querySelector(
      `[data-testid="lang-${lang}"]`
    );

    if (button) button.click();

    await delay();

    check(`Language switching: ${lang}`,
      document.documentElement.lang === lang);

    titles.push(document.title);

    check(`375px overflow: ${lang}`,
      window.innerWidth === 375 &&
      document.documentElement.scrollWidth <= 375);
  }

  check("Localized page titles",
    titles.every(t => t.trim()) &&
    new Set(titles).size === 3);

  document.querySelector(
    `[data-testid="lang-${initialLanguage}"]`
  )?.click();

  await delay();

  check("External HTTP links absent",
    document.querySelectorAll('a[href^="http:"]').length === 0);

  check("Insecure resources absent",
    document.querySelectorAll('[src^="http:"]').length === 0);

  check("No data collection forms",
    document.querySelectorAll("form").length === 0);

  console.table(results);

  console.log(
    "TOTAL:", results.length,
    "PASS:", results.filter(r => r.result === "PASS").length,
    "FAIL:", results.filter(r => r.result === "FAIL").length
  );
})();
