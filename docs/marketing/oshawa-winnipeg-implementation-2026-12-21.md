# Oshawa and Winnipeg service pages

## Routes and intent

- `/en/canada/oshawa`: AI workflow automation, enquiry-to-CRM handoffs and document processing. Targets the observed `ai automation oshawa` query and related service phrases naturally in headings, body copy and FAQs.
- `/en/canada/winnipeg`: custom AI software development, approved knowledge assistants and existing-system integration. Targets `custom ai software winnipeg` and `business process automation company winnipeg`.
- Keyword evidence and publication briefs: `canada-page-opportunities-2026-12-21.md` and its keywords CSV.
- One focused page per city. No extra city/service subpages or duplicate general guides were added.

## Design and content

Reused the existing Canada palette, CTA styles and breadcrumb treatment. Adapted the supplied Moxie reference into a single dark editorial workflow section with serif type, periwinkle emphasis and hairline dividers, plus restrained bordered content panels. The page remains visually related to the existing Canada pages.

The reference was treated as design material. No reference header, navigation system or footer was copied. Existing site header and footer components were not edited.

Each page has a hero, problems/use cases, illustrative workflow with expandable exception handling, deliverables, city-specific fit guidance, delivery process, CAD pricing and buy/build guidance, FAQs and a contact section. No fabricated local clients, results, testimonials, offices or compliance guarantees were added.

Starting CAD pricing is read from the existing shared service bands. Workflow examples are explicitly illustrative. FAQ structured data uses the same array as visible FAQs. Each page has Service and BreadcrumbList structured data and existing metadata-helper social/canonical handling.

Added discoverable links from the Canada hub and both routes to the localized sitemap. Fixed the hub ownership paragraph to find its FAQ by question instead of a numeric index that had shifted after the earlier FAQ additions.

## Localization

Both routes are included by the existing localization compiler. Machine translations and compilation completed for nine locales, 2,952 source messages per locale. Native-language editorial review remains useful.

## Validation

- Both English routes returned HTTP 200 with exactly one H1 in initial HTML.
- Exact production-origin `/en/canada/...` canonicals, social titles, Service/BreadcrumbList and five FAQ entries per page were verified from HTML.
- Source TypeScript check passed with zero diagnostics across 1,378 files, excluding existing stale `.next`/`output` validators.
- Browser layout review completed at 1440, 1024, 768, 390 and 320px, including reduced motion at the narrowest size. Default header/footer appeared in the actual preview.
- Browser interaction checks passed for both pages at 1440, 390 and 320px: no document overflow, example anchor navigation, Enter activation of the exception disclosure, retained keyboard focus, FAQ expansion and localized contact links.
- Darkened a text link after the contrast review and increased its target height. Serif and italic treatments are intentional selections from the supplied reference. The measured development page weight includes Next.js development tooling and is not a production transfer budget.
- Header/footer source files were not edited. No form was submitted and no deployment was performed.
- Preview used an isolated Next.js output directory to avoid disturbing the existing development server. Review artifacts are under the ignored `output/canada-page-review/` directory.


## Expanded revision after design feedback

Both pages now contain 14 content sections. Measured from rendered main content: Oshawa 1,544 words, Winnipeg 1,471 words. Counts exclude the default header/footer.

Oshawa retains a split operations-focused hero and adds a four-workflow service catalogue, industry scenarios, integration responsibilities, a prioritization worksheet and post-launch ownership. Winnipeg now uses a centered serif hero with a full-width architecture panel, asymmetric product options, a build-versus-buy comparison, an evaluation framework, data planning and a project brief. The default shell is unchanged.

Competitor structure references reviewed on this revision:
- https://chromex.ca/ai-automation/oshawa/ — public search content showed service breakdowns and operating examples.
- https://verexa.ca/services/ai-automation/oshawa — public search content showed industry workflow and integration context.
- https://www.originai.ca/ — live page showed decision support, workflow development and ongoing improvement themes.

New text and diagrams are original, with examples explicitly illustrative. Competitor client logos, testimonials, performance claims and contractual promises were not reused.

Validation: both routes returned HTTP 200, nine locale catalogs compiled (3,073 messages each), source TypeScript returned zero diagnostics, and both pages were reviewed at 1440/1024/768/390/320px. Review screenshots are under output/canada-page-review/*-expanded/.
