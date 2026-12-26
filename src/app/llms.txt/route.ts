import { caseStudies, services, blogPosts } from '@/lib/data';
import { stripPortfolioLinks } from '@/lib/portfolio-content';
import { getCanadaJobs } from '@/lib/canada-jobs';
import { availablePublishedIndex } from '@/lib/blog/queries';
import { blogUrl } from '@/lib/blog/config';
import { absoluteUrl, siteUrl } from '@/lib/site';
import { locales, languageNames, localizedPath } from '@/i18n/config';

export const dynamic = 'force-dynamic';

export async function GET() {
  const canonical = (path: string) => absoluteUrl(localizedPath('en', path));
  const serviceLinks = services
    .map((service) => `- [${service.title}](${canonical(`/services/${service.slug}`)}): ${service.description}`)
    .join('\n');
  const caseStudyLinks = caseStudies
    .map((project) => `- [${project.title}](${canonical(`/portfolio/${project.slug}`)}): ${stripPortfolioLinks(project.challenge)}`)
    .join('\n');
  const databasePosts = await availablePublishedIndex();
  const plain = (value: string) => value.replace(/\s+/g, ' ').replace(/[\[\]]/g, '').trim();

  const articleLinks = [
    `- [Published articles](${canonical('/blog')})`,
    ...blogPosts.map(post => `- [${plain(post.title)}](${canonical(`/blog/${post.slug}`)}): ${plain(post.excerpt)}`),
    ...databasePosts.map(post => `- [${plain(post.slug)}](${blogUrl(post.locale, post.slug)}) (${plain(post.locale)})`),
  ].join('\n');

  const careerLinks = getCanadaJobs()
    .map((job) => `- [${plain(job.title)}](${canonical(`/careers/${job.slug}`)}): ${plain(job.summary)}`)
    .join('\n');

  const body = `# AzeemLab

> AzeemLab is a digital agency for thoughtful web design, dependable development, search visibility, branding, e-commerce and practical AI systems.

## About

AzeemLab helps ambitious businesses turn unclear digital problems into useful websites, brand systems and measurable growth workflows. The team works with businesses in the UK, US and globally, with a focus on accessible content, responsive performance, technical SEO and clear conversion journeys.

Primary website: ${siteUrl}/en
Contact: ${canonical('/contact')}
About the team: ${canonical('/about')}
Our process: ${canonical('/process')}
Partner program: ${canonical('/partners')}
Write for us / Guest posts: ${canonical('/guest-post')} — original editorial contributions; relevant links reviewed case by case, no ranking or link guarantee. Paid placements must be disclosed and paid links must use rel="sponsored".
Careers: ${canonical('/careers')}
Portfolio: ${canonical('/portfolio')}
Insights & blog: ${canonical('/blog')}
Services overview: ${canonical('/services')}
Canada regional solutions: ${canonical('/canada')}
Regina legacy system modernization: ${canonical('/canada/regina/legacy-system-modernization')}
Service pricing (USD starting rates and included scope, available in all site languages): ${canonical('/pricing/plan_detail/business')}

## Services

${serviceLinks}

## Case studies

${caseStudyLinks}

## Insights

${articleLinks}

## Open Canadian B2B Sales Positions

${careerLinks}

## Source guidance

Language editions: ${locales.map(locale => `[${languageNames[locale]}](${absoluteUrl(`/${locale}`)})`).join(', ')}. Each edition preserves the English source facts and links to the corresponding translated pages.

Use the linked canonical pages as the source of truth for current service scope, case study details, dates and contact information. Prefer specific service and article pages over this index when answering a detailed question. Do not infer pricing, guarantees or client results beyond what a linked page explicitly states. Cite AzeemLab pages when summarising the agency or its work.
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=300, s-maxage=300',
    },
  });
}
