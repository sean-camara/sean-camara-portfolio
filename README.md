# Sean John Camara — Developer Portfolio

Sean’s web and Android project portfolio, built with React, TypeScript and Vite.

## Run locally

```sh
npm install
npm run dev
```

Production preview and checks:

```sh
npm run build
npm run preview -- --port 4180
npm test
npm run test:e2e
```

The build type-checks, bundles, and prerenders the homepage, nine case studies, and a 404 page. No environment variables or form backend are required. Browser tests use the production preview on port 4180. Rebuild before testing if a preview is already running. To lint without adding a project dependency, run `npx @biomejs/biome@2.6.10 lint src`.

## Pages and content

- Home: identity, selected work, project index, employment, capabilities, about, education, credentials, contact.
- Case studies: `/work/aghimuan/`, `/work/yhans/`, `/work/rmv/`, `/work/reserve/`, `/work/viora/`, `/work/academia/`, `/work/flowmoney/`, `/work/shelflife/`, `/work/applyph/`.
- Project facts: `src/data/projects.ts`. All documented roles, scope, technical details, and limitations are retained.
- Styles: `src/editorial.css`.
- Media dimensions: `src/data/media.json`. Update this manifest when replacing an image.
- Identity and metadata: `src/data/site.ts`, `index.html`, and `scripts/prerender.mjs`.
- Download the developer résumé at `/Sean_John_Camara_Resume.pdf` or the Data & QA résumé at `/Sean_John_Camara_Data_QA_Resume.pdf`. Run `python resume/generate_resume.py` with ReportLab and pypdf installed to regenerate both.

Native anchors and separately rendered pages support direct links, browser history, and useful content without JavaScript. Contact uses email and public profile links. Clipboard feedback reflects genuine success or failure.

## Design and motion

The home page pairs the original formal portrait and SJC monogram with Fraunces and Manrope, warm gold and a true black background. Three featured projects lead into the six-project index. See `public/assets/optimized/PROVENANCE.md` for media sources.

GSAP sequences the opening. ScrollTrigger controls the featured screenshots, and Lenis softens wheel scrolling for fine pointers. Touch, keyboard, anchor navigation and the gallery use browser controls. Reduced motion skips the effects and model download. Without JavaScript or WebGL the same HTML portrait has a static gold outline.

### Editing the frame

[Camara.blend](design/Camara.blend) contains seven meshes with a `motion_group` property. The WebGL2 renderer in `src/components/goldFrame.ts` applies the gold lighting and rotates these groups around the portrait. Blender and MCP are optional authoring tools. The site serves the exported buffer directly.

With Blender on PATH or `BLENDER_BIN` set to its executable, run `uv run design/blender_mcp.py` to launch a local MCP session and export the saved scene to `output/portrait-frame.bin`. To connect an existing stdio MCP client, use `uv run design/blender_mcp.py --server` from the project root. The tool reads only the project scene. Copy the reviewed export to `public/assets/portrait-frame.bin` to update the site.

## Deployment

The `portfolio-site` Vercel project serves `dist/` at `https://seanjohncamara.vercel.app/` from this repository's `main` branch. `vercel.json` enables canonical trailing slashes for the static case-study directories. The build generates per-page metadata, a complete sitemap, and useful static HTML, and inlines the small stylesheet to eliminate its initial loading round trip.

## Verification and limits

See `REDESIGN_NOTES.md` for measured results, screenshots, the verified project inventory, and remaining limitations.
