---
id: 2
date: 2026-12-06
tool: Bolt.new
model: Not recorded
stage: implementation
---

## Prompt summary

Generate a responsive multilingual personal portfolio
using the approved requirements, student-provided content,
Lavender Minimalism design and static website architecture.

## Exact prompt

Build a complete, original, production-ready personal portfolio website based on the following requirements and design specifications.

PROJECT

Project name: Yedige Personal Portfolio
Purpose: Academic and professional student portfolio.

TECHNOLOGY

Use semantic HTML5, CSS3 and vanilla JavaScript.

The actual website must consist of:
- index.html
- styles.css
- translations.js
- app.js

The website must be directly deployable to InfinityFree htdocs without a build step.

If a development server is needed for the Bolt preview, keep its configuration separate from the deployable website files.

Do not introduce React, Angular, TypeScript, Tailwind, databases, authentication, backend services, analytics or unnecessary dependencies.

Do not use external fonts, external images, stock photographs or commercial templates.

VISUAL DESIGN

Create an elegant Lavender Minimalism portfolio.

Use the following exact color palette:
- Sage beige: #C6C3B2
- Soft lavender: #CFCAE0
- Lavender purple: #9576C2
- Deep violet: #482C77
- Muted plum: #705578
- Light background: #F8F7F3
- Light theme text: #30233C
- Dark background: #21192E
- Dark theme text: #E7E1F1

Use Georgia for large editorial headings and system sans-serif fonts for body text.

Create a polished, distinctive layout with generous whitespace, strong typography, elegant rounded cards, subtle borders and balanced visual hierarchy.

Do not make the website look like a generic dashboard or an administration panel.

HEADER

Create a sticky translucent navigation header with:
- A minimal Y. monogram.
- Accessible navigation to the main sections.
- KK, RU and EN language controls.
- A light/dark theme toggle.

Keep language controls accessible on mobile devices.

HERO SECTION

Create an editorial two-column hero on desktop.

The left side contains the localized introduction, student title, short biography, a button leading to projects and a GitHub link.

The right side contains an original geometric SVG or CSS monogram featuring the letter Y, with lavender orbital shapes and subtle decorative elements.

Do not use a personal photograph.

Add three compact information cards representing:
- Third year of study.
- Five project categories.
- Six core technical skills.

CONTENT SECTIONS

Create all eight required sections:
1. Introduction
2. Education
3. Subjects and technical skills
4. Activities and interests
5. Projects
6. Future plans
7. Contact
8. Privacy

Use all student-provided information in the content specification below.

Do not invent achievements, certificates, grades, employment history, project metrics or personal information.

EDUCATION

Use an elegant timeline or card layout for university and previous education.

SUBJECTS AND SKILLS

Present all five academic subjects with concise accurate descriptions in all three languages.

Display Python, Java, HTML, CSS, C++ and C as attractive skill badges.

Do not invent skill percentages or proficiency ratings.

PROJECTS

Create five distinct responsive project cards:
- Python Game Collection
- Restaurant Table Reservation
- University Website
- Machine Learning Classification
- AI-Assisted Web Development

Use original geometric illustrations or simple original SVG icons.

Use alternating colors from the approved lavender palette.

Include meaningful localized descriptions and technology labels.

Clearly identify the university website as an academic project.

Clearly identify the machine learning project as an educational prototype, not a medical diagnostic tool.

Do not invent project links.

ACTIVITIES

Present volleyball, football and learning interests in an elegant section with original simple illustrations.

FUTURE PLANS

Create a visually distinctive section describing graduate studies abroad and foreign-language learning.

CONTACT

Use the verified GitHub profile as the professional link.

Do not implement a contact form.

Do not publish a phone number, private email, student ID, personal documents or home address.

MULTILINGUAL FUNCTIONALITY

Provide complete Kazakh, Russian and English translations.

Display the name as:
- Kazakh: Едіге
- Russian: Едиге
- English: Yedige

English is the default language.

Store translations separately in translations.js.

Translate all essential content, headings, navigation labels, buttons, accessibility labels, page titles and metadata.

