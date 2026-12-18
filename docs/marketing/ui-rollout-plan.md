# AzeemLab UI rollout plan

## Goal and source of truth

Apply the approved `/new-ui-page` visual language to the existing site routes. Keep the current content, links, forms, SEO metadata, and case-study data attached to their existing pages. Update the existing page and component implementations; reuse the current project structure.

The preview supplies the visual direction: dark green and warm coral accents, layered section backgrounds, distinct project cards, restrained motion, MUI controls, and responsive layouts. The five new screenshots in `public/images/new-ui/profile-image-*.jpg` appear in a separate gallery on `/portfolio`. Named case studies and result claims continue to come from `src/lib/data.ts`.

## Implementation order

| Phase | Existing files and routes | Work | Exit check |
| --- | --- | --- | --- |
| 1. Shared foundation | `src/app/layout.tsx`, `src/templates/RootLayout.tsx`, `src/styles/globals.css`, `src/components/layout/*`, `src/components/ui/*` | Move the preview's MUI theme, typography, spacing, colors, shadows, buttons, cards, form controls, focus states, and reduced-motion rules into shared styles and components. Update the existing header, footer, and mobile navigation. | Main and localized pages render with one consistent shell; navigation and language switching work. |
| 2. Primary agency pages | `/`, `/about`, `/services`, `/services/[slug]`, `/portfolio`, `/portfolio/[slug]`, `/process`, `/contact` | Apply the new section patterns and backgrounds to existing components and pages. Reuse service and project data. Make the five supplied portfolio screenshots responsive and let visitors open the complete image. | Every primary route keeps its content, links, metadata, and usable mobile layout. Contact form still submits. |
| 3. Conversion pages | `/pricing/plan_detail/business`, `/partners`, `/careers`, `/careers/[slug]`, `/guest-post` | Update cards, forms, empty states, CTAs, and page headers using the shared component styles. | Pricing and application flows still work, including validation and confirmation states. |
| 4. Content and regional pages | `/blog`, `/blog/[slug]`, `/blog/posts/[slug]`, `/canada`, `/canada/[city]`, `/canada/[city]/[service]`, Regina routes, `/privacy`, `/terms` | Carry the same typography, cards, images, and responsive shell across long-form and location pages. Preserve article content and location-specific copy. | Posts, city/service paths, structured data, and legal text render correctly. |
| 5. Locale and release pass | `scripts/localize.mjs`, `translations/*.json`, `src/generated/*`, `src/proxy.ts`, `src/app/sitemap.ts`, `src/app/robots.ts` | Compile the nine locales after shared-component changes, review missing strings, and check route redirects and metadata. Keep `/new-ui-page` as a noindex design preview until the main routes are accepted. | Production build passes; canonical routes, locale redirects, robots directives, and sitemap entries are correct. |

## Component work

- Promote the preview's local MUI theme and `AppRouterCacheProvider` usage to the shared application shell so buttons, tabs, accordions, drawers, and focus states behave consistently.
- Update the existing `Button`, `Card`, `Input`, header, and footer components in place. Use MUI primitives where they simplify behavior; keep CSS Modules for the custom gradients and decorative backgrounds.
- Keep image paths and text data in existing content sources. Avoid repeating layout markup across service, project, blog, and location pages.
- Use `next/image` with appropriate sizes for project screenshots and service visuals. Check that meaningful images have descriptive alt text.

## Review gates for each phase

1. Review desktop, tablet, and mobile layouts, including long titles and narrow widths.
2. Check keyboard navigation, visible focus, color contrast, reduced-motion behavior, and form error states.
3. Verify all existing internal URLs, external links, forms, and buttons.
4. Run localization compilation, TypeScript, and a production build. Spot-check at least one non-English locale.
5. Compare page metadata, canonical URLs, structured data, and indexing directives before and after the UI change.

## Portfolio content follow-up

The five supplied screenshots are presented as visual examples with industry labels. Exact client names, public URLs, dates, and approved result statements can be attached to existing case-study records once those details are supplied. No performance figures are inferred from the images.
