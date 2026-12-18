# Canada hub: soft UI refinement

Implemented on `/canada` (localized URL `/en/canada`) on 13 December 2026.

## Design decisions and research

The approved image establishes the direction: cool grey surfaces, subtle raised edges, teal actions and circular relief illustrations. The implementation gives the actual content more room than the generated image.

- **Cards:** separate related services into consistent, fully linked cards; keep the main services prominent. Nielsen Norman Group describes cards as containers for related information and entry points, rather than a replacement for every list: https://www.nngroup.com/articles/cards-component/.
- **Spacing and paragraphs:** use a 1200px content container, 104px desktop / 64px phone section padding, 24–28px grid gaps, bounded introductory paragraphs and 1.7–1.85 body line height. USWDS recommends using less whitespace within groups and more between groups: https://designsystem.digital.gov/components/typography/.
- **Buttons:** use one primary and one secondary style, visible focus outlines and at least 52px height for page CTA buttons. WAI explains why larger targets reduce accidental activation: https://www.w3.org/WAI/WCAG21/Understanding/target-size.
- **Tables:** retain semantic tables, captions, column and row headers. Use locally scrollable, keyboard-focusable regions instead of shrinking text or overflowing the page. WAI table structure guidance: https://www.w3.org/WAI/tutorials/tables/ and https://www.w3.org/WAI/tutorials/tables/two-headers/.
- **Delivery:** four numbered steps connected horizontally on desktop and vertically on phones. Descriptions remain visible.
- **Pricing:** use the existing `src/lib/pricing.ts` data, not the generated image's example plan names, inclusions or service prices. Highlight Growth with a subtle teal border; keep all package buttons aligned.
- **FAQ:** retain native `details` / `summary`, open the first answer initially, and provide separate questions with generous spacing. Accordions support scanning and progressive disclosure: https://www.nngroup.com/articles/accordions-on-desktop/.
- **Motion:** no scroll-triggered hiding or reveal dependencies; reduced-motion preference disables hover movement and transitions.

## Figma reference

Editable component and spacing reference using Simple Design System button, card and accordion instances, refined with the Canada colours and content:

https://www.figma.com/design/Ix1Ko6xpkKeA0vyQV5pCdQ?node-id=4-314

This is a component reference, not a full-page export of the implementation. The code and browser screenshots are the complete page. The site's existing Arial stack is retained; Inter is used in the Figma reference because Arial is not available on that canvas.

## Implementation scope

- `src/app/canada/page.tsx`: hero, map/city navigation, KPI cards, section navigation, services, featured Regina hub, city and CMA tables, delivery, pricing, care plan, FAQ and CTA.
- `src/app/canada/page.module.css`: isolated responsive tokens and styles; shared header, footer and other regional pages are unaffected.
- `public/images/canada/outline.svg`: lightweight vector based on Natural Earth's public-domain 1:110m country geometry, projected with Lambert conformal conic; city markers use projected coordinates. Source: https://github.com/nvkelso/natural-earth-vector/blob/master/geojson/ne_110m_admin_0_countries.geojson. Natural Earth public-domain terms: https://www.naturalearthdata.com/about/terms-of-use/.
- Added 12 source strings and their translations across eight target locales; regenerated all nine locale outputs. These authored translations have not had native-speaker review.

Metadata, JSON-LD, FAQ content, city destinations and shared pricing values are preserved. The old market-statistics sidebar, unsourced Lighthouse score and manufacturing-spend figure are omitted from the redesigned page. The delivery panel now emphasizes existing SLA and ownership content.

## Validation

- TypeScript no-emit check passed before and after localization generation.
- All nine locale catalogs compiled successfully.
- Browser HTTP 200, one H1 and parseable JSON-LD on the updated `/en/canada` development page.
- Responsive browser review at 1440, 1024, 820, 768, 540, 390 and 320px: no page overflow; all three tables remain within local scroll containers.
- All seven page CTA buttons measured 52px high at 390px.
- Table scroll responds to ArrowRight after keyboard focus. FAQ responds to click and Enter.
- Browser screenshots: ignored `output/playwright/canada/`; validation scripts are local review artifacts, not additional project dependencies.

Applied locally. No commit, push or production deployment is included.