Update document.documentElement.lang to kk, ru or en.

Preserve the selected theme and current section when changing languages.

Do not leave untranslated interface text.

THEME FUNCTIONALITY

Create two complete visual themes:
- Light Lavender, default.
- Dark Lavender, optional.

Use CSS custom properties to manage theme colors.

Add a functional sun/moon theme toggle.

The theme toggle must not reset the selected language.

Keep the selected language and theme in memory during the current page session.

Do not use cookies, localStorage or visitor tracking.

AUTOMATED ASSESSMENT REQUIREMENTS

The three language buttons must have exactly these attributes:

data-testid="lang-kk"
data-testid="lang-ru"
data-testid="lang-en"

If a collapsible mobile menu is implemented, its button must have:

data-testid="menu"

The theme toggle must have:

data-testid="theme-toggle"

Use exactly these required content section markers:

data-section="intro"
data-section="education"
data-section="subjects"
data-section="activities"
data-section="projects"
data-section="plans"
data-section="contact"
data-section="privacy"

Use stable section IDs and working anchor navigation.

Use UTF-8 encoding, a viewport meta tag and a meaningful localized title.

Every image must have appropriate alt text.

ACCESSIBILITY AND RESPONSIVENESS

The website must work on desktop, tablet and mobile.

There must be no horizontal scrolling at a viewport width of 375px.

Use keyboard-accessible controls, semantic landmarks, clear focus indicators and appropriate ARIA attributes.

Provide readable text contrast in both themes.

ANIMATIONS

Add subtle section entrance animations, hover elevation on project cards and smooth transitions.

Animations must not interfere with navigation or language switching.

Respect prefers-reduced-motion.

All essential content must remain accessible when animations are disabled.

SECURITY AND QUALITY

Use HTTPS for external links.

Do not expose credentials or collect visitor personal data.

Avoid broken links, missing assets and placeholder text.

Keep the source code clean, organized and maintainable.

Do not include unnecessary dependencies or decorative tool branding in the website.

Do not claim that testing has been completed unless tests have actually been executed.

DELIVERY

Implement the actual working website now, not merely a design proposal.

After implementation, summarize the created files, implemented functionality, actual verification performed and any known limitations.

The approved requirements, design and content follow below.


APPROVED REQUIREMENTS

