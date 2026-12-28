# Vellum Works — Sample Room
An original fictional editorial paper/material studio with three independently authored surface studies and a functioning local two-slot comparison bench. Three papers, formats and ink colours form 27 possible combinations per independent slot; compare, copy, swap or reset. The mockup changes actual dimensions, colour, texture and graphic ink. The calculated contrast is from illustrative base RGB values, not physical material measurements. No products, sample deliveries, commerce, checkout, external forms, real manufacturing guidance or browser storage.

Run `python3 tools/build.py`, `python3 tools/verify.py`, and `node tools/model-check.mjs`. The public [MORVA marketplace listing](https://www.framer.com/marketplace/templates/morva/) informed general tactile editorial material storytelling only. No paid template, asset, copy, code or photography was copied or acquired. This is original static HTML/CSS/JS, not a native Framer file. The [source preview is deployed](https://brajesh31-dev.github.io/vellum-works-sample-room/); no reuse licence, release or registry publication.

## The material index

| Surface | Graphic texture | Study |
|---|---|---|
| Chalk | Fine, quiet repeated marks | Pale field and compact contrast |
| Dune | Directional line marks | Warm surface and visual movement |
| Slate | Isolated clustered dots | Darker surface and luminous marks |

Five original geometric SVGs include three individual material plates, the composite cover and a favicon. Each detailed material page explains the visual texture and links to a bench with its own paper preselected. The independent bench uses original CSS book silhouettes and graphic marks, not a recoloured stock photo. The format control changes actual rendered proportions; paper changes both colour and pattern; ink changes the visible mark. Each configuration has a textual label so low-contrast decorative marks never become necessary readable content.

## Sample comparison model

Select paper, format and ink independently in A and B. The allowed IDs are fixed and invalid query values revert to the default. The live preview uses data attributes for CSS variants. Compare reports which of the three visual choices differ. Copy A to B, Swap and Reset update both visible previews and controls. Selecting one slot does not change the other until an explicit copy or swap. Both slots are current-tab data only.

The ratio uses relative luminance of the selected base sRGB colour values and reports a simulated contrast ratio rounded to two decimals. It is not a physical paper/ink measurement, colour calibration, accessibility certification, rendering of a text font or proof of print legibility. The visible textual label and ratio remain outside the decorative graphic and legible. A low-contrast choice produces a clear explanation; it is not silently rejected.

```mermaid
flowchart LR
    A[Native independent selectors] --> B[Normalize allowed IDs]
    B --> C[Preview data variants]
    B --> D[Simulated RGB luminance ratio]
    B --> E[Compare named choices]
    F[Copy / swap / reset] --> B
```

## Source and editing

The catalogue JSON specifies three independently authored surfaces, format names, ink colours and canonical base URL. The source model contains the same bounded paper/format/ink roster and RGB data; the stylesheet renders the corresponding gradients and geometric patterns. When updating an option, change content, model and CSS consistently. Each surface needs an original geometric plate and a real independent visual question, not a recolour of borrowed art. The generator builds canonical routes and image assets and escapes content.

Stable paper IDs are used in material detail links and optional bench query initialization. No visitor text or state is stored or transmitted. The site has no form, purchase, request, checkout, location, real product availability, sample shipping or account. The restrictive CSP blocks network connections, form submissions and embedded content.

## Build and verification

Python 3 and Node 24 generate and validate the static site. No website runtime dependency is installed. For a root-level local server use a root base URL temporarily, then restore the intended deployment URL. The genuine browser fixture serves the exact configured project path.

```sh
python3 tools/build.py
python3 tools/verify.py
node tools/model-check.mjs
node tools/interaction-check.mjs
python3 tools/preview-check.py
BROWSER=google-chrome node tools/browser-check.mjs site
```

Static tests inspect exact routes, canonical/sitemap, IDs, labels, SVGs and deterministic builds. Model tests verify allowed IDs, independent defaults, named differences and relative-luminance ratio. The synthetic DOM test imports the real app; it is not a browser layout check. HTTP verification compares every generated file's bytes. The genuine Chrome fixture runs three widths and two motion modes, checks actual preview styles, native keyboard/touch, independent slots, copy/swap/reset, query initialisation and no storage/requests/downloads/errors. It requires existing Chrome; real hosted execution is pending.

The pinned Pages workflow verifies source and genuine browser behaviour before separately deploying only the generated site. CodeQL scans JS/Python/Actions. No registry, release or licence grant exists in this draft. See [design](docs/DESIGN.md), [editor](docs/EDITOR.md), [interaction](docs/INTERACTION.md), [accessibility](docs/ACCESSIBILITY.md), [testing](docs/TESTING.md), [SEO](docs/SEO.md) and [deployment](docs/DEPLOYMENT.md).

## Verified working source preview

At corrected source commit `b222ae6f66556624ebccb88b8678dfc132141dd6`, [hosted Pages/browser](https://github.com/brajesh31-dev/vellum-works-sample-room/actions/runs/52272225739), [static and model verification](https://github.com/brajesh31-dev/vellum-works-sample-room/actions/runs/52272225655) and [CodeQL](https://github.com/brajesh31-dev/vellum-works-sample-room/actions/runs/52272225713) all passed. The first hosted browser gate found a true native-select selector collision; the app now binds explicitly to the select, with a regression failing on the previous runtime and trusted native keyboard verification. All 19 public files matched exact generated bytes; an unknown route returned actual custom HTTP 404. Direct live inspection changed A to Slate / Square study / Ivory (5.23:1), confirmed B retained Dune / Landscape folio / Cobalt (2.89:1), copied A to B with all three choices matching, and reset both defaults. All four security alert lists were empty.
