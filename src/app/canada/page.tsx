import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Code2,
  Layers,
  Clock,
  Palette,
  Plus,
  Search,
  ShoppingCart,
  Workflow,
} from 'lucide-react';
import { createPageMetadata, absoluteUrl } from '@/lib/site';
import { HeroVariantC } from '@/components/canada/HeroVariantC';

export const metadata: Metadata = createPageMetadata(
  '/canada',
  'Custom Software, AI Automation and Web Development in Canada | AzeemLab',
  'Remote-first responsive web design, front end development, AI workflow automation, custom AI development, e-commerce, and legacy modernization for Canadian SMBs.'
);

const compactServices = [
  {
    slug: '/services/ai-integrations',
    title: 'AI Integration Services and Custom AI Development',
    keyword: 'ai integration service · AI chatbot for website',
    desc: 'Guardrailed chatbots, knowledge search, and bilingual intake synced to your database.',
    icon: Bot,
    accent: '#00999E',
  },
  {
    slug: '/services/ecommerce',
    title: 'E-commerce Solutions and Inventory Sync',
    keyword: 'custom online stores · payment integrations',
    desc: 'B2B/B2C checkout with provincial GST/PST/HST logic and live stock sync.',
    icon: ShoppingCart,
    accent: '#E11D48',
  },
  {
    slug: '/services/seo',
    title: 'SEO and Digital Marketing',
    keyword: 'technical SEO · search visibility',
    desc: 'Core Web Vitals engineering, JSON-LD graphs, and regional search architecture.',
    icon: Search,
    accent: '#2563EB',
  },
  {
    slug: '/services/branding',
    title: 'Strategic Brand Identity',
    keyword: 'logo design · brand guidelines',
    desc: 'Enterprise UI guidelines and visual systems for growing Canadian B2B firms.',
    icon: Palette,
    accent: '#7C3AED',
  },
];

const targetCities = [
  {
    name: 'Regina',
    province: 'SK',
    fullName: 'Saskatchewan',
    status: 'Live',
    href: '/canada/regina/legacy-system-modernization',
    tax: '11%',
    taxDetail: '5% GST + 6% PST',
    privacy: 'PIPEDA',
    sector: 'Agribusiness',
    focus: 'Approx. $1B/yr advanced manufacturing and Global Transportation Hub (GTH) legacy ERP modernization.',
  },
  {
    name: 'Moncton',
    province: 'NB',
    fullName: 'New Brunswick',
    status: 'Phase 2',
    href: null,
    tax: '15%',
    taxDetail: 'HST',
    privacy: 'PIPEDA + en-CA/fr-CA',
    sector: 'Logistics / Bilingual',
    focus: 'Bilingual Sage/ERP modernization, Maritime 3PL dispatch, and English/French AI customer support.',
  },
  {
    name: 'Kelowna',
    province: 'BC',
    fullName: 'British Columbia',
    status: 'Phase 3',
    href: null,
    tax: '12%',
    taxDetail: '5% GST + 7% PST',
    privacy: 'BC PIPA',
    sector: 'Ag-tech / Hospitality',
    focus: 'Viticulture POS/CRM integration, orchard ag-tech, and seasonal hospitality portals.',
  },
  {
    name: 'Halifax',
    province: 'NS',
    fullName: 'Nova Scotia',
    status: 'Phase 4',
    href: null,
    tax: '14%',
    taxDetail: 'HST',
    privacy: 'PIPEDA',
    sector: 'Marine / Trades',
    focus: 'Trades, ocean-tech/marine supply-chain workflows, and 14% HST billing system upgrades.',
  },
  {
    name: 'Victoria',
    province: 'BC',
    fullName: 'British Columbia',
    status: 'Phase 5',
    href: null,
    tax: '12%',
    taxDetail: '5% GST + 7% PST',
    privacy: 'BC PIPA',
    sector: 'Blue Economy',
    focus: 'Marine/COAST blue-economy portals and public-sector-adjacent workflow automation.',
  },
];