id,type,parent,text,priority,iteration
FR-01,FR,,"Visitor can switch between Kazakh, Russian and English with complete translation of content, navigation, buttons and page metadata",high,1
FR-02,FR,,Visitor can navigate to all eight required content sections with the required automated grading markers,high,1
FR-03,FR,,"Visitor can view introduction, KBTU education, major, previous high school and selected completed subjects",high,1
FR-04,FR,,Visitor can view interests achievements and activities,medium,1
FR-05,FR,,Visitor can explore academic projects and technical skills,high,1
FR-06,FR,,Visitor can read future study and career plans,medium,1
FR-07,FR,,Visitor can access professional contact links,high,1
FR-08,FR,,Visitor can read the website privacy statement,high,1
FR-09,FR,,Visitor can switch between Light Lavender and Dark Lavender themes,medium,2
NFR-01,NFR,,Website includes a viewport meta tag and has no horizontal scrolling at 375px width,high,2
NFR-02,NFR,,Navigation and language controls are clearly identifiable,high,2
NFR-03,NFR,,"Website supports keyboard navigation, UTF-8 encoding, meaningful translated page titles and alternative text for every image",high,2
NFR-04,NFR,,"Public content is truthful, respects asset licensing and contains no sensitive personal information",high,2
NFR-05,NFR,,All public URLs and assets use HTTPS and no credentials are exposed in files or Git history,high,2
NFR-06,NFR,,"All required assets load successfully without broken links, missing files or unnecessary dependencies",medium,2
NFR-07,NFR,,Source code uses organized files with translations separated from presentation,medium,2
NFR-08,NFR,,Both themes provide readable contrast and respect reduced-motion preferences,high,2
US-01,US,FR-01,As a visitor I want to choose my preferred language,high,1
US-02,US,FR-02,As a visitor I want to navigate easily between sections,high,1
US-03,US,FR-03,As an instructor I want to review the student's academic background,high,1
US-04,US,FR-04,As a visitor I want to discover the student's interests and activities,medium,1
US-05,US,FR-05,As a potential employer I want to explore academic projects,high,1
US-06,US,FR-06,As a visitor I want to understand the student's career goals,medium,1
US-07,US,FR-07,As a professional contact I want to access a safe contact method,high,1
US-08,US,FR-08,As a privacy-conscious visitor I want to understand the website privacy practices,high,1
US-09,US,FR-09,As a visitor I want to choose a comfortable visual theme,medium,2
AC-01,AC,US-01,"Given the website is open, When I select KK, RU or EN, Then all essential content, navigation, buttons, page metadata and the HTML language attribute match my selection",high,1
AC-02,AC,US-02,"Given the navigation is available, When I select a section, Then the corresponding section with the required data-section marker becomes visible",high,1
AC-03,AC,US-03,"Given the website is open, When I view education and subjects, Then KBTU, major, previous high school and selected completed subjects are displayed",high,1
AC-04,AC,US-04,"Given the website is open, When I navigate to activities, Then the student's interests and activities are displayed",medium,1
AC-05,AC,US-05,"Given the projects section is available, When I open it, Then project descriptions and available professional links are displayed",high,1
AC-06,AC,US-06,"Given the website is open, When I navigate to future plans, Then study and career goals are displayed",medium,1
AC-07,AC,US-07,"Given the contact section is available, When I select a professional link, Then the intended HTTPS destination opens",high,1
AC-08,AC,US-08,"Given the website is open, When I navigate to privacy, Then a clear privacy statement is displayed",high,1
AC-09,AC,US-09,"Given the website is open, When I activate the theme control, Then the theme changes without changing the selected language or content",medium,2


APPROVED DESIGN

# Design

## Sitemap and wireframes

The portfolio is a single-page website with eight anchored sections: introduction, education, subjects, activities, projects, future plans, contact and privacy. The language selector and theme switch are part of the header. The sitemap and the desktop and mobile wireframes are stored in `docs/diagrams/`.

- `sitemap.mmd`: navigation structure.
- `wireframe-desktop.svg`: low-fidelity desktop layout.
- `wireframe-mobile.svg`: low-fidelity mobile layout.

The student selected a lavender-inspired visual identity with a light default theme and an optional dark theme. Georgia is used for display headings and system sans-serif for body text. The desktop layout uses a sticky translucent header and a responsive project-card grid; narrow screens use a single column with wrapping navigation and visible language and theme controls. The hero includes an original geometric monogram instead of a private photograph. The wireframes represent intended layout, not implemented functionality.

## UML diagrams

- `sequence.mmd`: interaction between a visitor, browser interface, language controller and translation dictionary when switching languages.
- `component.mmd`: dependencies between the static website components and external services.
- `diagram-preview.md`: browser-readable Markdown previews of the Mermaid diagrams, derived from the source files.

## Architecture and page structure

The planned implementation is a static, single-page website with semantic HTML, CSS and JavaScript. InfinityFree serves static website files over HTTPS. No server-side application, database, authentication, analytics or contact form is planned.

| File | Responsibility |
|---|---|
| `src/index.html` | Semantic page structure, default English content, navigation, section markers and language buttons |
| `src/styles.css` | Layout, responsive breakpoints, theme, keyboard focus and reduced-motion behavior |
| `src/translations.js` | Kazakh, Russian and English content and page metadata |
| `src/app.js` | Language switching, theme switching, translated content updates and navigation behavior |

The HTML structure uses a header, navigation, main content sections and footer. The eight content blocks use the required `data-section` values: intro, education, subjects, activities, projects, plans, contact and privacy. All external links use HTTPS. The source files are intended to be directly deployable without a build step. If the AI tool generates a different structure, the implementation and this document must be reconciled before release.

## Navigation

