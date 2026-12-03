import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Clock,
  Linkedin,
  Mail,
  MapPin,
  Briefcase,
  Sparkles,
} from 'lucide-react';
import {
  getCanadaJobs,
  getCanadaJobBySlug,
  getCanadaJobSlugs,
  buildCanadaJobJsonLd,
} from '@/lib/canada-jobs';
import { createPageMetadata, absoluteUrl } from '@/lib/site';
import { JSONLD } from '@/components/SEO/JSONLD';
import { CanadaJobApplyCard } from '@/components/careers/CanadaJobApplyCard';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getCanadaJobSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const job = getCanadaJobBySlug(slug);

  if (!job) {
    return { title: 'Position Not Found | AzeemLab' };
  }

  const base = createPageMetadata(
    `/careers/${job.slug}`,
    job.seo.metaTitle,
    job.seo.metaDescription
  );

  return {
    ...base,
    keywords: job.seo.keywords,
  };
}

function formatPosted(dateStr: string) {
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('en-CA', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

// Renders a sentence as prose, bolding a leading "Label:" when present.
function withLead(text: string) {
  const idx = text.indexOf(': ');
  if (idx > 0 && idx <= 60 && !text.slice(0, idx).includes('.')) {
    return (
      <>
        <span className="font-semibold text-slate-900">{text.slice(0, idx)}:</span>{' '}
        {text.slice(idx + 2)}
      </>
    );
  }
  return text;
}

function ProseItems({ items }: { items: string[] }) {
  return (
    <div className="mt-4 space-y-3">
      {items.map((item) => (
        <p key={item} className="text-[15px] leading-relaxed text-slate-700">
          {withLead(item)}
        </p>
      ))}
    </div>
  );
}

const sectionClass = 'mt-10 border-t border-slate-200 pt-10 first:mt-0 first:border-0 first:pt-0';
const headingClass = 'font-heading text-xl font-bold text-slate-900';

export default async function CareerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const job = getCanadaJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const allJobs = getCanadaJobs();
  const otherJobs = allJobs.filter((item) => item.slug !== job.slug);
  const jsonLd = buildCanadaJobJsonLd(job);

  const shareUrl = absoluteUrl(`/careers/${job.slug}`);
  const shareLinkedIn = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;
  const shareMail = `mailto:?subject=${encodeURIComponent(job.title)}&body=${encodeURIComponent(shareUrl)}`;

  return (
    <div className="min-h-screen bg-[#F7F8FA] pt-20">
      <JSONLD id={`job-schema-${job.slug}`} data={jsonLd} />

      {/* Light professional header */}
      <section className="border-b border-slate-200 bg-white">
        <div className="container mx-auto max-w-6xl px-6 py-8 md:py-12">
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
              <li>
                <Link href="/" className="transition-colors hover:text-slate-900">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/careers" className="transition-colors hover:text-slate-900">
                  Careers
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="font-medium text-slate-700">{job.city}</li>
            </ol>
          </nav>

          <div className="mt-5 flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-wider text-sky-700">
                {job.department}
              </p>
              <h1 className="mt-2 font-heading text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-[2.6rem]">
                {job.title}
              </h1>

              <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-slate-600">
                <li className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400" />
                  {job.city}, {job.provinceCode}
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 text-slate-400" />
                  Independent Contractor
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-4 w-4 text-slate-400" />
                  {job.commissionRate} uncapped commission
                </li>
                <li className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-slate-400" />
                  Posted {formatPosted(job.seo.datePosted)}
                </li>
              </ul>

              <p className="mt-5 text-[15px] leading-relaxed text-slate-700 md:text-base">
                {job.summary}
              </p>
            </div>

            <div className="flex shrink-0 flex-col gap-3 md:items-end">
              <a
                href="#apply"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-sky-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-700"
              >
                Apply Now
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <Link
                href="/careers"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-300 px-5 py-3 text-sm font-medium text-slate-700 transition-colors hover:border-slate-400 hover:text-slate-900"
              >
                <ArrowLeft className="h-4 w-4" />
                All openings
              </Link>
              <div className="flex items-center gap-2 text-slate-500 md:justify-end">
                <span className="text-xs font-medium">Share</span>
                <a
                  href={shareLinkedIn}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Share on LinkedIn"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-sky-300 hover:text-sky-600"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={shareMail}
                  aria-label="Share by email"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-slate-200 text-slate-500 transition-colors hover:border-sky-300 hover:text-sky-600"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="bg-white">
        <div className="container mx-auto max-w-6xl px-6 py-10 md:py-14">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Flowing content column */}
            <div className="lg:col-span-8">
              <section className={sectionClass}>
                <h2 className={headingClass}>About AzeemLab &amp; this territory</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  {job.aboutRole}
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  <span className="font-semibold text-slate-900">
                    Priority local industries in {job.city}:
                  </span>{' '}
                  {job.targetIndustries.join(', ')}.
                </p>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  Explore our{' '}
                  <Link href="/canada" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-900">
                    Canada custom software and AI automation hub
                  </Link>{' '}
                  and our{' '}
                  <Link href="/canada/regina/legacy-system-modernization" className="font-semibold text-sky-700 underline underline-offset-4 hover:text-sky-900">
                    Regina legacy system modernization blueprint
                  </Link>{' '}
                  to see how AzeemLab structures fixed-milestone delivery for Canadian SMBs.
                </p>
              </section>

              <section className={sectionClass}>
                <h2 className={headingClass}>What you&apos;ll do</h2>
                <ProseItems items={job.responsibilities} />
              </section>

              <section className={sectionClass}>
                <h2 className={headingClass}>Services you&apos;ll be selling</h2>
                <div className="mt-4 space-y-3">
                  {job.servicesToSell.map((service) => (
                    <p
                      key={service.name}
                      className="text-[15px] leading-relaxed text-slate-700"
                    >
                      <span className="font-semibold text-slate-900">
                        {service.name}.
                      </span>{' '}
                      {service.description}
                    </p>
                  ))}
                </div>
              </section>

              <section className={sectionClass}>
                <h2 className={headingClass}>Compensation &amp; what we offer</h2>
                <ProseItems items={job.offers} />
              </section>

              <section className={sectionClass}>
                <h2 className={headingClass}>Who you are</h2>
                <ProseItems items={job.requirements} />
                {job.bilingualNote && (
                  <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                    <span className="font-semibold text-slate-900">
                      Bilingual requirement:
                    </span>{' '}
                    {job.bilingualNote}
                  </p>
                )}
              </section>

              <section className={sectionClass}>
                <h2 className={headingClass}>How the application works</h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-700">
                  Submit your application using the form, and our team will review your
                  background and schedule a short intro call. From there we align on
                  territory and commission, then you start earning on every closed deal.
                </p>
              </section>

              <section className={sectionClass}>
                <h2 className={headingClass}>Frequently asked questions ({job.city})</h2>
                <dl className="mt-4 space-y-5">
                  {job.faqs.map((faq) => (
                    <div key={faq.question}>
                      <dt className="text-[15px] font-semibold text-slate-900">
                        {faq.question}
                      </dt>
                      <dd className="mt-1 text-[15px] leading-relaxed text-slate-700">
                        {faq.answer}
                      </dd>
                    </div>
                  ))}
                </dl>
              </section>
            </div>

            {/* Sticky apply sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-24 lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto lg:pr-1">
              <CanadaJobApplyCard
                jobTitle={job.title}
                department={job.department}
                cityLabel={`${job.city}, ${job.provinceCode}`}
                frenchRequired={job.frenchRequired}
              />
            </aside>
          </div>

          {/* Related openings — plain divided list, no cards */}
          {otherJobs.length > 0 && (
            <section className="mt-14 border-t border-slate-200 pt-10">
              <h2 className={headingClass}>Other open roles</h2>
              <ul className="mt-4 divide-y divide-slate-200">
                {otherJobs.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/careers/${other.slug}`}
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <div>
                        <div className="text-[15px] font-semibold text-slate-900 transition-colors group-hover:text-sky-700">
                          {other.title}
                        </div>
                        <div className="mt-1 text-sm text-slate-500">
                          {other.city}, {other.provinceCode} · {other.commissionRate}{' '}
                          commission
                        </div>
                      </div>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-sky-600" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </main>
    </div>
  );
}