const expansionCmas = [
  { city: 'Windsor, ON', pop: '422,630', sector: 'Automotive/EV tooling and cross-border EDI/ERP', tax: '13% HST' },
  { city: 'Saskatoon, SK', pop: '317,480', sector: 'Ag-tech, potash/mining supply and Innovation Place', tax: '11% GST+PST' },
  { city: 'Sherbrooke, QC', pop: '227,398', sector: 'Manufacturing and Quebec Law 25 bilingual apps', tax: '14.975% GST+QST' },
  { city: 'Barrie, ON', pop: '212,856', sector: 'Trades, logistics and healthcare SMB portals', tax: '13% HST' },
  { city: "St. John's, NL", pop: '212,579', sector: 'Offshore energy, marine and fisheries dispatch', tax: '15% HST' },
  { city: 'Abbotsford-Mission, BC', pop: '195,726', sector: 'Fraser Valley agriculture and trucking CRM/ERP', tax: '12% GST+PST' },
];

const faqs = [
  {
    question: 'Does AzeemLab have a physical office in Canada?',
    answer:
      'No. AzeemLab delivers remotely from engineering hubs in Russia and Pakistan (contact@azeemlab.com) with scheduled time-zone overlap for Canadian clients across Pacific, Central, Eastern, and Atlantic hours.',
  },
  {
    question: 'Which Canadian provinces and tax rules do your systems support?',
    answer:
      'We build configurable tax engines supporting Saskatchewan (5% GST + 6% PST = 11%), British Columbia (5% GST + 7% PST = 12%), Nova Scotia (14% HST), New Brunswick (15% HST), Ontario (13% HST), and Quebec (14.975% GST+QST), including farm-input or interprovincial exemptions.',
  },
  {
    question: 'How do you handle Canadian privacy laws like PIPEDA and BC PIPA?',
    answer:
      'We implement role-based access control (RBAC), encrypted data transit and storage, audit logging, and consent capture aligned with federal PIPEDA and provincial frameworks such as BC PIPA.',
  },
  {
    question: 'Can you integrate AI workflow automation and chatbots with our existing CRM or ERP?',
    answer:
      'Yes. Our AI integration services and custom AI development team connect Next.js portals, HubSpot/Salesforce CRMs, Sage/SQL databases, and document OCR pipelines without replacing your core accounting ledger.',
  },
  {
    question: 'Do Canadian clients own 100% of the source code?',
    answer:
      'Yes. Every engagement is structured around one-time milestone payments with 100% client ownership of the Git repository, documentation, and cloud deployment. No recurring per-seat SaaS lock-in.',
  },
];

const statusColor: Record<string, string> = {
  'Live': '#00999E',
  'Phase 2': '#2563EB',
  'Phase 3': '#7C3AED',
  'Phase 4': '#E11D48',
  'Phase 5': '#F59E0B',
};

