import rawJobs from '@/data/canada-jobs.json';
import { absoluteUrl, siteUrl } from './site';

export interface CanadaJobService {
  name: string;
  description: string;
}

export interface CanadaJobFaq {
  question: string;
  answer: string;
}

export interface CanadaJobSeo {
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  primaryKeyword: string;
  datePosted: string;
  validThrough: string;
}

export interface CanadaJob {
  slug: string;
  id: string;
  title: string;
  department: string;
  city: string;
  province: string;
  provinceCode: string;
  country: string;
  locationLabel: string;
  jobType: string;
  employmentType: string;
  compensation: string;
  commissionRate: string;
  languageRequirement: string;
  frenchRequired: boolean;
  bilingualNote: string | null;
  summary: string;
  aboutRole: string;
  targetIndustries: string[];
  responsibilities: string[];
  servicesToSell: CanadaJobService[];
  offers: string[];
  requirements: string[];
  faqs: CanadaJobFaq[];
  seo: CanadaJobSeo;
}

const jobs = rawJobs as CanadaJob[];

export function getCanadaJobs(): CanadaJob[] {
  return jobs;
}

export function getCanadaJobBySlug(slug: string): CanadaJob | undefined {
  return jobs.find((job) => job.slug === slug);
}

export function getCanadaJobSlugs(): string[] {
  return jobs.map((job) => job.slug);
}

/**
 * Builds a Schema.org JobPosting + FAQPage + BreadcrumbList graph for SEO, AEO, and GEO.
 */
export function buildCanadaJobJsonLd(job: CanadaJob) {
  const pageUrl = absoluteUrl(`/careers/${job.slug}`);
  const careersUrl = absoluteUrl('/careers');

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'JobPosting',
        '@id': `${pageUrl}#job-posting`,
        title: job.title,
        description: `${job.summary} ${job.aboutRole}`,
        identifier: {
          '@type': 'PropertyValue',
          name: 'AzeemLab',
          value: job.id,
        },
        datePosted: job.seo.datePosted,
        validThrough: job.seo.validThrough,
        employmentType: job.employmentType,
        hiringOrganization: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: 'AzeemLab',
          sameAs: siteUrl,
          logo: `${siteUrl}/brand-mark.svg`,
        },
        jobLocation: {
          '@type': 'Place',
          address: {
            '@type': 'PostalAddress',
            addressLocality: job.city,
            addressRegion: job.provinceCode,
            addressCountry: job.country,
          },
        },
        applicantLocationRequirements: {
          '@type': 'Country',
          name: 'Canada',
        },
        directApply: true,
        industry: 'Information Technology, Web Design, and AI Automation',
        occupationalCategory: '41-3091.00',
        qualifications: job.requirements.join(' '),
        responsibilities: job.responsibilities.join(' '),
        jobBenefits: job.offers.join(' '),
        url: pageUrl,
      },
      {
        '@type': 'FAQPage',
        '@id': `${pageUrl}#faq`,
        mainEntity: job.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: siteUrl,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Careers',
            item: careersUrl,
          },
          {
            '@type': 'ListItem',
            position: 3,
            name: `${job.city}, ${job.provinceCode}`,
            item: pageUrl,
          },
        ],
      },
    ],
  };
}
