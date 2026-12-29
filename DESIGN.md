# A portfolio that rewards exploration

The brief was to move beyond a text-led portfolio, make the work enjoyable to browse, and avoid fluorescent colors. The result treats the portfolio as a small security workbench: a portrait and review notes at the entrance, illustrated projects, a practical local playground, and a notebook to explore.

## References and interpretation

- [Bruno Simon](https://www.bruno-simon.com/): visitors can explore the portfolio as an experience. The useful idea here is participation; this portfolio uses a small AppSec demo rather than a 3D driving world.
- [Brittany Chiang](https://brittanychiang.com/): clear routes between personal context, experience, and evidence of work. The project links and readable technical notes remain easy to reach.
- [Rauno Freiberg](https://raunofreiberg.com/): attention to interaction and small visual details. The portrait flip, quick previews, and topic filters add optional moments of discovery.

These were design references, not templates. No source code, illustrations, photography, audio, or branded assets were copied from them.

## Visual language

Ink navy and slate provide structure, with off-white surfaces and a restrained rust accent. The original SVG illustrations use related blue, teal, and rust tones. A self-hosted Sora variable font supports the main interface, while a system serif adds a small handwritten/editorial counterpoint.

The browser tab uses a compact RG monogram in navy and off-white. The hero uses the user-provided photo in a layered portrait card. The six original SVGs show source review, repeatable automation, Git policy workflows, object-level access control, query binding, and authentication. They are labeled or contextualized as workflow illustrations, not screenshots of actual scan results.

The site keeps body prose at 16px or larger, regular labels readable, links direct, and motion optional. Native dialogs, details controls, focus states, a skip link, print rules, and reduced-motion styles support the same content across interaction modes.

## Engineering choices

The website stays buildless and compatible with the existing GitHub Pages URL. The local demo does not contact a server. Topic filters work on the article cards already present in HTML. There is no runtime dependency on a framework, a CDN, an API, tracking, or an account service.