Section links use stable HTML anchors and do not reload the page. The language selector remains visible in the header; on small screens controls wrap instead of overflowing. If a collapsible mobile menu is introduced, its button must have `data-testid="menu"` and appropriate accessible state. Keyboard users can reach all links and controls, with a visible focus indicator. The page should have no horizontal scrolling at a 375 px viewport. Motion is optional and respects reduced-motion preferences.

## Language switching

The default page language is English (`en`). The language controls use `data-testid="lang-kk"`, `data-testid="lang-ru"` and `data-testid="lang-en"`. Selecting a language retrieves matching strings from the translation dictionary, updates essential visible content, navigation labels, buttons, accessible labels and page metadata, sets `document.documentElement.lang` to `kk`, `ru` or `en`, and updates the selected control state. The current section and scroll position should be preserved. The display name is Едіге in Kazakh, Едиге in Russian and Yedige in English. Language content follows `docs/02_content_privacy.md` and requires student verification. UTF-8 is used throughout.

## Visual identity and interaction

| Color | HEX | Intended use |
|---|---|---|
| Sage beige | `#C6C3B2` | Secondary surfaces |
| Soft lavender | `#CFCAE0` | Light cards and dark-theme text accents |
| Lavender purple | `#9576C2` | Decorative accents and borders |
| Deep violet | `#482C77` | Primary controls and light-theme headings |
| Muted plum | `#705578` | Secondary accents |
| Warm off-white | `#F8F7F3` | Default page background |
| Dark ink | `#30233C` | Light-theme body text |
| Dark plum | `#21192E` | Dark-theme background |
| Pale lavender | `#E7E1F1` | Dark-theme body text |

Light Lavender is the default. Dark Lavender is optional and changes CSS custom properties without changing content or navigation. The theme button uses an accessible translated label and state; it remains visible on narrow screens. Its planned marker is `data-testid="theme-toggle"` (an additional project marker, not a course requirement). Colors are chosen for the intended hierarchy; actual contrast must be checked in both themes before release. Decorative lavender is not used for small low-contrast text.

Cards may have a subtle hover elevation, and sections may fade in on scroll. Language and theme updates may use brief transitions without hiding essential content. Reduced-motion preferences disable nonessential movement and smooth scrolling. Content remains available without scroll animation. The geometry and icons are original SVG/CSS elements; no private photo or external font download is planned. The wireframes are colored layout sketches, not screenshots of a completed website.

## Storage

Content is stored in static source files. The selected language and theme are held in memory for the current page session; the page defaults to English and Light Lavender after a full reload. No cookies, local storage, visitor tracking or database is required. No visitor personal information is collected by application features. The hosting provider and external services may have their own privacy practices. Credentials are kept outside the repository.

## Design decisions and trade-offs

| Decision | Benefits | Trade-offs |
|---|---|---|
| Static HTML, CSS and JavaScript instead of a full application framework | Simple deployment, few dependencies, easy source inspection | More manual organization as functionality grows |
| Single-page layout with anchored navigation | Simple navigation and consistent language switching | Long pages require careful section hierarchy and mobile layout |
| Central translation dictionary instead of three separate HTML pages | Less duplicated markup and easier translation consistency | Every translation key and dynamic update must be verified; JavaScript is required for switching |
| No authentication, database or contact form | Smaller attack surface and no application collection of visitor data | No private content or direct on-site messaging |
| Session-only language and theme selection instead of persistent browser storage | Minimal privacy impact and simpler behavior | Preferences reset after a full reload |
| Two themes using CSS custom properties | Consistent visual identity and visitor choice | More contrast and interaction testing is required |
| Subtle optional animation with reduced-motion support | Visual feedback without essential content depending on motion | Additional CSS and accessibility checks |

## Reused components

The proposed design uses standard HTML elements, CSS and browser JavaScript APIs, system fonts and original layout elements. No external images, logos, icon libraries or UI frameworks are planned. Actual dependencies and reused assets must be inspected and recorded in `LICENSES.md` after implementation.

## Verification plan

