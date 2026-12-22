import Link from 'next/link';
import type { CanadaCity, CityFaq } from '@/lib/canada-cities';
import { formatCad, pricingFootnote, serviceBands } from '@/lib/pricing';
import base from '@/app/canada/page.module.css';
import styles from './CanadaRegional.module.css';

export function seoServiceFaqs(city: CanadaCity): CityFaq[] {
  return [
    {
      question: `What does technical SEO for a ${city.name} business include?`,
      answer: 'We review crawl access, index coverage, canonical URLs, redirects, internal links, structured data and page performance. The first deliverable is a prioritised list of issues, affected URLs and proposed fixes. Your written scope confirms which fixes and content changes are included.',
    },
    {
      question: `Can you help with local SEO in ${city.name}?`,
      answer: 'We plan useful service pages around your actual service area and customer questions. For businesses eligible for a Google Business Profile, profile work can be scoped separately. We confirm your location, service area and business details before proposing local changes.',
    },
    {
      question: 'How do you measure SEO progress?',
      answer: 'We record a Search Console baseline, log the pages changed and compare clicks, impressions and enquiries over comparable periods. We separate branded and service searches where data allows. Rankings and traffic are not guaranteed.',
    },
    {
      question: 'Can you improve our current website without rebuilding it?',
      answer: 'Often, yes. We first check access to the site, Search Console and the publishing system. A focused technical or content update may be enough. We recommend a rebuild only when the current platform prevents the agreed work.',
    },
    {
      question: `Do you have a physical SEO office in ${city.name}?`,
      answer: 'We deliver remotely and do not claim a local office. Your proposal sets meeting times, responsibilities, deliverables and review points.',
    },
  ];
}

export function SeoServiceSections({ city }: { city: CanadaCity }) {
  const band = serviceBands.find((item) => item.slug === 'seo')!;
  return (
    <>
      <section className={base.section} id="seo-plan">
        <div className={base.wrap}>
          <div className={base.sectionHead}><div><h2>Search engine optimization for {city.name} businesses</h2><p>Start with the pages and searches that matter to your customers.</p></div></div>
          <div className={styles.split}>
            <div>
              <h3>Technical SEO and index coverage</h3>
              <p>Check whether important pages can be crawled and indexed. Review canonical URLs, redirects, broken links and page performance. Fix barriers before adding more pages.</p>
              <h3>Local service pages and internal linking</h3>
              <p>Map each service to an existing page. Explain who it helps, what is included and how to enquire. Connect related pages with descriptive links and keep business details consistent.</p>
            </div>
            <div>
              <h3>Content for customer decisions</h3>
              <p>{city.slug === 'halifax'
                ? 'For Halifax tech and SaaS teams, explain use cases, integrations and implementation questions. For local service businesses, make scope, service area and the next step clear.'
                : city.slug === 'victoria'
                  ? 'For Victoria tourism businesses, make booking information and seasonal services easy to find. For SaaS teams, connect product and use-case pages to buyer questions.'
                  : 'For Regina manufacturers and agribusiness suppliers, organise product specifications, dealer information and service pages around the questions buyers ask.'}</p>
              <h3>Reporting tied to changed pages</h3>
              <p>Record a Search Console baseline and a dated change log. Compare relevant queries, clicks and enquiries after recrawling, using comparable periods and allowing for seasonality.</p>
            </div>
          </div>
          <h3>What an initial SEO audit looks like</h3>
          <p>Illustrative example: a service page receives impressions but few visits. We check the query intent, title, visible content and indexing first. We propose a focused edit, record its release date and review the same query and page after enough data accumulates. This describes a review process, not a client result.</p>
          <Link href="/contact" className={base.primary}>Request a {city.name} SEO audit</Link>
        </div>
      </section>
      <section className={`${base.section} ${base.tintedSection}`} id="pricing">
        <div className={base.wrap}>
          <div className={base.sectionHead}><div><h2>SEO audit and ongoing work in CAD</h2><p>{band.range}</p></div></div>
          <p>An SEO audit starts at {formatCad(band.starter)}. Agree the pages to review, deliverables and access before work begins. Ongoing work is quoted separately based on the agreed fixes, content and reporting.</p>
          <p>{pricingFootnote}</p>
          <Link href="/contact" className={base.secondary}>Discuss your SEO scope</Link>
        </div>
      </section>
    </>
  );
}
