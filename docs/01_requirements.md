# Requirements baseline

## Target audience

- University instructors evaluating academic work.
- Students interested in academic projects and technical skills.
- Potential employers and professional contacts.

## User goals

- Learn about the student's education and academic background.
- Explore completed subjects, projects and technical skills.
- Read the website in Kazakh, Russian or English.
- Access professional links using desktop or mobile devices.

## Scope

The project is a responsive personal portfolio website containing eight sections: introduction, education, subjects, activities, projects, future plans, contact and privacy.

The website will provide complete Kazakh, Russian and English translations, accessible navigation and professional contact links.

Functional requirements FR-01 to FR-09, non-functional requirements NFR-01 to NFR-08, user stories and acceptance criteria are defined in requirements.csv.

## Constraints

- Free vibe-coding platform.
- Free InfinityFree hosting and subdomain.
- HTTPS for all public resources.
- HTML, CSS and JavaScript implementation.
- Public GitHub repository.
- No exposure of sensitive personal information.
- Complete support for three required languages.
- Compliance with automated grading markers.

## Risks

| Risk | Mitigation |
|---|---|
| Incorrect AI-generated code | Review and test generated code |
| Incomplete translations | Manually verify all three languages |
| Personal data exposure | Review all public content before publishing |
| Broken links | Execute navigation and link tests |
| Mobile layout overflow | Test at 375px viewport width |
| Hosting problems | Deploy early and verify HTTPS |
| Loss of source code | Use Git and regular GitHub commits |
| Copyright violations | Use original or properly licensed assets |

## Exclusions

- User registration and authentication.
- Database and server-side processing.
- Payment functionality.
- Collection of visitor personal information.
- Publication of private photographs or documents.

## Backlog and iterations

### Iteration 1 - Core prototype

Goal: Build the initial functional portfolio.

- Establish requirements and content boundaries.
- Prepare sitemap, wireframes and UML diagrams.
- Generate the first website version.
- Implement all eight content sections.
- Implement three-language switching.
- Establish responsive navigation.

### Iteration 2 - Quality and release

Goal: Improve reliability and prepare the final release.

- Verify translations and accessibility.
- Improve mobile responsiveness.
- Execute automated and manual tests.
- Perform AI-assisted code review.
- Correct identified defects.
- Deploy the website to InfinityFree.
- Verify the public HTTPS website.
- Prepare submission documents.

## Definition of done

- All mandatory content sections are available.
- All three languages are fully supported.
- Website works on desktop and mobile devices.
- Every acceptance criterion is linked to a test.
- At least 12 tests are executed and documented.
- Security and privacy checks are completed.
- Website is published through HTTPS.
- Repository and submission evidence are complete.

## Supervision

Teacher feedback and actual checkpoint outcomes will be recorded in 08_checkpoints.md. Uncompleted checkpoints will be identified honestly.

## Technical acceptance constraints

- Language controls must use data-testid="lang-kk",
  data-testid="lang-ru" and data-testid="lang-en".
- A mobile menu button, if implemented, must use
  data-testid="menu".
- The HTML language attribute must match the selected language.
- Content sections must use data-section markers:
  intro, education, subjects, activities, projects,
  plans, contact and privacy.
- All essential content and page metadata must be translated.
- All pages must use UTF-8, a viewport meta tag and
  meaningful page titles.
- Every image must have alternative text.
- No horizontal scrolling at 375px viewport width.
- All public URLs and assets must use HTTPS.
- No broken links, missing resources or exposed credentials.
- Every acceptance criterion must be mapped to at least one test.
- At least 12 tests must be executed and documented.
- Manual testing must involve at least one other person.

## Requirements review and improvements

The AI-assisted planning review identified several areas
requiring clarification before implementation.

The baseline was updated to clarify multilingual support,
automated grading markers, academic content, accessibility,
privacy, security, maintainability and testing traceability.

Existing requirement IDs and the two planned iterations
were preserved.

## Design-stage requirements extension

The student selected a Lavender Minimalism visual identity
with a light default theme and an optional dark theme.

FR-09, NFR-08, US-09 and AC-09 were added during the design
stage to cover theme switching, visual contrast and
reduced-motion accessibility.

These improvements are assigned to Iteration 2.
The original requirements and acceptance criteria
remain unchanged.
