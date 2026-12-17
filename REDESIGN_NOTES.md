# Sean John Camara · Portfolio redesign · December 12, 2026

[Production build on localhost](http://127.0.0.1:4180/) · [Development server](http://localhost:5173/) · [Original deployed site](https://seanjohncamara.vercel.app/)

## Audit and direction

Reviewed the deployed home at 1440×1000, 768×1024 and 390×844 and opened all nine project routes. The desktop page measured 8,417 CSS px high. Resource entries totaled 1.10 MB after forcing all homepage images to load.

| Area | Keep | What gets in the way and how to fix it |
|---|---|---|
| Navigation | Real anchors, skip link, Escape handling | The small gold monogram gets lost on black and contact disappears on mobile. Make identity and contact persistent. |
| Opening | Location, both PDFs, remote availability, real photography | At 390 px the role is tiny, the name is confined to the header and the portrait cuts through the hairline. Give the name the full measure and separate role from hiring detail. |
| Work | Specific duplicate-import test, paid work, native Android example | Three near-identical rows, followed by six bare titles. Elevate Reserve Desk, pair the other features and give the remaining six visual previews and implementation context. |
| Cases | Shareable URLs, limitations, demo labels, full-size captures | The Reserve and Viora galleries interrupt the engineering story with a dozen or more images. Make the long sequences browsable and link directly to the engineering sections. |
| Employment and skills | Accurate job titles, dates, project evidence | Numbering every sentence gives a procedure the same prominence as building a CRM. Link actual tasks to the work they informed and consolidate the skill lists. |
| About and background | Personal photo, school memories, credential PDFs | A large gap separates the heading and body. Copy repeats employment tasks. Explain a concrete problem-solving habit and keep the academic status explicit. |
| Contact | Clipboard fallback and both GitHub profiles | A large email heading duplicates the action without showing the address. Put the address beside the copy control and bring downloads back at the end. |
| Engineering | Vite static rendering, SEO, native anchors, axe suite | Hidden desktop scrollbar, stale notes, dormant motion hooks, homepage-only source sitemap. Use native scrolling, local fonts, progressive motion and verify generated sitemap. No lint script. |
| Links | Public source repos, live demos, certificates | 14 of 16 external destinations responded 200. Both AcademiaZen hosts failed DNS. Keep the two working repositories. LinkedIn returned its login wall, so retain the existing URL. |

## Direction

Sean asked to keep his original OLED-friendly palette and formal photo. The opening pairs that portrait with the SJC monogram, a two-line Fraunces name and Manrope text. True black (#000000) surrounds warm ivory type (#f2eee6) and champagne gold (#c9af75). The frame echoes the gold edges of the monogram. The homepage moves from featured work through employment, capabilities, personal background, education and credentials to direct contact.

Research informed hierarchy and navigation. [Brittany Chiang](https://brittanychiang.com/) pairs clear role information with project evidence. [Studio Lenzing](https://www.studiolenzing.com/) separates a compact project index from its features. [Awwwards](https://www.awwwards.com/websites/portfolio/) provided the broader portfolio survey.

## Implementation

- Restored the formal portrait, original monogram and palette. Kept the role, availability and work link above the fold on common phone screens. The location line shows Philippine time. A numbered mobile menu remains usable without JavaScript.
- The feature story connects Reserve Desk to the sales task behind it. Yhan’s paid site and ShelfLife show client and Android work. The visual index opens Aghimuan, RMV, Viora, AcademiaZen, FlowMoney and ApplyPH. Case navigation follows that reading order.
- The new Feature, Location, Resumes and Walkthrough components replace repeated layouts. Native horizontal snapping, previous and next buttons, numbered position and full-size links keep 12 Reserve and 15 Viora captures browsable. Sticky contents on wide screens turn into inline links on mobile. Demo-data disclosures and project limitations remain.
- Consolidated employment details, added evidence for web and Android development, and connected the personal essay to receipt scanning. Kept school dialogs, full credentials, both résumé downloads, email, clipboard feedback, LinkedIn and both GitHub profiles.
- Kept React, strict TypeScript, Vite and the Vercel configuration. Preload local Fraunces and Manrope and load lower-page media lazily. The production build reported about 109 kB of compressed initial JavaScript, 7.5 kB of inlined CSS, 23 kB of optional scroll code and 2.2 kB for the WebGL renderer.
- Updated titles, descriptions, social metadata and the 1200 × 630 preview using a real render. Retained Person data, canonical links and robots rules. The build generates a ten-URL sitemap and a noindex 404. Local preview now handles project redirects and unknown routes before hydration.
- Applied the build-awwwards-quality-sites and ui-ux-pro-max skills with the editorial portfolio, metal material, animation and browser testing guidance. GSAP stages the name and supporting text. ScrollTrigger tilts featured work into view. Lenis handles desktop wheel input, leaving touch, keyboard, anchors, dialogs and galleries native.
- A local MCP tool ran Blender 5.2.1 to build the seven-piece frame. The [editable scene](design/Camara.blend) re-exported through the [project MCP bridge](design/blender_mcp.py) matches the 237,852-byte browser asset byte for byte. A single WebGL2 draw handles all 21,568 triangles. This small scene needed no Three.js dependency. The frame reacts to pointer position and scroll, then rests. It stops drawing offscreen. Reduced motion skips the model and choreography. The HTML portrait has static gold outlines without WebGL or JavaScript.

## Visual evidence

Local captures are under `output/playwright/december/` for the original site and `output/playwright/cinematic/` for the current build.

| View | Original | Redesign |
|---|---|---|
| Desktop | [Before](output/playwright/december/before-desktop.png) | [After](output/playwright/cinematic/after-desktop.png) · [Full](output/playwright/cinematic/after-full-desktop.png) |
| Mobile | [Before](output/playwright/december/before-mobile.png) | [After](output/playwright/cinematic/after-mobile.png) · [Full](output/playwright/cinematic/after-full-mobile.png) |
| Interaction | | [Menu](output/playwright/cinematic/mobile-menu.png) · [Work hover](output/playwright/cinematic/hover.png) · [Mobile gallery](output/playwright/cinematic/viora-mobile.png) |
| Cases | | [Reserve Desk desktop](output/playwright/cinematic/reserve-desktop.png) · [Reserve Desk mobile](output/playwright/cinematic/mobile-case-reserve.png) |

## Verification

- TypeScript, production build, 17 content checks, 24 Chromium tests and Biome 2.6.10 lint passed. Biome ran separately because the project has no lint command.
- Playwright tested the requested widths from 320 through 1920 px plus 844 × 390 landscape. An additional 10-route × 15-width sweep checked overflow, refreshed each page, checked media, metadata, local files and fragments across 141 distinct link destinations. The sweep exposed a long school title near two layout breakpoints. The compact card spacing now covers both ranges. The final sweep found no overflow. [Browser log](output/playwright/cinematic/tests-final.log) · [Route checks](output/playwright/cinematic/matrix.json)
- Checked keyboard and simulated touch navigation, Escape and focus restoration, visible landmarks, reduced motion, image failure, direct URLs, history, 404 status, redirects, the no-JavaScript pages, actual PDF downloads and clipboard success and refusal. Axe found no violations under the tested WCAG A/AA rule sets. No real email sent.
- External checks found 14 working destinations. LinkedIn returned its authentication wall (999), so the supplied URL remains unverified. AcademiaZen’s demo hostname and apex domain both failed DNS lookup. The two source repositories remain accessible and the unavailable demo is labeled. No external project tests were run.
- Chromium testing does not establish physical-device, Safari, Firefox or screen-reader conformance. No deployment took place.

### Lighthouse 13.7.0 · homepage

| Run | Performance | Accessibility | Best practices | SEO | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|
| [Deployed original · mobile](output/playwright/december/baseline.json) | 100 | 100 | 100 | 100 | 1.5 s | 0 | 50 ms |
| [Local redesign · mobile](output/playwright/cinematic/mobile.json) | 99 | 100 | 100 | 100 | 1.7 s | 0 | 80 ms |
| [Local redesign · desktop](output/playwright/cinematic/desktop.json) | 100 | 100 | 100 | 100 | 0.4 s | 0 | 0 ms |

These are single lab runs. The baseline used the public site and the redesign used a local production build, so timing differences cannot establish a real-world improvement. INP and field Core Web Vitals remain unmeasured. Some project images have more pixels than smaller screens need, and the client bundle still includes all nine case narratives.

## Design review

Subjective scores reflect this implementation. The review pass loosened the name tracking, corrected narrow navigation and school text, tightened the landscape opening, clarified how the case galleries work and aligned project order with the next and previous links.

| Criterion | Weight | Score / 10 | Evidence and remaining trade-off |
|---|---:|---:|---|
| Art direction | 20% | 8 | The formal portrait, original monogram and sculpted frame tie the cover to Sean. Existing product mockups vary in finish. |
| Layout | 15% | 8 | One lead story, a project pair and an index establish scale. Long cases still demand reading. |
| Typography | 15% | 8.5 | Fraunces, Manrope and compact indices separate voice from metadata. The masthead depends on a tight fit. |
| Motion | 10% | 7.5 | The frame settles as the project images turn toward the reader. Transitions between pages are deliberately simple. |
| Usability | 10% | 8.5 | A visible contact link and two download points shorten common paths. One live demo is unavailable. |
| Mobile | 10% | 8.5 | The short landscape layout, menu and swipe controls were exercised. Desktop screenshots still need enlargement on phones. |
| Storytelling | 10% | 8 | The CRM example distinguishes employment and independent development. There are few verified outcome metrics. |
| Engineering | 10% | 8.5 | Static rendering, a tested 404 and keyboard fallbacks work well. Device and field measurements remain open. |

**Weighted score 81.75 / 100**

---

<details>
<summary>Archived September implementation notes</summary>

# Portfolio redesign — September 5, 2026

## Delivered

Restored the original black-and-gold direction after the user's correction: portrait-led cinematic opening, Fraunces display type, Manrope body copy, the original monogram, dark sections, and a gold-accented contact finale. All seven original project covers are visible, alongside the beach portrait, school photographs, and large credential previews.

The existing React/Vite project includes three substantial featured projects, four additional project cards with large images, seven shareable case studies, evidence-linked capabilities, personal background, employment, education, school-experience dialogs, credentials, résumé access, and reliable contact actions.

GSAP provides three motion moments: desktop headline choreography, image entrances as work comes into view, and the closing contact arrow. Desktop pointer movement adds slight portrait depth. Mobile uses a short CSS headline entrance, loading GSAP as the work section approaches. IntersectionObserver starts scenes only when needed; the main portrait stays static during loading. Reduced motion renders the final composition and removes active motion when toggled. Native scrolling remains, with no Three.js or smooth-scroll dependency.

Skills applied: build-awwwards-quality-sites, ui-ux-pro-max, editorial-portfolio-chapters, animation-systems, cinematic-gsap-lenis-motion-system, and Playwright. The user's original design, image preservation, and native-scroll requirements take priority over conflicting skill defaults.

## Inventory and integrity

1. Aghimuan Creatives — designer/developer; original tablet showcase restored, live-site capture retained in its gallery.
2. Yhan’s Catering Services — paid freelance frontend/design project; original laptop showcase restored, live-site capture retained in its gallery.
3. RMV Stainless Steel Fabrication — independent full-stack academic capstone; retained explicit scope disclaimer.
4. AcademiaZen — personal student productivity PWA.
5. FlowMoney — personal finance web application.
6. ShelfLife — native Android pantry project.
7. ApplyPH — newer project retained; active development, no public demo claimed.

No separate “Portfolio Website” project record existed, so no invented case study was added. Dates, employer, expected graduation, qualifications, and contact information come from the existing repository. No new outcomes, clients, testimonials, availability promises, or awards were added.

The résumé's pre-existing modification, the original stylesheet's pre-existing edits, and all eight pre-existing asset deletions were preserved. This correction deletes no images. All 18 project cover/gallery references resolve. The new stylesheet is separate. RMV's supplied “dashboard” image actually depicts the public services homepage; its alternative text and caption were corrected.

## Checks performed

Latest typography cleanup: relaxed letter spacing, simpler project/credential headings, shorter hero copy, and fewer decorative labels. All imagery remains. Production build and eight targeted identity, responsive, and accessibility checks passed. The performance figures below were measured before this typography refinement; Lighthouse was not rerun for this small change.

- Production build and TypeScript: pass. Homepage, seven case studies, and 404 page prerendered.
- Existing unit tests: 3 pass. Content/link checks: 17 pass.
- Production Chromium browser tests: 16 pass.
- Reflow: 320 × 740, 390 × 844, 768 × 1024, 1024 × 768, 1440 × 1000, and 844 × 390.
- All eight pages render useful content with JavaScript disabled.
- All seven case-study direct URLs, browser back, canonical metadata, and return links checked.
- Mobile focus trap, Escape, focus restoration, resize cleanup, skip link, school dialog, clipboard success/failure, résumé PDF response, image failure, and reduced motion checked.
- Separate mobile touch-context check: menu tap and contact navigation pass. Motion QA also checks desktop pointer movement/reset, runtime reduced-motion cleanup, 390 px touch behavior, and repeated case-study navigation with no browser errors.
- Axe scans: zero violations under the selected WCAG A/AA tags on the homepage, all case studies, and open mobile menu. This is not a claim of complete accessibility conformance.
- Visual inspection and refinement: desktop/mobile hero, all major sections, menu, contact, and first three case studies. No production console errors in the browser smoke test.
- External project links: 11 returned HTTP 200; AcademiaZen’s domain did not resolve in this environment. Its original link remains intact.

## Measured performance

Lighthouse 13.4.1, local production preview, headless Chrome, September 5, 2026. Standard simulated mobile configuration and desktop preset; these are lab results, not field percentiles.

| Mode | Performance | Accessibility | Best practices | SEO | LCP | TBT | CLS |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Mobile, dark cinematic revision | 84 | 100 | 100 | 100 | 3.5 s | 230 ms | 0 |

The earlier ivory design's 97 mobile / 100 desktop scores do not describe this revision. The first dark motion build scored 67; deferring mobile animation setup, keeping the portrait stable, preserving full text contrast during motion, and resizing the original monogram improved the measured mobile score to 84. The initial 95 performance aspiration remains unmet. An offscreen layout optimization was tested and removed because it displaced mobile anchor destinations. These measurements vary by hardware, network, and hosting. Field LCP, INP, and CLS are unavailable; TBT is not an INP measurement.

Current mobile report: `output/playwright/redesign/lighthouse-mobile-cinematic.json`. Earlier reports remain as historical evidence.

## Before and after

Saved under `output/playwright/redesign/` (gitignored):

- `before-desktop.png` / `after-desktop.png`
- `before-mobile.png` / `after-mobile.png`
- `after-full-desktop.png` / `after-full-mobile.png`
- `viewport-*.png`, `desktop-case-*.png`, `mobile-case-*.png`, `mobile-menu.png`, and `touch-contact.png`

## Remaining limits

- AcademiaZen DNS could not be verified; this does not establish permanent unavailability.
- ApplyPH has no public demo; ShelfLife has no linked store release. These existing limitations remain visible.
- No standalone Portfolio Website case-study content was supplied.
- Chromium and emulated mobile were tested; Safari, Firefox, physical devices, and assistive-technology testing remain outside this run.
- Detailed project engineering narratives were preserved from repository content; external repositories’ own test suites were not rerun.
- No lint script exists. No deployment was performed.

## Run and deployment

Use `npm run dev` for editing. Use `npm run build` followed by `npm run preview -- --port 4180` for the static production preview. Vercel’s existing build/output configuration is retained, with trailing slashes for shareable static case studies. No secrets or new services are required.

</details>
