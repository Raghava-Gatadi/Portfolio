# Interactive portfolio rebuild — December 29, 2026

The brief was to replace a text-led website with something more visual and enjoyable to explore, while avoiding fluorescent colors. The redesign uses original illustrations, a layered portrait scene, a local security playground, and optional project interactions. The existing GitHub Pages URL remains the deployment target.

## What changed

- Added six original SVG illustrations across selected work and the notebook; introduced a restrained navy, slate, off-white, and rust palette.
- Added a portrait-card reverse with profile notes, native project-preview dialogs, topic filters for the writing archive.
- Built a fictional Maya/Leo notebook demo to illustrate the difference between authentication and object-level authorization. It does not make network requests or inspect external systems.
- Refreshed all 19 pages with a shared responsive shell, a self-hosted licensed Sora font, readable typography, and article tables of contents.
- Retained all 12 article URLs and all preformatted code examples from the current main-branch source.
- Updated OSWE from preparation to completed certification using the current confirmed profile. No exam date or certificate ID was added.
- Preserved pre-addressed Gmail links, the resume-request subject, existing project-report downloads, and the current user-provided portrait.
- Replaced the prior social artwork with a screenshot of the new portfolio. Added JavaScript syntax checks to the existing read-only CI workflow.

## Verification

- Static checker: 19 pages and 619 local references pass, including destinations, fragments, metadata, images, duplicate IDs, semantic landmarks, CSP constraints, and sitemap coverage.
- JavaScript syntax checks pass for both local scripts.
- Original article code examples match the current source across all 12 article pages.
- Browser checks covered every page at 390px and 1440px, with one h1, no broken loaded images, and no document-level horizontal overflow. The homepage also passes 320px and 768px width checks; the small-phone portrait framing was adjusted after inspection.
- The playground returns the expected missing-check exposure, denied other-owner request, allowed own-note request, and reset state.
- Verified portrait flipping, project previews, Escape dismissal, notebook topic filters, and the native mobile menu.
- The browser reported no JavaScript or CSP warnings/errors during the checks.

## Scope

The demo is a deliberately small educational model, not an application assessment. Legacy technical article bodies were preserved rather than independently reproducing their experiments. The historical resume PDF remains unpromoted until a current resume is reviewed.

## Navigation refinement

Removed the header search control, dialog, index, keyboard shortcuts, and notebook text search. Kept notebook topic buttons and project previews. Replaced the generic tab icon with an RG monogram at a new asset URL to avoid the old cached icon.

Follow-up verification: all 19 pages and 619 local references pass the checker; both scripts pass syntax checks. Browser checks confirmed no search controls, no dialog from `/`, working project preview and Escape dismissal, two Research notes and all 12 notes through topic buttons, no 390px overflow, and no console warnings or errors. Refreshed the social preview to show the simplified header.

## Portrait badge layout correction

Replaced the positioning approach in ea4461c with a dedicated artwork container and a normal-flow row for the OSWE badge and flip control. The row wraps on narrow screens. Both portrait faces use flexible internal spacing so captions and reverse-side notes stay inside the frame. Refreshed the shared CSS URL and social preview. The earlier commit remains in history with its changes superseded.

Browser checks at 320, 360, 390, 650, 651, 768, 900, 901, 1150, 1151, 1280, and 1440px confirm no card/badge/control intersections or document overflow. Reverse-card content fits at all checked widths; both flip directions work. Static validation passes all 19 pages and 619 local references.

## Standalone OSWE learning story

Added “My OSWE plan lasted about a day” using the full article text supplied by Raghava, with its December 30, 2026 publication date and a native portfolio URL. The homepage, Notes archive, Learning topic filter, credentials page, and sitemap link to it. No LinkedIn article embed or redirect was added. Validation passes 20 pages and 651 references; browser checks cover article layouts at 320, 390, 768, and 1440px, section anchors, homepage and credentials links, and Learning/All filters (1 and 13 notes).
