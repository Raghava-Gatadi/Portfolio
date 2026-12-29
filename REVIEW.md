# Interactive portfolio rebuild — December 29, 2026

The brief was to replace a text-led website with something more visual and enjoyable to explore, while avoiding fluorescent colors. The redesign uses original illustrations, a layered portrait scene, a local security playground, and optional project/search interactions. The existing GitHub Pages URL remains the deployment target.

## What changed

- Added six original SVG illustrations across selected work and the notebook; introduced a restrained navy, slate, off-white, and rust palette.
- Added a portrait-card reverse with profile notes, native project-preview dialogs, a keyboard-friendly local search index, and topic/text filters for the writing archive.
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
- Verified portrait flipping, project previews, local search and no-match handling, Escape dismissal, combined notebook filters, and the native mobile menu.
- The browser reported no JavaScript or CSP warnings/errors during the checks.

## Scope

The demo is a deliberately small educational model, not an application assessment. Legacy technical article bodies were preserved rather than independently reproducing their experiments. The historical resume PDF remains unpromoted until a current resume is reviewed.
