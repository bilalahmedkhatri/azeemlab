import type { MetadataRoute } from 'next';
import { services, caseStudies, blogPosts } from '@/lib/data';
import { getCanadaJobSlugs } from '@/lib/canada-jobs';
import { canadaCityPaths } from '@/lib/canada-cities';
import { availablePublishedIndex } from '@/lib/blog/queries';
import { blogUrl } from '@/lib/blog/config';
import { absoluteUrl } from '@/lib/site';
import { agencyVisual, serviceShowcaseVisuals, articleVisuals } from '@/lib/visuals';
import { locales, localizedPath } from '@/i18n/config';
import { languageAlternates } from '@/i18n/urls';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const paths = [
    '/', '/about', '/services', '/portfolio', '/blog', '/careers', '/process', '/partners', '/guest-post', '/contact', '/privacy', '/terms', '/pricing/plan_detail/business',
    '/canada', '/canada/oshawa', '/canada/winnipeg', '/canada/regina/legacy-system-modernization',
    ...canadaCityPaths(),
    '/services/lead-follow-up-automation', '/services/analytics-setup',
    '/services/legacy-system-modernization', '/services/nonprofit-web-design',
    ...services.map(service => `/services/${service.slug}`),
    ...services.flatMap(service => (service.locationPages || []).map(location => `/services/${service.slug}/${location.slug}`)),
    ...caseStudies.map(project => `/portfolio/${project.slug}`),
    ...blogPosts.map(post => `/blog/${post.slug}`),
    ...getCanadaJobSlugs().map(slug => `/careers/${slug}`),
  ];
  // Do not invent modification dates for pages with no maintained revision date.
  const localizedEntries = [...new Set(paths)].flatMap(path => locales.map(locale => {
    const slug = path.split('/').pop() || '';
    const image = path === '/' ? agencyVisual.src
      : path.startsWith('/blog/') ? articleVisuals[slug]?.src
      : /^\/services\/[^/]+$/.test(path) ? serviceShowcaseVisuals[slug]?.src
      : path.startsWith('/portfolio/') ? caseStudies.find(project => project.slug === slug)?.heroImage
      : undefined;
    return { url: absoluteUrl(localizedPath(locale, path)), alternates: { languages: languageAlternates(path) }, ...(image ? { images: [absoluteUrl(image)] } : {}) };
  }));
  const posts = await availablePublishedIndex();
  return [...localizedEntries, ...posts.map(post => ({
    url: blogUrl(post.locale, post.slug),
    lastModified: post.updated_at || post.published_at,
    alternates: { languages: { [post.locale]: blogUrl(post.locale, post.slug) } },
  }))];
}
