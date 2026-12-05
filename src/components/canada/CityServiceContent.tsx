import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  MapPin,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import type { CanadaCity, CityServiceAngle } from '@/lib/canada-cities';
import { serviceDeliverables, sharedFaqs } from '@/lib/canada-cities';
import { serviceBands, packageTiers, carePlan, formatCad } from '@/lib/pricing';
import { absoluteUrl } from '@/lib/site';
import { processSteps } from './CityHubContent';

export function CityServiceContent({
  city,
  angle,
}: {
  city: CanadaCity;
  angle: CityServiceAngle;
}) {
  const band = serviceBands.find((item) => item.slug === angle.slug) ?? serviceBands[0];
  const deliverables = serviceDeliverables[angle.slug] ?? [];
  const faqs = [...city.faqs, ...sharedFaqs];
  const pageUrl = absoluteUrl(`/en/canada/${city.slug}/${angle.slug}`);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        name: `${angle.title} in ${city.name}, ${city.provinceAbbr}`,
        serviceType: angle.title,
        provider: {
          '@type': 'Organization',
          name: 'AzeemLab',
          url: absoluteUrl('/en'),
          email: 'merceralexrusskie@gmail.com',
        },
        areaServed: {
          '@type': 'City',
          name: city.name,
          containedInPlace: { '@type': 'AdministrativeArea', name: city.province },
        },
        url: pageUrl,
        description: angle.outcome,
        offers: {
          '@type': 'Offer',
          priceCurrency: 'CAD',
          price: band.starter,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/en') },
          { '@type': 'ListItem', position: 2, name: 'Canada', item: absoluteUrl('/en/canada') },
          { '@type': 'ListItem', position: 3, name: city.name, item: absoluteUrl(`/en/canada/${city.slug}`) },
          { '@type': 'ListItem', position: 4, name: angle.title, item: pageUrl },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#111318]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="pt-24 pb-12 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs font-mono text-slate-400">
            <Link href="/" className="hover:text-[#111318] transition-colors">Home</Link>
            <span className="text-slate-300">/</span>
            <Link href="/canada" className="hover:text-[#111318] transition-colors">Canada</Link>
            <span className="text-slate-300">/</span>
            <Link href={`/canada/${city.slug}`} className="hover:text-[#111318] transition-colors">{city.name}</Link>
            <span className="text-slate-300">/</span>
            <span className="text-[#111318] font-semibold">{angle.title}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#00999E] mb-3">
                {city.name}, {city.provinceAbbr} · CAD pricing
              </div>
              <h1 className="font-heading text-4xl md:text-[52px] font-bold tracking-tight leading-[1.05]">
                {angle.headline}
              </h1>
              <p className="mt-5 text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
                {angle.outcome}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-blue-50 hover:bg-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors">
                  <span>Get a CAD quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href={`/canada/${city.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-[#F6F7F8] hover:bg-slate-100 px-6 py-3.5 text-sm font-semibold text-[#111318] transition-colors">
                  <span>Back to {city.name}</span>
                </Link>
              </div>
            </div>

            <div className="rounded-[24px] bg-blue-50 text-white p-6">
              <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-2">Starting from</div>
              <div className="text-4xl font-extrabold tabular-nums text-blue-500">{formatCad(band.starter)}</div>
              <div className="text-xs font-mono text-slate-400 mt-2">{band.range}</div>
              <div className="mt-5 pt-5 border-t border-white/10 space-y-2">
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-400">Sales tax</span>
                  <span className="font-mono font-bold text-white">{city.tax} {city.taxDetail}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-400">Privacy</span>
                  <span className="font-mono font-bold text-white">{city.privacy}</span>
                </div>
                <div className="flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-400">Time zone</span>
                  <span className="font-mono font-bold text-white">{city.timezone}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F6F7F8] border-y border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] items-start">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#00999E] mb-3">
                Why it matters in {city.name}
              </div>
              <h2 className="font-heading text-3xl font-bold tracking-tight mb-4">
                The local problem we solve
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">{angle.problem}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {city.marketPoints.map((point) => (
                <div key={point.label} className="rounded-2xl bg-white border border-slate-200 p-5">
                  <div className="text-2xl font-extrabold tabular-nums tracking-tight text-[#111318]">{point.stat}</div>
                  <div className="text-xs text-slate-600 leading-snug mt-2">{point.label}</div>
                  <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-2">{point.source}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] items-start">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight mb-3">What is included</h2>
              <p className="text-sm text-slate-600 leading-relaxed">{band.note}. Scope is confirmed in writing before work begins.</p>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 rounded-xl bg-[#F6F7F8] px-4 py-3 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#00999E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F7F8]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight">Pricing in CAD</h2>
              <p className="text-sm text-slate-500 mt-1">One-time, milestone-based. Hosting and third-party tools are separate.</p>
            </div>
            <Link href="/canada#pricing" className="text-sm font-semibold text-[#111318] hover:text-[#00999E] inline-flex items-center gap-1 shrink-0">
              <span>Full pricing table</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {packageTiers.map((tier) => (
              <div key={tier.name} className={`rounded-2xl p-6 border ${tier.featured ? 'bg-blue-50 text-white border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`text-lg font-bold ${tier.featured ? 'text-white' : 'text-[#111318]'}`}>{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded-full bg-[#FFDD2D] px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#111318]">
                      Most chosen
                    </span>
                  )}
                </div>
                <div className="text-3xl font-extrabold tabular-nums mt-4">{formatCad(tier.price)}</div>
                <p className={`text-sm mt-3 leading-relaxed ${tier.featured ? 'text-slate-300' : 'text-slate-600'}`}>{tier.tagline}</p>
                <Link href="/contact" className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${tier.featured ? 'text-blue-500' : 'text-[#00999E]'}`}>
                  <span>Discuss this package</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
          <div className="mt-5 rounded-2xl bg-white border border-slate-200 px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="text-sm font-bold text-[#111318]">{carePlan.label}</div>
              <div className="text-xs text-slate-500 mt-1">{carePlan.note}</div>
            </div>
            <div className="text-xl font-extrabold tabular-nums text-[#111318]">
              {formatCad(carePlan.price)}<span className="text-xs font-normal text-slate-500">/mo</span>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <h2 className="font-heading text-3xl font-bold tracking-tight mb-8">How we deliver in {city.name}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((step) => (
              <div key={step.n}>
                <div className="font-mono text-xs text-[#00999E] font-bold mb-2">{step.n}</div>
                <h3 className="text-base font-bold mb-1">{step.t}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold mb-8">{angle.title} FAQs for {city.name}</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-2xl bg-[#F6F7F8] px-6 py-4 group border border-transparent hover:border-slate-200 transition-colors">
                <summary className="cursor-pointer list-none font-semibold text-sm md:text-base text-[#111318] flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-blue-50 text-white flex items-center justify-center shrink-0">
                    <Plus className="w-4 h-4 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-10">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="rounded-[28px] bg-[#FFDD2D] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-[#111318]">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-bold uppercase tracking-wider mb-3 opacity-60">
                AzeemLab Canada · {city.name}
              </div>
              <h2 className="font-heading text-3xl md:text-[38px] font-extrabold tracking-tight mb-3 leading-tight">
                Get a fixed-scope {angle.title.toLowerCase()} plan for {city.name}.
              </h2>
              <p className="text-sm md:text-base opacity-80 leading-relaxed">
                We review your current setup and return a written, CAD-priced milestone plan. No open-ended retainer, no seat fees.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-blue-50 hover:bg-slate-800 px-7 py-4 text-sm font-semibold text-white transition-colors">
                <span>Contact AzeemLab</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href={`/canada/${city.slug}`} className="inline-flex items-center gap-2 rounded-xl bg-white/80 hover:bg-white px-7 py-4 text-sm font-semibold text-[#111318] transition-colors">
                <span>All {city.name} services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
