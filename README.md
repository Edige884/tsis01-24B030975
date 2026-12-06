# TSIS #01 — Personal Portfolio

## Project overview

A multilingual personal portfolio website developed
for the Software Engineering TSIS #01 assignment.

The project presents academic experience, technical
skills, projects, interests and future study plans.

## Features

- Kazakh, Russian and English language support.
- Light Lavender and Dark Lavender themes.
- Eight required content sections.
- Responsive desktop and mobile layouts.
- Accessible navigation and keyboard controls.
- Repeatable scroll reveal animations.
- Reduced-motion accessibility support.
- Privacy-conscious design without visitor tracking.

## Technologies

- HTML5
- CSS3
- JavaScript ES modules
- Git and GitHub
- Bolt.new
- ChatGPT

No external application framework, database,
authentication or build process is required.

## How to run

Run the following command from the repository root:

```bash
python3 -m http.server 8000 --directory src
```

Open http://localhost:8000 in a web browser.

Stop the server using Control + C.

## Repository structure

```text
src/          Deployable website source files
docs/         Engineering documentation and tests
docs/evidence/ Testing and development evidence
docs/diagrams/ UML diagrams and wireframes
ai/           AI interaction records
submission/   Final submission documents
AGENTS.md     Project development instructions
LICENSES.md   Content and asset licensing
submission.json  Submission metadata
```

## Testing

The project includes manual testing, automated
browser checks, accessibility audits, responsive
layout tests and security inspections.

The reusable automated testing script is located
at docs/automated_checks.js.

Test results and requirement traceability are
recorded in docs/tests.csv and docs/04_testing.md.

## Privacy and security

The website does not implement authentication,
contact forms, visitor tracking or persistent
browser storage.

Language and theme preferences reset after
a full page reload.

Never commit credentials, access tokens,
private documents or unnecessary personal data.

## Project links

- Source repository: current GitHub repository.
- Vibe-coding platform: Bolt.new.
- Final public website: https://yedige-portfolio.gt.tc/.
- Project URLs are maintained in submission.json.

## Documentation

- [Requirements](docs/01_requirements.md)
- [Content and privacy](docs/02_content_privacy.md)
- [Software design](docs/03_design.md)
- [Testing](docs/04_testing.md)
- [AI review](docs/05_ai_review.md)
- [Deployment](docs/06_deployment.md)
- [Reflection](docs/07_reflection.md)
- [Supervision checkpoints](docs/08_checkpoints.md)
- [Licensing](LICENSES.md)
