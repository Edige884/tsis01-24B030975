# Deployment and launch

## Release information

- Launch date: 2026-12-06
- Hosting provider: InfinityFree
- Hosting plan: Free hosting
- Public URL: https://yedige-portfolio.gt.tc/
- Deployment method: File Manager
- Document root: htdocs/
- Deployed source commit: d749a677f1fb965eb417793b9d7ccb5f15d140d2
- Final submission release: v1.0 (tag pending)
- Authentication: not implemented

## Deployment procedure

The four static website files were uploaded
directly from src/ into htdocs/:

- index.html
- styles.css
- app.js
- translations.js

No database, server-side application,
package installation or build process is required.

## HTTPS verification

The published website was opened over HTTPS.

Browser verification:
- HTTPS protocol: true.
- Secure context: true.

Result: PASS.

## Public website verification

| Check | Result |
|---|---|
| HTTPS connection | PASS |
| Automated regression | 17/17 PASS |
| Manual deployment checks | 10/10 PASS |
| Independent user testing | 7/7 PASS |
| Static resource loading | 4/4 PASS |
| Three-language experience | PASS |
| Mobile responsiveness | PASS |
| Light and dark themes | PASS |
| Professional links | PASS |
| Visitor data collection | No forms implemented |

No new defects were reported during deployment testing.

## Hosting limitations

- New subdomains may experience DNS propagation delays.
- Hosting availability depends on InfinityFree.
- Language and theme preferences reset after reload.
- Interactive mobile navigation requires JavaScript.
- The website does not provide authentication,
  server-side processing or a database.
- Testing does not guarantee complete accessibility
  or compatibility with every possible device.

## Backup and recovery

The source code and project documentation
are maintained in the GitHub repository.

The committed source files provide a backup
that can be used to restore the deployed website.

If recovery is required, the hosting administrator
can restore the four static website files from
the appropriate Git release.

## Release status

The website was successfully published and tested.

The final v1.0 tag will be created after completing
the reflection, submission documents and final review.

## Launch evidence

- docs/evidence/55_infinityfree_hosting_created.png
- docs/evidence/56_infinityfree_files_uploaded.png
- docs/evidence/57_deployed_website.png
- docs/evidence/58_https_verification.png
- docs/evidence/59_deployed_automated_tests.png
- docs/evidence/60_deployed_mobile_dark_ru.png
- docs/evidence/61_independent_user_testing.png
- docs/evidence/62_deployed_assets.png
- docs/evidence/61.2_independent_user_testing_full_page.JPG