The design supports FR-01 to FR-09 and NFR-01 to NFR-08. Acceptance criteria AC-01 to AC-09 will be linked to executed tests in `docs/tests.csv`. Planned checks include all language versions, section navigation, mobile layout, keyboard accessibility, theme switching, contrast and reduced-motion behavior, valid links, privacy, HTTPS and deployed-site behavior. These are planned checks, not completed tests.


APPROVED CONTENT

# Content, privacy and ethics

## Content inventory (kk, ru, en)

### 01 Introduction

KK: Менің атым Едіге. Мен Қазақстан-Британ
техникалық университетінде Computer Science and
Software мамандығы бойынша үшінші курста оқимын.
Бағдарламалау, веб-әзірлеу және машиналық оқыту
салаларына қызығамын.

RU: Меня зовут Едиге. Я студент третьего курса
Казахстанско-Британского технического университета
по специальности Computer Science and Software.
Интересуюсь программированием, веб-разработкой
и машинным обучением.

EN: My name is Yedige. I am a third-year Computer
Science and Software student at Kazakh-British
Technical University. I am interested in programming,
web development and machine learning.

### 02 Education

KK: Қазақстан-Британ техникалық университеті,
Computer Science and Software, 3-курс.
Орта білімімді Алматы қаласындағы №176
мектеп-гимназиясында алдым.

RU: Казахстанско-Британский технический университет,
Computer Science and Software, 3-й курс.
Среднее образование получил в школе-гимназии
№176 города Алматы.

EN: Kazakh-British Technical University,
Computer Science and Software, third year.
I received my secondary education at
School-Gymnasium No. 176 in Almaty.

### 03 Subjects and technical skills

KK:
- Алгоритмдер және деректер құрылымдары
- Деректерді интеллектуалды талдау
- Бағдарламалық инженерия
- Операциялық жүйелер және жүйелік бағдарламалау
- Объектіге бағытталған бағдарламалау және жобалау

RU:
- Алгоритмы и структуры данных
- Интеллектуальный анализ данных
- Программная инженерия
- Операционные системы и системное программирование
- Объектно-ориентированное программирование и проектирование

EN:
- Algorithms and Data Structures
- Data Mining
- Software Engineering
- Operating Systems and System Programming
- Object-Oriented Programming and Design

Technical skills: Python, Java, HTML, CSS, C++, C.

Additional practical experience: Angular, databases,
machine learning and AI-assisted web development.

### 04 Activities and interests

KK: Бос уақытымда волейбол және футбол ойнағанды
ұнатамын. Сонымен қатар жаңа технологияларды
зерттеуге және шет тілдерін үйренуге қызығамын.
Оқу барысында бірнеше практикалық бағдарламалық
жоба әзірледім.

RU: В свободное время люблю играть в волейбол
и футбол. Также интересуюсь новыми технологиями
и изучением иностранных языков. В процессе
обучения разработал несколько практических
программных проектов.

EN: In my free time, I enjoy playing volleyball
and football. I am also interested in exploring
new technologies and learning foreign languages.
During my studies, I have developed several
practical software projects.

### 05 Projects

#### Project 1 - Python Game Collection

KK: Python тілінде жылан, жарыс және сапер сияқты
қарапайым ойындар әзірледім. Жобаларда деректерді
сақтау үшін дерекқор қолдандым.

RU: Разработал простые игры на Python, включая
змейку, гонки и сапёр. Использовал базы данных
для хранения информации.

EN: Developed simple Python games, including
Snake, Racing and Minesweeper, using databases
to store information.

Technologies: Python, databases.

#### Project 2 - Restaurant Table Reservation

KK: Мейрамхана үстелдерін онлайн брондауға
арналған Angular веб-қосымшасын әзірледім.
Жобаның мақсаты - брондау процесін жеңілдету
және менеджерлердің жұмыс жүктемесін азайту.

RU: Разработал веб-приложение на Angular для
онлайн-бронирования столиков в ресторанах.
Цель проекта - упростить процесс бронирования
и снизить нагрузку на менеджеров.

EN: Developed an Angular web application for
online restaurant table reservations. The project
aims to simplify the reservation process and
reduce the workload of restaurant managers.

