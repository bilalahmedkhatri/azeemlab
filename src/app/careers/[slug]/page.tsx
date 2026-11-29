import React from 'react';
import { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Globe,
  Languages,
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
import { createPageMetadata } from '@/lib/site';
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

export default async function CareerDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const job = getCanadaJobBySlug(slug);

  if (!job) {
    notFound();
  }

  const allJobs = getCanadaJobs();
  const otherJobs = allJobs.filter((item) => item.slug !== job.slug);
  const jsonLd = buildCanadaJobJsonLd(job);

  return (
    <div className="min-h-screen bg-[#F7F8FA] pt-20">
      <JSONLD id={`job-schema-${job.slug}`} data={jsonLd} />

      {/* Authoritative Dark Hero (Russian Enterprise Standard) */}
      <section className="relative overflow-hidden bg-[#0A0E17] text-slate-50 border-b border-white/10">
        {/* Subtle ambient backdrop for glassmorphism */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-sky-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 w-[320px] h-[320px] rounded-full bg-indigo-500/15 blur-3xl"
        />
        <div className="relative container mx-auto px-6 py-14 md:py-20 max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link href="/careers" className="hover:text-white transition-colors">
                  Careers
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-sky-400 font-medium">
                {job.city}, {job.provinceCode}
              </li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-8">
              <div className="flex items-start gap-3.5 mb-4">
                <span
                  className="w-1 h-10 bg-rose-500 rounded-full shrink-0 mt-1"
                  aria-hidden="true"
                />
                <h1 className="font-heading text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white leading-[1.15]">
                  {job.title}
                </h1>
              </div>

              {/* Direct AEO/GEO Summary Block */}
              <p className="text-base md:text-lg text-slate-300 leading-relaxed max-w-3xl mt-5">
                {job.summary}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#apply"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold text-sm transition-colors"
                >
                  <span>Apply Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </a>
                <Link
                  href="/careers"
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/15 hover:border-white/30 text-slate-200 font-medium text-sm transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>All Canadian Cities</span>
                </Link>
              </div>
            </div>

            {/* Elevated Floating KPI Spec Card */}
            <aside className="lg:col-span-4 bg-[#11192C] border border-white/10 rounded-xl p-6 shadow-[18px_26px_50px_-12px_rgba(0,0,0,0.8),0_6px_18px_rgba(2,6,23,0.5)]">
              <div className="text-[11px] font-mono uppercase tracking-widest text-slate-400 mb-4">
                Position Specifications
              </div>
              <dl className="space-y-4 text-sm">
                <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                  <dt className="text-slate-400 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Commission</span>
                  </dt>
                  <dd className="font-mono font-bold text-white tabular-nums text-right">
                    {job.commissionRate} Uncapped
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                  <dt className="text-slate-400 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Territory</span>
                  </dt>
                  <dd className="text-slate-100 font-medium text-right">
                    {job.city}, {job.provinceCode}
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4 pb-3 border-b border-white/10">
                  <dt className="text-slate-400 flex items-center gap-2">
                    <Briefcase className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Engagement</span>
                  </dt>
                  <dd className="text-slate-100 font-medium text-right">
                    Independent Contractor
                  </dd>
                </div>

                <div className="flex items-start justify-between gap-4">
                  <dt className="text-slate-400 flex items-center gap-2">
                    <Languages className="w-4 h-4 text-sky-400 shrink-0" />
                    <span>Language</span>
                  </dt>
                  <dd className="text-right">
                    <span
                      className={`inline-flex items-center gap-1.5 text-xs font-semibold px-2.5 py-1 rounded ${
                        job.frenchRequired
                          ? 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                          : 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/30'
                      }`}
                    >
                      {job.frenchRequired ? 'FR + EN Bilingual' : 'English'}
                    </span>
                  </dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* Main Content & Application Grid */}
      <main className="container mx-auto px-6 py-12 md:py-16 max-w-6xl">
        {job.bilingualNote && (
          <div
            role="note"
            className="mb-8 bg-amber-50 border border-amber-200 rounded-xl p-5 flex items-start gap-3.5"
          >
            <Languages className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <div>
              <div className="text-sm font-bold text-slate-900">
                Bilingual Requirement ({job.languageRequirement})
              </div>
              <p className="text-sm text-slate-700 mt-1 leading-relaxed">
                {job.bilingualNote}
              </p>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 7 Columns: Role Details */}
          <div className="lg:col-span-7 space-y-6">
            {/* About the Role */}
            <section className="bg-white border border-slate-200/70 rounded-xl p-6 md:p-8 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-1 h-6 bg-rose-600 rounded-full" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  About AzeemLab &amp; This Territory
                </h2>
              </div>
              <p className="text-[15px] text-slate-700 leading-relaxed">
                {job.aboutRole}
              </p>

              <div className="mt-6 pt-5 border-t border-slate-100">
                <div className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
                  Priority Local Industries in {job.city}
                </div>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {job.targetIndustries.map((industry) => (
                    <li
                      key={industry}
                      className="flex items-center gap-2 text-sm text-slate-700 bg-slate-50 border border-slate-200/70 rounded-lg px-3 py-2"
                    >
                      <Building2 className="w-4 h-4 text-sky-600 shrink-0" />
                      <span>{industry}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>

            {/* Key Responsibilities */}
            <section className="bg-white border border-slate-200/70 rounded-xl p-6 md:p-8 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-1 h-6 bg-sky-600 rounded-full" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  Key Responsibilities
                </h2>
              </div>
              <ul className="space-y-3">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] text-slate-700 leading-relaxed">
                    <CheckCircle2 className="w-5 h-5 text-sky-600 shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            {/* Services You Will Be Selling */}
            <section className="bg-white border border-slate-200/70 rounded-xl p-6 md:p-8 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-1 h-6 bg-indigo-600 rounded-full" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  Services You Will Be Selling
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {job.servicesToSell.map((service) => (
                  <div
                    key={service.name}
                    className="border border-slate-200/80 bg-slate-50/70 rounded-lg p-4"
                  >
                    <h3 className="font-heading text-sm font-bold text-slate-900 mb-1.5">
                      {service.name}
                    </h3>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* What We Offer & Requirements */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="bg-white border border-slate-200/70 rounded-xl p-6 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-1 h-5 bg-emerald-600 rounded-full" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    What We Offer
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {job.offers.map((offer) => (
                    <li key={offer} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-1" />
                      <span>{offer}</span>
                    </li>
                  ))}
                </ul>
              </section>

              <section className="bg-white border border-slate-200/70 rounded-xl p-6 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-1 h-5 bg-slate-800 rounded-full" aria-hidden="true" />
                  <h2 className="font-heading text-lg font-bold text-slate-900">
                    Who You Are
                  </h2>
                </div>
                <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                  {job.requirements.map((req) => (
                    <li key={req} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-slate-700 shrink-0 mt-1" />
                      <span>{req}</span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            {/* AEO FAQ Section */}
            <section className="bg-white border border-slate-200/70 rounded-xl p-6 md:p-8 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-3 mb-5">
                <span className="w-1 h-6 bg-sky-600 rounded-full" aria-hidden="true" />
                <h2 className="font-heading text-xl font-bold text-slate-900">
                  Frequently Asked Questions ({job.city})
                </h2>
              </div>
              <dl className="space-y-5 divide-y divide-slate-100">
                {job.faqs.map((faq, idx) => (
                  <div key={faq.question} className={idx > 0 ? 'pt-5' : ''}>
                    <dt className="font-heading text-base font-semibold text-slate-900">
                      {faq.question}
                    </dt>
                    <dd className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                      {faq.answer}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          </div>

          {/* Right 5 Columns: Sticky Application Form + Other Cities */}
          <aside className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
            <CanadaJobApplyCard
              jobTitle={job.title}
              department={job.department}
              cityLabel={`${job.city}, ${job.provinceCode}`}
              frenchRequired={job.frenchRequired}
            />

            <div className="bg-white border border-slate-200/70 rounded-xl p-6 shadow-[12px_18px_38px_-12px_rgba(15,23,42,0.12),0_4px_12px_rgba(15,23,42,0.05)]">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-500 mb-4">
                <Globe className="w-4 h-4 text-sky-600" />
                <span>Other Canadian Openings</span>
              </div>
              <ul className="divide-y divide-slate-100">
                {otherJobs.map((other) => (
                  <li key={other.slug}>
                    <Link
                      href={`/careers/${other.slug}`}
                      className="py-3 flex items-center justify-between gap-3 group"
                    >
                      <div>
                        <div className="text-sm font-semibold text-slate-900 group-hover:text-sky-600 transition-colors">
                          {other.city}, {other.provinceCode}
                        </div>
                        <div className="text-xs text-slate-500">
                          {other.frenchRequired ? 'Bilingual (FR/EN)' : 'English'} · {other.commissionRate} Commission
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-600 shrink-0 transition-colors" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
