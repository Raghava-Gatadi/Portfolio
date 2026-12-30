# Raghava Gatadi — The security workbench

[Live portfolio](https://raghava-gatadi.github.io/Portfolio/)

An application-security portfolio with original project illustrations, a personal portrait scene, a local authorization playground, quick project previews, and a notebook with topic filters. The visual palette uses ink blue, slate, off-white, and muted rust.

## Run locally

No package manager or build process is required to serve the site.

```sh
python3 -m http.server 8877 --bind 127.0.0.1
python3 tools/check_site.py
node --check assets/js/site.js
node --check assets/js/content.js
```

Open `http://127.0.0.1:8877/`. The checker needs Python 3.9+. Node is used only for optional JavaScript syntax checks, never at runtime or for GitHub Pages publishing.

## Where things live

- `index.html`: illustrated introduction, selected projects, authorization playground, field notes, experience, and contact.
- `assets/css/site.css`: shared responsive design, typography, dialogs, article presentation, reduced-motion and print rules.
- `assets/js/site.js`: progressive enhancements for project previews, the portrait flip, the authorization demo, notebook filtering, mobile navigation, and copy-email buttons.
- `assets/js/content.js`: project-preview content. Update this when changing project summaries or destinations.
- `assets/illustrations/`: six original SVG project and notebook covers. They explain workflows rather than presenting invented product screenshots.
- `assets/fonts/`: self-hosted Sora variable font and its SIL Open Font License. No external font requests.
- `pages/`: projects, notebook, research, credentials, and contact.
- `posts/`: the 12 original articles, with their technical body content and examples retained, plus the standalone OSWE learning story.
- `projects/appsec-assistant.html`: the source-review tooling case study.
- `tools/check_site.py`: local file/fragment resolution, asset references, metadata, semantic landmarks, sitemap, and CSP checks.
- `sitemap.xml` and `.nojekyll`: GitHub Pages metadata.

The production site is static HTML, CSS, JavaScript, images, and fonts. All runtime resources are local, with no external scripts, analytics, embeds, or network integrations.

## Interactions and content boundaries

The authorization playground uses fictional Maya/Leo note ownership to illustrate why a valid login also needs an object-level authorization check. It makes no HTTP requests and does not scan a visitor or any external service. The allowed, denied, missing-check, own-resource, and reset paths should be checked in the browser after changes.

Project previews use native dialogs. Topic buttons filter the writing archive; there are no search inputs or site-wide search shortcuts. The portrait flip is optional. Notes and projects remain ordinary HTML links, and the complete archive is present without JavaScript.

Contact links open pre-addressed Gmail compose screens. The resume-request link preserves its subject. An explicit copy-email control supports visitors who use another service.

Keep employment, personal projects, coursework, and collaborative work distinct. OSWE is completed, as confirmed in the current profile; preparation writeups remain training material with their original scope. Do not invent an exam date, certificate ID, independent discovery, or production outcome.

The historical resume PDF remains in the repository but is not promoted by the website. It contains outdated availability and retired metrics. Replace it only after a current resume is reviewed.

## Publishing and maintenance

Serve the repository root from the existing GitHub Pages branch. Run the checker, verify relevant interactions and responsive breakpoints, then merge. The GitHub workflow runs the dependency-free checker with read-only permissions and pinned actions.

When adding a page: use the shared shell, give it a unique title and canonical URL, update `sitemap.xml` (and `content.js` for project-preview changes), and verify the final destination links. Preserve the `/Portfolio/` prefix by using relative asset and page paths.

Design research and implementation notes are recorded in [DESIGN.md](DESIGN.md). Validation scope is recorded in [REVIEW.md](REVIEW.md).
