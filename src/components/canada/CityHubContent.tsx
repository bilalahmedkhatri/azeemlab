import React from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  MapPin,
  Plus,
  ShieldCheck,
} from 'lucide-react';
import type { CanadaCity } from '@/lib/canada-cities';
import { sharedFaqs } from '@/lib/canada-cities';
import { packageTiers, formatCad } from '@/lib/pricing';
import { absoluteUrl } from '@/lib/site';

export const processSteps = [
  { n: '01', t: 'Discover', d: 'We audit your current stack, tax rules and workflow bottlenecks in a fixed-scope analysis.' },
  { n: '02', t: 'Design', d: 'We map data, permissions and integrations before any production code is written.' },
  { n: '03', t: 'Develop', d: 'We ship in two-week milestones with automated tests and a working preview each sprint.' },
  { n: '04', t: 'Deploy', d: 'We launch with training, documentation and full source-code handover.' },
];

export function CityHubContent({ city }: { city: CanadaCity }) {
  const pageUrl = absoluteUrl(`/en/canada/${city.slug}`);
  const faqs = [...city.faqs, ...sharedFaqs];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${absoluteUrl('/en')}#organization`,
        name: 'AzeemLab',
        url: absoluteUrl('/en'),
        email: 'merceralexrusskie@gmail.com',
        description:
          'Remote-first digital agency offering web development, AI integration, automation, e-commerce, SEO and legacy modernization for Canadian businesses.',
      },
      {
        '@type': 'Service',
        name: `Web development, AI integration and automation in ${city.name}, ${city.provinceAbbr}`,
        serviceType: 'Custom Software Development, AI Integration and Web Development',
        provider: { '@id': `${absoluteUrl('/en')}#organization` },
        areaServed: {
          '@type': 'City',
          name: city.name,
          containedInPlace: { '@type': 'AdministrativeArea', name: city.province },
        },
        url: pageUrl,
        description: city.intro,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/en') },
          { '@type': 'ListItem', position: 2, name: 'Canada', item: absoluteUrl('/en/canada') },
          { '@type': 'ListItem', position: 3, name: city.name, item: pageUrl },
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
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href="/" className="hover:text-[#111318] transition-colors">Home</Link>
            <span className="text-slate-300">/</span>
            <Link href="/canada" className="hover:text-[#111318] transition-colors">Canada</Link>
            <span className="text-slate-300">/</span>
            <span className="text-[#111318] font-semibold">{city.name}</span>
          </nav>

          <div className="grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#00999E] mb-3">
                Canada · {city.province}
              </div>
              <h1 className="font-heading text-4xl md:text-[52px] font-bold tracking-tight leading-[1.05]">
                Software, AI and web development for {city.name} businesses
              </h1>
              <p className="mt-5 text-sm md:text-base text-slate-600 leading-relaxed max-w-2xl">
                {city.intro}
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-slate-900 hover:bg-slate-800 px-6 py-3.5 text-sm font-semibold text-white transition-colors">
                  <span>Get a CAD quote</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
                <Link href="/canada#pricing" className="inline-flex items-center gap-2 rounded-xl bg-[#F6F7F8] hover:bg-slate-100 px-6 py-3.5 text-sm font-semibold text-[#111318] transition-colors">
                  <span>See pricing</span>
                </Link>
              </div>
            </div>

            <div className="rounded-[24px] bg-blue-50 text-white p-6">
              <div className="grid grid-cols-2 gap-5">
                {[
                  { label: 'Sales tax', val: city.tax, sub: city.taxDetail },
                  { label: 'Privacy', val: city.privacy, sub: 'Federal + provincial' },
                  { label: 'Population', val: city.population, sub: 'Census metro' },
                  { label: 'Time zone', val: city.timezone, sub: 'Remote overlap' },
                ].map((item) => (
                  <div key={item.label}>
                    <div className="text-[10px] font-mono uppercase tracking-widest text-slate-500 mb-1">{item.label}</div>
                    <div className="text-lg font-bold text-blue-500 leading-tight">{item.val}</div>
                    <div className="text-[11px] font-mono text-slate-500 mt-1">{item.sub}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-[#F6F7F8] border-y border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-3">
            {city.marketPoints.map((point) => (
              <div key={point.label} className="rounded-2xl bg-white border border-slate-200 p-6">
                <div className="text-3xl font-extrabold tabular-nums tracking-tight text-[#111318]">{point.stat}</div>
                <div className="text-sm text-slate-600 leading-snug mt-2">{point.label}</div>
                <div className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mt-3">{point.source}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex items-start gap-3 mb-12">
            <span className="mt-2 h-6 w-[3px] rounded-full bg-[#00999E] shrink-0" />
            <div>
              <h2 className="font-heading text-3xl md:text-[38px] font-bold tracking-tight">
                What we build in {city.name}
              </h2>
              <p className="text-sm text-slate-500 mt-2 font-mono">
                Local sector context · Remote delivery · Fixed-scope milestones
              </p>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {city.serviceAngles.map((angle) => (
              <Link
                key={angle.slug}
                href={`/canada/${city.slug}/${angle.slug}`}
                className="group rounded-[24px] bg-rose-100 border border-white/[0.08] hover:border-[#00999E]/50 p-7 flex flex-col transition-colors"
              >
                <h3 className="text-xl font-bold mb-2">{angle.title}</h3>
                <p className="text-sm text-slate-700 leading-relaxed mb-4">{angle.headline}</p>
                <p className="text-xs text-slate-900 leading-relaxed mb-6">{angle.problem}</p>
                <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-[#00999E]">
                  <span>Explore this service</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid gap-10 lg:grid-cols-[1fr_1fr] items-start">
            <div>
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-[#00999E] mb-3">
                Local compliance
              </div>
              <h2 className="font-heading text-3xl font-bold tracking-tight mb-4">
                Built for {city.province} tax and privacy rules
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                We configure billing, data handling and access control for the rules that apply in {city.name}. Requirements are documented before the build, so finance and privacy reviews do not become afterthoughts.
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 overflow-hidden">
              {[
                { icon: MapPin, label: 'Sales tax', val: `${city.tax} · ${city.taxDetail}` },
                { icon: ShieldCheck, label: 'Privacy', val: city.privacy },
                { icon: Clock, label: 'Time zone', val: city.timezone },
                { icon: CheckCircle2, label: 'Languages', val: city.languages },
              ].map((row) => {
                const Icon = row.icon;
                return (
                  <div key={row.label} className="flex items-center justify-between gap-4 px-5 py-4 border-b border-slate-100 last:border-0">
                    <span className="inline-flex items-center gap-2 text-sm text-slate-500">
                      <Icon className="w-4 h-4 text-[#00999E]" />
                      {row.label}
                    </span>
                    <span className="text-sm font-semibold text-[#111318] text-right">{row.val}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-[#F6F7F8]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-3xl font-bold tracking-tight">Starting prices in CAD</h2>
              <p className="text-sm text-slate-500 mt-1">One-time, milestone-based. Final scope confirmed in writing.</p>
            </div>
            <Link href="/canada#pricing" className="text-sm font-semibold text-[#111318] hover:text-[#00999E] inline-flex items-center gap-1 shrink-0">
              <span>Full pricing table</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid gap-5 lg:grid-cols-3">
            {packageTiers.map((tier) => (
              <div key={tier.name} className={`rounded-2xl p-6 border ${tier.featured ? 'bg-green-500 text-white border-slate-800' : 'bg-white border-slate-200'}`}>
                <div className="flex items-center justify-between gap-3">
                  <h3 className={`text-lg font-bold ${tier.featured ? 'text-slate-900' : 'text-slate-900'}`}>{tier.name}</h3>
                  {tier.featured && (
                    <span className="rounded-full bg-[#FFDD2D] px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#111318]">
                      Most chosen
                    </span>
                  )}
                </div>
                <div className="text-3xl font-extrabold tabular-nums mt-4">{formatCad(tier.price)}</div>
                <p className={`text-sm mt-3 leading-relaxed ${tier.featured ? 'text-white' : 'text-slate-600'}`}>{tier.tagline}</p>
                <Link href="/contact" className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold ${tier.featured ? 'text-blue-500' : 'text-[#00999E]'}`}>
                  <span>Discuss this package</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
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
          <h2 className="font-heading text-3xl font-bold mb-8">{city.name} frequently asked questions</h2>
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
                Start with a fixed-scope plan for your {city.name} project.
              </h2>
              <p className="text-sm md:text-base opacity-80 leading-relaxed">
                Tell us what is slow, manual or stuck on a legacy system. We return a written, CAD-priced milestone plan with no seat fees.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-gray-400 hover:bg-slate-800 px-7 py-4 text-sm font-semibold text-white transition-colors">
                <span>Contact AzeemLab</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/canada" className="inline-flex items-center gap-2 rounded-xl bg-white/80 hover:bg-white px-7 py-4 text-sm font-semibold text-[#111318] transition-colors">
                <span>All Canada</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
