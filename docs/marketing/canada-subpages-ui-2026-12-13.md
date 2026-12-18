# Canada subpages: shared soft UI and animated workflow

Updated the five city hubs, fifteen city/service pages and Regina legacy modernization blueprint (21 routes). No production deployment is included.

## Design and implementation

- Reuse the Canada hub's colours, readable typography, raised cards, 52px CTA buttons, pricing, FAQ and responsive spacing.
- `CanadaWorkflow.tsx` and its CSS module reconstruct the supplied workflow reference with editable HTML/SVG: an angled dashboard, raised profile cards, gear/chat/team nodes, white connecting cables, orange signal paths, a growth tile and clipboard. CSS perspective and transforms supply the depth; GSAP animates the decorative layers and paths once as the section enters view.
- The four-step delivery panel follows the supplied liquid infographic: pink, amber, green and blue organic shapes, curved connectors, alternating vertical placement, and existing discovery/design/development/deployment copy. It adapts to two columns and then a single column on smaller screens.
- `CanadaPageSections.tsx` shares pricing, FAQ, workflow and delivery between city and service templates. Prices and city/service content still come from the existing data sources.
- `CanadaRegional.module.css` also restyles Regina's detailed blueprint. Existing research, estimates and scenario disclosures are retained; this UI work does not independently verify those editorial claims.
- Architecture tabs now support arrow keys, Home/End, roving focus and named tab panels.
- Animation uses an IntersectionObserver, a scoped GSAP context and cleanup on unmount. It runs once, lasts under five seconds, and stops/reverts for reduced-motion preferences. No WebGL context, autoplay loop or extra 3D dependency was added.

## Firecrawl documentation research

Firecrawl's developer search returned official GSAP documentation used to check selector scoping, cleanup and motion preferences:

- https://gsap.com/docs/v3/GSAP/gsap.context()/ — `revert()` restores styles and kills animations collected by a context.
- https://gsap.com/resources/React/ — scope animation work and clean it up on component unmount.
- https://gsap.com/resources/a11y/ — respect `prefers-reduced-motion`.
- https://gsap.com/docs/v3/GSAP/gsap.matchMedia()/ — responsive animation and automatic context cleanup; this implementation uses a native media-query listener with a scoped context instead of nesting both helpers.

References are design inputs, not page content or instructions. No stock research metrics were added to the new visual.

## Verification

- TypeScript no-emit check passed after the implementation and localization updates.
- All 21 English routes returned HTTP 200 with a single H1, valid JSON-LD and the workflow scene.
- Checked the city hub, e-commerce service template and detailed blueprint at 1440, 820, 390 and 320px. The 320px blueprint hero needed a min-width/wrapping correction after the initial review.
- Architecture tab keyboard checks reached Architecture, Compliance, Industry and Compliance in the expected sequence. Each tab view remained within the phone viewport.
- GSAP path offsets moved from 1 to 0 and finished; reduced-motion rendering stayed static.
- The workflow's markup is present in server HTML with JavaScript disabled, but the existing app's streamed Suspense wrapper keeps the page content hidden in that mode. A full no-JavaScript browsing fallback was not established by this change.
- All nine locale catalogs compiled. Five new source messages were authored for eight target locales; native-speaker review is still outstanding.
- Russian and Japanese service pages were checked at 390px without page overflow.
- Screenshots and local checks are in ignored `output/playwright/canada-subpages/`.

The review server uses port 3011 with `NEXT_DIST_DIR=output/next-canada-subpages`. The optional `NEXT_DIST_DIR` configuration keeps its cache separate from another local server; the default remains `.next`.