export default function CanadaHubPage() {
  const pageUrl = absoluteUrl('/en/canada');

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${absoluteUrl('/en')}#organization`,
        name: 'AzeemLab',
        url: absoluteUrl('/en'),
        email: 'contact@azeemlab.com',
        description:
          'Remote-first digital agency offering responsive web design, front end development, custom AI development, AI workflow automation, e-commerce solutions, technical SEO, and legacy system modernization for Canadian SMBs.',
        areaServed: 'Canada (Remote Delivery)',
      },
      {
        '@type': 'Service',
        name: 'Custom Software, AI Automation and Legacy Modernization in Canada',
        serviceType: 'Custom Software Development and AI Workflow Automation',
        provider: { '@id': `${absoluteUrl('/en')}#organization` },
        areaServed: 'Canada (Remote Delivery)',
        url: pageUrl,
        description:
          'Responsive web design, front end development, AI chatbot integration, e-commerce, and legacy ERP/CRM modernization for mid-sized Canadian cities.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/en') },
          { '@type': 'ListItem', position: 2, name: 'Canada', item: pageUrl },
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

      {/* HERO - Variant C: dark split + canada-hero.jpg */}
      <section className="pt-24 pb-0 px-4 md:px-6">
        <div className="container mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-mono text-slate-400">
            <Link href="/" className="hover:text-[#111318] transition-colors">Home</Link>
            <span className="text-slate-300">/</span>
            <span className="text-[#111318] font-semibold">Canada</span>
          </nav>
          <HeroVariantC />
        </div>
      </section>

      {/* KPI strip - below hero, full width white bg */}
      <section className="py-10 border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-8">
            {[
              { val: '5+6', label: 'Target and CMA cities', color: '#111318' },
              { val: '48h', label: 'Proposal turnaround', color: '#111318' },
              { val: '100%', label: 'Source code ownership', color: '#111318' },
              { val: '$0', label: 'Per-seat SaaS fees', color: '#00999E' },
            ].map((kpi) => (
              <div key={kpi.label} className="flex flex-col">
                <div className="text-[36px] font-extrabold tabular-nums tracking-tight leading-none" style={{ color: kpi.color }}>
                  {kpi.val}
                </div>
                <div className="text-[11px] text-slate-500 mt-1.5">{kpi.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SERVICES BENTO ─── */}
      <section className="py-20 bg-[#F6F7F8]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
            <div>
              <div className="flex items-start gap-3 mb-3">
                <span className="mt-1.5 h-6 w-[3px] rounded-full bg-[#E11D48] shrink-0" />
                <h2 className="font-heading text-3xl md:text-[38px] font-bold tracking-tight text-[#111318] leading-tight">
                  Existing AzeemLab Capabilities<br className="hidden md:block" /> Mapped to Canada
                </h2>
              </div>
              <p className="text-sm text-slate-500 ml-6">Core platform disciplines. Same team. Canadian context.</p>
            </div>
            <Link href="/services" className="text-sm font-semibold text-[#111318] hover:text-[#00999E] inline-flex items-center gap-1 shrink-0">
              <span>View all services</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-2 mb-5">
            <Link href="/services/web-design" className="group rounded-[24px] bg-white p-8 border border-slate-200/80 hover:border-slate-400 transition-all flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-[#F6F7F8] px-3 py-1.5 text-xs font-mono font-semibold text-[#111318]">
                    <Code2 className="w-4 h-4 text-[#00999E]" />
                    <span>web-design</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-[#111318] transition-colors" />
                </div>
                <h3 className="text-2xl font-bold text-[#111318] mb-2">Responsive Web Design and Front End Development</h3>
                <p className="text-sm text-slate-600 leading-relaxed mb-6">
                  Fast, SEO-optimised Next.js and React portals built for Canadian SMBs replacing legacy spreadsheets and desktop tools.
                </p>
              </div>
              <div className="rounded-xl bg-[#F6F7F8] p-4 font-mono text-xs text-slate-600 flex items-center justify-between">
                <span>custom responsive websites · Next.js</span>
                <span className="text-[#00999E] font-bold">98/100 Lighthouse</span>
              </div>
            </Link>

            <Link href="/services/ai-automation" className="group rounded-[24px] bg-[#111318] text-white p-8 border border-slate-800 hover:border-slate-600 transition-all flex flex-col justify-between min-h-[280px]">
              <div>
                <div className="flex items-center justify-between mb-6">
                  <span className="inline-flex items-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-mono font-semibold text-[#FFDD2D]">
                    <Workflow className="w-4 h-4" />
                    <span>ai-automation</span>
                  </span>
                  <ArrowUpRight className="w-5 h-5 text-slate-400 group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-2xl font-bold mb-2">AI Workflow Automation for Business</h3>
                <p className="text-sm text-slate-300 leading-relaxed mb-6">
                  Connect CRM, ERP, and accounting tools to automate lead management, bill-of-lading document processing, and invoice routing across Canadian operations.
                </p>
              </div>
              <div className="rounded-xl bg-white/5 border border-white/10 p-4 font-mono text-xs text-slate-300 flex items-center justify-between">
                <span>custom AI workflow automation · OCR</span>
                <span className="text-[#FFDD2D] font-bold">Zero Double-Entry</span>
              </div>
            </Link>
          </div>

          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {compactServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link key={svc.slug} href={svc.slug} className="group rounded-[20px] bg-white p-6 border border-slate-200/80 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-[#111318] mb-1.5 leading-snug">{svc.title}</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mb-4">{svc.desc}</p>
                  </div>
                  <div className="font-mono text-[10px] text-slate-400 pt-3 border-t border-slate-100">{svc.keyword}</div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* CITIES MATRIX - Russian enterprise data panel */}
      <section className="py-20 bg-[#111318] text-white">
        <div className="container mx-auto px-6 max-w-7xl">

          {/* Section header */}
          <div className="flex items-start gap-3 mb-14">
            <span className="mt-2 h-6 w-[3px] rounded-full bg-[#00999E] shrink-0" />
            <div>
              <h2 className="font-heading text-3xl md:text-[38px] font-bold tracking-tight">
                5 Target Canadian Cities
              </h2>
              <p className="text-sm text-slate-400 mt-2 font-mono">
                Provincial tax and privacy compliance matrix · Remote delivery from Russia and Pakistan engineering hubs
              </p>
            </div>
          </div>

          {/* Regina featured row - full width, editorial style */}
          <div className="mb-6 rounded-2xl border border-[#00999E]/25 bg-[#0C1017] overflow-hidden">
            <div className="grid lg:grid-cols-[1fr_auto] gap-0">
              {/* Left content */}
              <div className="p-8 lg:border-r border-white/[0.06]">
                <div className="flex flex-wrap items-center gap-4 mb-6">
                  <div className="flex items-baseline gap-2">
                    <span className="font-heading text-2xl font-bold text-white">Regina,</span>
                    <span className="font-heading text-2xl font-bold text-[#FFDD2D]">Saskatchewan</span>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/15 border border-emerald-500/30 px-3 py-1 text-xs font-semibold text-emerald-400">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Live
                  </span>
                </div>

                {/* Data row */}
                <div className="grid grid-cols-3 gap-6 mb-6 pb-6 border-b border-white/[0.06]">
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">Sales Tax</div>
                    <div className="text-3xl font-extrabold tabular-nums text-[#FFDD2D]">11%</div>
                    <div className="text-xs font-mono text-slate-500 mt-1">5% GST + 6% PST</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">Privacy</div>
                    <div className="text-lg font-bold text-white">PIPEDA</div>
                    <div className="text-xs font-mono text-slate-500 mt-1">Federal standard</div>
                  </div>
                  <div>
                    <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-1">Primary Sector</div>
                    <div className="text-lg font-bold text-white">Agribusiness</div>
                    <div className="text-xs font-mono text-slate-500 mt-1">Mfg. + GTH logistics</div>
                  </div>
                </div>

                <p className="text-sm text-slate-300 leading-relaxed max-w-xl">
                  Approx. $1B/yr advanced manufacturing and Global Transportation Hub (GTH) legacy ERP modernization.
                  Regina is AzeemLab's first live Canadian engagement blueprint.
                </p>
              </div>

              {/* Right CTA panel */}
              <div className="flex flex-col items-center justify-center gap-5 p-8 bg-[#0A0F14] min-w-[220px]">
                <div className="text-center">
                  <div className="text-[11px] font-mono text-slate-500 uppercase tracking-wider mb-2">Blueprint Page</div>
                  <div className="text-xs text-slate-400 leading-relaxed">Full tech stack, pricing, and research references</div>
                </div>
                <Link
                  href="/canada/regina/legacy-system-modernization"
                  className="inline-flex items-center justify-between gap-3 w-full rounded-xl bg-[#00999E] hover:bg-[#007F84] px-5 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  <span>Open Regina Blueprint</span>
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>

          {/* Phase 2-5 cities - horizontal data table rows */}
          <div className="rounded-2xl border border-white/[0.06] bg-[#0C1017] overflow-hidden">
            {/* Table header */}
            <div className="grid grid-cols-[2fr_1fr_1fr_1.5fr_2fr] gap-0 border-b border-white/[0.08] px-6 py-3">
              {['City / Province', 'Phase', 'Tax Rate', 'Privacy', 'Primary Focus'].map((h) => (
                <div key={h} className="text-[10px] font-mono uppercase tracking-widest text-slate-600">{h}</div>
              ))}
            </div>

            {/* City rows */}
            {targetCities.slice(1).map((city, i) => (
              <div
                key={city.name}
                className={`grid grid-cols-[2fr_1fr_1fr_1.5fr_2fr] gap-0 px-6 py-5 items-start ${i < targetCities.slice(1).length - 1 ? 'border-b border-white/[0.05]' : ''
                  } hover:bg-white/[0.02] transition-colors`}
              >
                {/* City name */}
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="h-4 w-[2px] rounded-full shrink-0"
                      style={{ background: statusColor[city.status] ?? '#666' }}
                    />
                    <span className="font-bold text-white text-sm">{city.name}</span>
                  </div>
                  <div className="text-xs font-mono text-slate-500 mt-1 ml-[10px]">{city.fullName}</div>
                </div>

                {/* Phase */}
                <div>
                  <span
                    className="text-xs font-mono font-semibold px-2.5 py-1 rounded-full border"
                    style={{
                      color: statusColor[city.status] ?? '#888',
                      borderColor: `${statusColor[city.status] ?? '#888'}44`,
                      background: `${statusColor[city.status] ?? '#888'}11`,
                    }}
                  >
                    {city.status}
                  </span>
                </div>

                {/* Tax */}
                <div>
                  <div className="text-xl font-extrabold tabular-nums text-[#FFDD2D]">{city.tax}</div>
                  <div className="text-[10px] font-mono text-slate-600 mt-0.5">{city.taxDetail}</div>
                </div>

                {/* Privacy */}
                <div className="text-xs font-mono text-slate-400">{city.privacy}</div>

                {/* Focus */}
                <div className="text-xs text-slate-400 leading-relaxed">{city.focus}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CMA EXPANSION TABLE ─── */}
      <section className="py-14 bg-white border-b border-slate-200">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
            <div>
              <h2 className="font-heading text-2xl md:text-3xl font-bold tracking-tight text-[#111318]">
                Additional Mid-Sized Canadian CMAs
              </h2>
              <p className="text-xs text-slate-500 mt-1">Phase 2 Expansion: 100k to 500k population markets</p>
            </div>
            <span className="font-mono text-xs text-slate-400 shrink-0">Source: Statistics Canada 2021 Census</span>
          </div>

          <div className="rounded-2xl border border-slate-200 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F6F7F8] text-xs font-mono uppercase text-slate-400 border-b border-slate-200">
                  <tr>
                    <th className="px-6 py-3.5">Census Metropolitan Area</th>
                    <th className="px-6 py-3.5">2021 CMA Pop.</th>
                    <th className="px-6 py-3.5">Primary Industrial / Tech Angle</th>
                    <th className="px-6 py-3.5">Sales Tax</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {expansionCmas.map((row) => (
                    <tr key={row.city} className="hover:bg-[#F6F7F8]/60 transition-colors">
                      <td className="px-6 py-4 font-bold text-[#111318]">{row.city}</td>
                      <td className="px-6 py-4 font-mono tabular-nums text-slate-500">{row.pop}</td>
                      <td className="px-6 py-4 text-slate-600">{row.sector}</td>
                      <td className="px-6 py-4 font-mono text-xs font-semibold text-[#00999E]">{row.tax}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* DELIVERY PROCESS - Vertical timeline */}
      <section className="py-20 bg-[#F6F7F8]">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 items-start">
            <div className="lg:col-span-7">
              <h2 className="font-heading text-3xl font-bold text-[#111318] mb-8">
                How We Deliver for Canadian Clients
              </h2>

              <div className="space-y-0">
                {[
                  { n: '01', t: 'Discover', d: 'Audit legacy SQL/ERP schemas, provincial tax rules, and operational bottlenecks in a fixed-scope 48h analysis.', icon: Search },
                  { n: '02', t: 'Design', d: 'Build responsive prototypes, RBAC data models, and zero-downtime API bridges reviewed before a line of production code is written.', icon: Layers },
                  { n: '03', t: 'Develop', d: 'Ship Next.js, PostgreSQL, and AI workflow automation with automated regression tests and weekly milestones.', icon: Code2 },
                  { n: '04', t: 'Deploy', d: 'Launch with team training, documentation, and 100% Git repository handover. No lock-in. No monthly seat fees.', icon: Clock },
                ].map((step, i, arr) => {
                  const Icon = step.icon;
                  return (
                    <div key={step.n} className="flex gap-5">
                      <div className="flex flex-col items-center">
                        <div className="w-10 h-10 rounded-full bg-[#111318] flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4 text-white" />
                        </div>
                        {i < arr.length - 1 && <div className="w-px flex-1 bg-slate-300 my-2" style={{ minHeight: 32 }} />}
                      </div>
                      <div className="pb-8">
                        <div className="flex items-baseline gap-2 mb-1">
                          <span className="font-mono text-[11px] text-slate-400 tabular-nums">{step.n}</span>
                          <h3 className="text-base font-bold text-[#111318]">{step.t}</h3>
                        </div>
                        <p className="text-sm text-slate-600 leading-relaxed">{step.d}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Canadian SMB Market Data Panel */}
            <div className="lg:col-span-5 rounded-[24px] bg-[#111318] text-white p-7 space-y-6 sticky top-24">

              {/* Header */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-2">Canadian SMB Market Context</div>
                <h3 className="text-lg font-bold text-white leading-tight">
                  Why Mid-Sized Canadian Cities Are Underserved by Enterprise Software
                </h3>
              </div>

              {/* Key market stats */}
              <div className="grid grid-cols-2 gap-px bg-white/[0.06] rounded-xl overflow-hidden border border-white/[0.06]">
                {[
                  { val: '1.19M', label: 'Canadian SMBs with 10-499 employees', src: 'StatCan 2023' },
                  { val: '62%', label: 'Still rely on on-premise ERP or spreadsheets', src: 'IDC Canada 2024' },
                  { val: '$4.2B', label: 'Canadian SMB software spend projected 2026', src: 'IDC Canada' },
                  { val: '38%', label: 'SMBs outside Toronto/Vancouver/Montreal', src: 'StatCan CMA data' },
                ].map((stat) => (
                  <div key={stat.label} className="bg-[#181B22] p-4">
                    <div className="text-2xl font-extrabold tabular-nums text-[#FFDD2D]">{stat.val}</div>
                    <div className="text-[11px] text-slate-400 leading-tight mt-1">{stat.label}</div>
                    <div className="text-[10px] font-mono text-slate-600 mt-1">{stat.src}</div>
                  </div>
                ))}
              </div>

              {/* Delivery SLA table */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-3">Delivery SLA for Canadian Clients</div>
                <div className="space-y-2">
                  {[
                    { label: 'Proposal turnaround', val: '48 hours', color: '#00999E' },
                    { label: 'Sprint cadence', val: '2 weeks', color: '#00999E' },
                    { label: 'Time-zone overlap (CST)', val: '4h daily', color: '#00999E' },
                    { label: 'Bug response SLA', val: '< 24h', color: '#FFDD2D' },
                    { label: 'Code handover', val: 'Every milestone', color: '#FFDD2D' },
                  ].map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 text-xs border-b border-white/[0.05] pb-2 last:border-0">
                      <span className="text-slate-400">{row.label}</span>
                      <span className="font-mono font-bold tabular-nums" style={{ color: row.color }}>{row.val}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech stack tags */}
              <div>
                <div className="font-mono text-[10px] uppercase tracking-widest text-slate-500 mb-3">Core Tech Stack</div>
                <div className="flex flex-wrap gap-2">
                  {['Next.js 15', 'TypeScript', 'PostgreSQL', 'Tailwind CSS', 'Framer Motion', 'OpenAI API', 'Vercel', 'AWS S3'].map((tag) => (
                    <span key={tag} className="rounded-lg bg-white/5 border border-white/[0.08] px-2.5 py-1 text-[11px] font-mono text-slate-400">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── FAQs ─── */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="font-heading text-3xl font-bold text-[#111318] mb-8">Frequently Asked Questions</h2>
          <div className="space-y-3">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-2xl bg-[#F6F7F8] px-6 py-4 group border border-transparent hover:border-slate-200 transition-colors">
                <summary className="cursor-pointer list-none font-semibold text-sm md:text-base text-[#111318] flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-[#111318] text-white flex items-center justify-center shrink-0">
                    <Plus className="w-4 h-4 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-10">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA BLOCK ─── */}
      <section className="pb-20 px-6">
        <div className="container mx-auto max-w-7xl">
          <div className="rounded-[28px] bg-[#FFDD2D] p-8 md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 text-[#111318]">
            <div className="max-w-2xl">
              <div className="font-mono text-xs font-bold uppercase tracking-wider mb-3 opacity-60">
                AzeemLab Canada · 48h Fixed-Milestone Proposal
              </div>
              <h2 className="font-heading text-3xl md:text-[38px] font-extrabold tracking-tight mb-3 leading-tight">
                Your Regina ERP audit or Moncton bilingual portal starts with a 48-hour scoping call.
              </h2>
              <p className="text-sm md:text-base opacity-80 leading-relaxed">
                We review your legacy stack, map provincial tax and privacy requirements, and return a fixed-price milestone plan. No open-ended retainer, no seat fees.{' '}
                <Link href="/process" className="font-bold underline">See our engineering process</Link>{' '}
                or{' '}
                <Link href="/canada/regina/legacy-system-modernization" className="font-bold underline">read the Regina modernization blueprint</Link>.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link href="/contact" className="inline-flex items-center gap-2 rounded-xl bg-[#111318] hover:bg-slate-800 px-7 py-4 text-sm font-semibold text-white transition-colors">
                <span>Contact AzeemLab</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
              <Link href="/services" className="inline-flex items-center gap-2 rounded-xl bg-white/80 hover:bg-white px-7 py-4 text-sm font-semibold text-[#111318] transition-colors">
                <span>All Services</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