Technologies: Angular, web development.

#### Project 3 - University Website

KK: Java тілінде университет сайтының құрылымы
мен негізгі функцияларын қайталайтын оқу
жобасын әзірледім. Жобада деректерді сақтау
функциялары қарастырылды.

RU: Разработал на Java учебный проект,
воспроизводящий структуру и основные функции
сайта университета, включая сохранение данных.

EN: Developed a Java-based academic project
recreating the structure and core functionality
of the university website, including data storage.

Technologies: Java, data storage.

This is an academic project and is not an
official university service.

#### Project 4 - Machine Learning Classification

KK: Командалық оқу жобасы аясында денсаулыққа
қатысты деректерді жіктейтін машиналық оқыту
моделін әзірлеп, оқыттық.

RU: В рамках командного учебного проекта
разработали и обучили модель машинного обучения
для классификации данных, связанных со здоровьем.

EN: As part of a team-based academic project,
we developed and trained a machine learning model
to classify health-related data.

Technologies: Machine learning, data analysis.

The model is an educational prototype and is
not intended for medical diagnosis.

#### Project 5 - AI-Assisted Web Development

KK: Жасанды интеллект құралдарының көмегімен
бірнеше веб-жоба әзірледім. Бұл тәжірибе
прототиптеу, интерфейс құру және кодты
жетілдіру дағдыларымды дамытуға көмектесті.

RU: Разработал несколько веб-проектов с помощью
инструментов искусственного интеллекта.
Этот опыт помог мне развить навыки
прототипирования, создания интерфейсов
и улучшения программного кода.

EN: Developed several web projects using
AI-assisted development tools. This experience
helped me improve my prototyping, interface
development and code refinement skills.

Technologies: AI-assisted development, web technologies.

### 06 Future plans

KK: Болашақта Еуропада немесе АҚШ-та магистратурада
оқуды жоспарлап отырмын. Сонымен қатар қытай,
жапон, неміс, испан және басқа шет тілдерін
үйренгім келеді.

RU: В будущем планирую поступить в магистратуру
в Европе или США. Также хочу изучать китайский,
японский, немецкий, испанский и другие
иностранные языки.

EN: In the future, I plan to pursue a master's
degree in Europe or the United States. I would
also like to learn Chinese, Japanese, German,
Spanish and other foreign languages.

### 07 Contact

KK: Менің жобаларыммен GitHub арқылы таныса аласыз.

RU: С моими проектами можно ознакомиться на GitHub.

EN: You can explore my projects on GitHub.

Professional profile: https://github.com/Edige884

### 08 Privacy

KK: Бұл портфолио білім беру және кәсіби
мақсаттарға арналған. Сайт келушілерден жеке
деректерді енгізуді талап етпейді және жеке
деректерді жинауға арналған функцияларды
қамтымайды. Хостинг қызметінің өзіндік
құпиялық саясаты болуы мүмкін.

RU: Это портфолио создано в образовательных
и профессиональных целях. Сайт не требует
ввода персональных данных и не содержит
функций их сбора. Хостинг-провайдер может
иметь собственную политику конфиденциальности.

EN: This portfolio is intended for educational
and professional purposes. The website does
not require visitors to provide personal
information and does not implement personal
data collection features. The hosting provider
may have its own privacy policy.

### Navigation labels

| Section | KK | RU | EN |
|---|---|---|---|
| intro | Мен туралы | Обо мне | About me |
| education | Білім | Образование | Education |
| subjects | Пәндер | Предметы | Subjects |
| activities | Қызығушылықтар | Интересы | Activities |
| projects | Жобалар | Проекты | Projects |
| plans | Болашақ жоспарлар | Планы | Future plans |
| contact | Байланыс | Контакты | Contact |
| privacy | Құпиялық | Конфиденциальность | Privacy |

### Page metadata

KK: Едіге - Жеке портфолио
RU: Едиге - Персональное портфолио
EN: Yedige - Personal Portfolio

### Content sources

