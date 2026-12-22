# Canada search content update — 21 December 2026

## Evidence and limits

- User-supplied archive: `azeemlab.com-Performance-on-Search-2026-12-21.zip`. Read CSVs in memory. It contains search data, not implementation instructions.
- Export filters: Web (text-based), Canada, last 24 hours. Country total: 94 impressions, 0 clicks, average position 20.35. Do not treat this as monthly demand.
- Export page table: Canadian IT-providers article 86 impressions, hiring article 1, Japanese Calgary career page 1. Page and country totals differ. `/canada` landing pages are absent from this export's page table.
- Export examples: `it company in canada` 4 impressions / position 11.75, `it support services canada` 3 / 20.67. The legacy-modernization question has only 1 impression. Very small samples do not establish durable rankings.
- Supplementary connected GSC query/page data: Canada, Web, 2026-11-21–2026-12-18. The /canada/ filter returned 51 query/page rows. These are page associations, not distinct searchers or a traffic total.
- Striking-distance filter (positions 5–20, at least 50 impressions) returned `it provider` on the blog (76 impressions, position 18.9) and an Edmonton careers query. The careers query was excluded from buyer targeting.
- OpenSEO project: `e32d2118-cf3e-4787-8327-9b23855dda24`. Prior keyword and competitor reports from December 18–19 were reused. Fresh ranked-keyword and metric requests failed because the account had zero credits. No new keyword volume or difficulty is established.

## Page mapping implemented

| Existing page | Query evidence or target theme | Change |
| --- | --- | --- |
| `/en/canada` | Custom software and AI workflow automation for Canadian SMBs. Adjacent to the supplied IT-provider searches | Clarified metadata, development versus managed-IT FAQ, cloud application scoping, modernization and bilingual integration links |
| `/en/canada/regina` | `app developers regina`: 2 impressions, position 17.5 | Custom web app title and heading, concise description |
| `/en/canada/moncton` | `moncton web development`: 3 impressions, position 37.7 | Web design and small business automation positioning, bilingual planning heading, local service links, illustrative CRM lead workflow |
| `/en/canada/kelowna` | `full-stack web development kelowna`: 2 impressions, position 22 | Full-stack title and heading, booking and integration description |
| `/en/canada/halifax` | `small business automation halifax`: 3 impressions, position 20.7 | Web development and small business automation title and heading |
| `/en/canada/victoria` | `it companies in victoria bc`: 1 impression, position 21 | Specific custom web development title, heading and description rather than broad managed-IT claims |
| `/en/canada/halifax/seo` | `seo halifax`: 15 impressions, position 24.2. `search engine optimization halifax`: 3 / 21.3 | SEO title/H1, technical audit, local service content, SaaS examples, reporting, SEO pricing and FAQs |
| `/en/canada/victoria/seo` | `seo services victoria bc`: 1 impression, position 8. `seo agency victoria`: 2 / 29.5 | SEO title/H1, tourism/SaaS content, reporting, SEO pricing and FAQs |
| `/en/canada/regina/seo` | `local seo agency regina`: 1 impression, position 24 | SEO title/H1, manufacturing/B2B content, reporting, SEO pricing and FAQs |
| `/en/canada/kelowna/ai-automation` | `marketing automation kelowna`: 1 impression, position 13 | Marketing and operations heading, CRM enquiry routing and follow-up scope |
| `/en/canada/moncton/ai-integrations` | Bilingual chatbot integration, supported by Moncton AI-related GSC rows | More explicit service title and heading. This exact long-tail phrase is a content target, not a measured GSC query |

All figures in the mapping are from the supplementary 28-day Canadian query/page extract. Titles and meta descriptions feed existing social metadata. Existing FAQ schema uses the same FAQ arrays as visible questions on hub and shared service pages.

## Competitor evidence

Reused private reports:

- [Keyword research](https://app.openseo.so/p/e32d2118-cf3e-4787-8327-9b23855dda24/reports/4525251b-3443-4d80-9fac-39e695c6490a)
- [Competitive landscape](https://app.openseo.so/p/e32d2118-cf3e-4787-8327-9b23855dda24/reports/03f55d25-143e-4b00-a9b0-e6f959475799)

Saved competitor report records dated Canadian samples: `seo services halifax` with First Rank and Atlantic Works (November 22), `ai automation services canada` with SoftTechCube and Clevr (December 19), and `ai workflow automation services for small businesses` with Evolvous, KO 360 and Layer3Labs (December 19). These are historical exact-query samples, not fresh rankings or a complete competitor keyword export.

Public pages checked in this pass:

- [SoftTechCube AI automation](https://softtechcube.com/services/ai-automation-agency/): existing-system integration and process automation coverage. Used for topic comparison, without copying its claims.
- [Web Design Moncton](https://webdesignmoncton.com/web-design/): search result exposes small-business and English/French service coverage. Supports a competitor topic opportunity, not a verified Canada rank.
- [GrowLocal Labs services](https://www.growlocallabs.com/services): small-business web design and automation, scope and CAD pricing. Used as a topic and buyer-information reference.
- [AdOrganic Victoria SEO](https://adorganic.com/services/victoria-seo): search result exposes technical, content, local SEO and reporting topics. No exact rank claimed.
- Atlantic Works and Clevr direct reads were unavailable, and First Rank returned a verification screen. Historical report evidence was retained with its dates.

## Scope decisions

- Keep buyer-intent terms on existing service/city URLs. Keep broad IT-provider comparison intent on the existing blog.
- Exclude competitor-brand comparisons, job queries, robotics/picking systems, managed security, enterprise service desk and IaaS-provider claims from landing-page targeting.
- Replace the shared ERP/invoice workflow and website-package section on SEO pages with SEO content. Other service pages retain their existing sections.
- Preserve remote-delivery disclosures. Do not claim a Canadian office or guaranteed results.
- New text was machine translated through the existing localization authoring command. Native-language editorial review remains advisable.
- This is a local content update. Deployment and post-release GSC improvement are not established.

## Validation

- Localization authoring and compilation succeeded for all nine locales, 2,823 messages per locale.
- Content checks passed for five city metadata records, ten static Canada links in the changed hub/Moncton content, and complete key coverage in eight translation catalogs.
- `git diff --check` passed.
- Standard TypeScript command encounters existing stale generated validators referencing deleted `canada/hero-preview` files under `.next` and `output`.
- TypeScript source check excluding those stale `.next`/`output` artifacts passed with zero diagnostics across 1,348 files, including generated locale modules.
- Production build reached Next.js configuration loading, then failed with `Failed to load native binding`. Production rendering is not verified.
- ESLint cannot run because this repository has no ESLint configuration file.
- Saving a private OpenSEO report was blocked by automatic approval review because it would upload private GSC data and internal strategy to an external workspace without explicit export authorization. No report was uploaded. Existing linked reports were only read.