- Personal and academic information: student-provided.
- Project descriptions: student-provided.
- Previous school name: https://176.alschool.kz/
- Professional profile: https://github.com/Edige884
- Translations: AI-assisted drafts for student review.
- No third-party photographs or certificates selected.



## Complete response

I'll build the static portfolio. First, let me check the existing project setup.

I'll build the four deployable files now, then verify with a build. Starting with the HTML structure.

Now the stylesheet with the lavender theme system.

Now the translations file with all three languages.

Now the app logic for language and theme switching.

Starter files removed. Now verifying the site builds.

Build passes. Let me fix a small spacing inconsistency I spotted in the tinted section headings.

The portfolio is built and working. Here's a summary of what was created:

**Files created**
- `index.html` — the full page with all eight sections, each carrying its required marker (`data-section="intro"`, `education`, `subjects`, `activities`, `projects`, `plans`, `contact`, `privacy`), plus the header, hero and footer.
- `styles.css` — the Lavender Minimalism design using your exact palette, Georgia headings with system sans body text, both Light and Dark Lavender themes, rounded cards, a timeline for education, and full responsive breakpoints down to 375px with no horizontal scrolling.
- `translations.js` — complete Kazakh, Russian and English content, including the localized name (Едіге / Едиге / Yedige), navigation labels, page titles and metadata, all stored separately from the markup.
- `app.js` — language switching, theme toggle, mobile menu and scroll-reveal behavior.

**Functionality implemented**
- KK / RU / EN buttons (with the required test markers) translate all visible text, buttons, accessibility labels, the page title and meta description, and update the HTML language attribute. The current section stays in view when switching.
- A sun/moon theme toggle (with its required marker) switches between Light and Dark Lavender using CSS variables, without touching the selected language. Both preferences are kept in memory for the session only — no cookies or storage.
- The collapsible mobile menu (with its required marker) keeps language and theme controls reachable on small screens.
- Original geometric SVG artwork throughout: a "Y" monogram with lavender orbits in the hero (no photo), icons for volleyball, football and learning, and five distinct project card icons.
- The GitHub link and school link are HTTPS with secure rel attributes; no contact form, phone, email or other personal data is published. The university website card is labeled as an academic project, and the machine learning card as an educational prototype not for medical use.
- Animations are subtle, fade sections in on scroll, and are fully disabled under prefers-reduced-motion. Focus indicators, skip link, ARIA labels and alt/aria text are in place.

**Verification actually performed**
- The project builds successfully with the Vite production build (all four files compile without errors).
- I reviewed the code against each automated-grading requirement (test markers, section markers, UTF-8, viewport tag).
- I did not run browser or 375px visual testing myself, as this environment has no browser — layout rules are implemented in CSS but a quick visual check in your preview is worthwhile.

**Known limitations**
- Language and theme reset to English + Light after a full page reload, by design (session-only memory).
- The deployable files are the four root files (`index.html`, `styles.css`, `translations.js`, `app.js`) — upload those directly to your InfinityFree htdocs; the `dist` folder and Vite config are only for the preview and can be ignored.

## Output used

The generated HTML, CSS and JavaScript files were extracted
and placed in the src/ directory.

The original project archive was preserved without modification.

## Problems found

- Header controls move to a second row in Kazakh and Russian.
- The exported project contains additional starter files.
- Browser compatibility and 375px responsiveness require testing.
- Accessibility and metadata require further review.

## Changes made

The four deployable website files were extracted from the
original archive. No corrections to these files were made
at this stage.

## Verification sources

- docs/requirements.csv
- docs/03_design.md
- docs/02_content_privacy.md
- docs/evidence/initial_prompt.txt
- docs/evidence/initial_bolt_response.txt
- docs/evidence/initial_bolt_output.zip
- docs/evidence/15_header_bug_kk.png
- docs/evidence/16_header_bug_ru.png
- docs/evidence/17_header_reference_en.png
- docs/evidence/18_initial_dark_theme.png

Project URL: https://bolt.new/~/sb1-sxszotwj

Preview URL: https://yedige-personal-port-2fyk.bolt.host
