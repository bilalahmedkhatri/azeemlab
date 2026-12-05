import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  Bot,
  CheckCircle2,
  Palette,
  Plus,
  Search,
  ShoppingCart,
} from 'lucide-react';
import { createPageMetadata, absoluteUrl } from '@/lib/site';
import {
  packageTiers,
  serviceBands,
  carePlan,
  pricingFootnote,
  formatCad,
} from '@/lib/pricing';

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
    href: '/canada/regina',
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
    status: 'Live',
    href: '/canada/moncton',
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
    status: 'Live',
    href: '/canada/kelowna',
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
    status: 'Live',
    href: '/canada/halifax',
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
    status: 'Live',
    href: '/canada/victoria',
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
      'No. AzeemLab delivers remotely from engineering hubs in Russia and Pakistan (merceralexrusskie@gmail.com) with scheduled time-zone overlap for Canadian clients across Pacific, Central, Eastern, and Atlantic hours.',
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
  {
    question: 'How much does a website or AI project cost in Canada?',
    answer:
      'Websites start at CAD $3,900 for up to 5 pages and CAD $7,900 for a 10-page site with CMS, SEO and one AI feature. Custom portals and legacy modernization start at CAD $18,000. AI integrations and workflow automation start at CAD $2,500. Ongoing care plans start at CAD $500/month. Every quote is confirmed in writing before work begins; hosting, third-party tools and AI usage are separate.',
  },
];

function SectionHead({
  number,
  label,
  title,
  action,
  children,
}: {
  number: string;
  label: string;
  title: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className="ca-scroll-reveal">
      <div className="ca-rule h-px w-full bg-[#141414]" />
      <div className="flex items-center justify-between gap-4 pt-3 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5F5D57]">
        <span>{number} / {label}</span>
        <span>AzeemLab · Canada</span>
      </div>
      <div className="mt-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <h2 className="font-heading text-3xl font-bold leading-[1.04] tracking-[-0.03em] md:text-[44px]">
            {title}
          </h2>
          {children && (
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#5F5D57] md:text-[15px]">
              {children}
            </p>
          )}
        </div>
        {action}
      </div>
    </div>
  );
}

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
        email: 'merceralexrusskie@gmail.com',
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

  const kpis = [
    { val: '5 + 6', label: 'City hubs + CMA markets' },
    { val: '48h', label: 'Proposal turnaround' },
    { val: '100%', label: 'Source code ownership' },
    { val: '$0', label: 'Per-seat SaaS fees' },
  ];

  const deliverySteps = [
    { n: '01', t: 'Discover', d: 'Audit legacy SQL/ERP schemas, provincial tax rules, and operational bottlenecks in a fixed-scope 48h analysis.' },
    { n: '02', t: 'Design', d: 'Build responsive prototypes, RBAC data models, and zero-downtime API bridges reviewed before a line of production code is written.' },
    { n: '03', t: 'Develop', d: 'Ship Next.js, PostgreSQL, and AI workflow automation with automated regression tests and weekly milestones.' },
    { n: '04', t: 'Deploy', d: 'Launch with team training, documentation, and 100% Git repository handover. No lock-in. No monthly seat fees.' },
  ];

  const marketStats = [
    { val: '1.19M', label: 'Canadian SMBs with 10-499 employees', src: 'StatCan 2023' },
    { val: '62%', label: 'Still rely on on-premise ERP or spreadsheets', src: 'IDC Canada 2024' },
    { val: '$4.2B', label: 'Canadian SMB software spend projected 2026', src: 'IDC Canada' },
    { val: '38%', label: 'SMBs outside Toronto/Vancouver/Montreal', src: 'StatCan CMA data' },
  ];

  const slaRows = [
    { label: 'Proposal turnaround', val: '48 hours' },
    { label: 'Sprint cadence', val: '2 weeks' },
    { label: 'Time-zone overlap (CST)', val: '4h daily' },
    { label: 'Bug response SLA', val: '< 24h' },
    { label: 'Code handover', val: 'Every milestone' },
  ];

  return (
    <div className="min-h-screen bg-[#F4F2EC] text-[#141414]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ─── HERO ─── */}
      <section className="px-4 pt-24 md:px-6">
        <div className="mx-auto max-w-7xl">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A877E]">
            <Link href="/" className="transition-colors hover:text-[#141414]">Home</Link>
            <span>/</span>
            <span className="text-[#141414]">Canada</span>
          </nav>

          <div className="grid gap-10 border-b border-[#D6D2C6] pb-12 lg:grid-cols-12 lg:gap-0">
            <div className="ca-hero-in lg:col-span-7 lg:pr-12">
              <div className="flex items-center gap-3">
                <span className="ca-rule h-px w-10 bg-[#0D5C59]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#5F5D57]">
                  Remote Delivery · Russia and Pakistan Hubs
                </span>
              </div>

              <h1 className="mt-7 font-heading text-[44px] font-bold leading-[0.96] tracking-[-0.045em] sm:text-[58px] md:text-[68px]">
                Custom software and AI automation for Canada
              </h1>

              <p className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#5F5D57]">
                We help mid-sized Canadian businesses replace spreadsheets and aging ERPs with responsive web design,
                custom AI development, and AI workflow automation. Zero per-seat SaaS lock-in.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 bg-[#0D5C59] px-6 py-3.5 text-sm font-semibold text-[#F4F2EC] transition-colors hover:bg-[#093F3D]"
                >
                  <span>Request 48h Proposal</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="#capabilities"
                  className="inline-flex items-center gap-3 border border-[#141414] px-6 py-3.5 text-sm font-semibold text-[#141414] transition-colors hover:bg-[#141414] hover:text-[#F4F2EC]"
                >
                  <span>See Canadian capabilities</span>
                </Link>
              </div>
            </div>

            <aside className="ca-hero-in lg:col-span-5 lg:border-l lg:border-[#D6D2C6] lg:pl-10" style={{ animationDelay: '120ms' }}>
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-[#5F5D57]">
                <span>Canada desk</span>
                <span>CAD · 2026</span>
              </div>

              <div className="mt-4 divide-y divide-[#D6D2C6] border-y border-[#141414]">
                {targetCities.map((city, i) => (
                  <Link
                    key={city.name}
                    href={city.href}
                    className="group flex items-baseline justify-between gap-4 px-2 py-3 -mx-2 transition-colors hover:bg-[#EAE7DE]"
                  >
                    <span className="flex items-baseline gap-3">
                      <span className="font-mono text-[10px] tabular-nums text-[#8A877E]">0{i + 1}</span>
                      <span className="text-sm font-semibold">{city.name}, {city.province}</span>
                    </span>
                    <span className="flex items-center gap-3 font-mono text-[11px] tabular-nums text-[#5F5D57]">
                      {city.tax}
                      <span className="h-1.5 w-1.5 bg-[#0D5C59]" aria-hidden />
                    </span>
                  </Link>
                ))}
              </div>

              <div className="mt-4 flex items-center justify-between gap-4 font-mono text-[10px] uppercase tracking-[0.16em] text-[#5F5D57]">
                <span>5 live city hubs</span>
                <Link href="#cities" className="underline decoration-[#B9B5A7] underline-offset-4 transition-colors hover:text-[#0D5C59]">
                  Open matrix
                </Link>
              </div>
            </aside>
          </div>

          {/* KPI strip */}
          <div className="grid grid-cols-2 border-b border-[#D6D2C6] sm:grid-cols-4">
            {kpis.map((kpi, i) => (
              <div
                key={kpi.label}
                className={[
                  'py-6',
                  i % 2 === 0 ? '' : 'border-l border-[#D6D2C6] pl-5',
                  i >= 2 ? 'border-t border-[#D6D2C6] sm:border-t-0' : '',
                  i > 0 ? 'sm:border-l sm:border-[#D6D2C6] sm:pl-5' : '',
                ].join(' ')}
              >
                <div className={`text-[32px] font-extrabold leading-none tracking-tight tabular-nums ${kpi.val === '$0' ? 'text-[#0D5C59]' : ''}`}>
                  {kpi.val}
                </div>
                <div className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#5F5D57]">
                  {kpi.label}
                </div>
              </div>
            ))}
          </div>

          {/* In-page index */}
          <div className="flex flex-wrap gap-x-8 gap-y-2 border-b border-[#D6D2C6] py-4 font-mono text-[10px] uppercase tracking-[0.2em] text-[#5F5D57]">
            {[
              ['#capabilities', '01 Capabilities'],
              ['#cities', '02 Cities'],
              ['#delivery', '03 Delivery'],
              ['#pricing', '04 Pricing'],
              ['#faq', '05 FAQ'],
            ].map(([href, label]) => (
              <Link key={href} href={href} className="transition-colors hover:text-[#0D5C59]">
                {label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CAPABILITIES ─── */}
      <section id="capabilities" className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHead
            number="01"
            label="Capabilities"
            title="Existing AzeemLab capabilities, mapped to Canada"
            action={
              <Link href="/services" className="group inline-flex items-center gap-2 border-b border-[#141414] pb-1 text-sm font-semibold transition-colors hover:text-[#0D5C59]">
                <span>View all services</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            }
          >
            Core platform disciplines. Same team. Canadian context.
          </SectionHead>

          <div className="ca-scroll-reveal mt-10 grid border-t border-[#141414] lg:grid-cols-2">
            <Link
              href="/services/web-design"
              className="group flex flex-col border-b border-[#D6D2C6] p-6 transition-colors hover:bg-[#EAE7DE] lg:border-b-0 lg:border-r lg:p-9"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5D57]">
                <span>01 / web-design</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h3 className="mt-10 text-2xl font-bold leading-tight md:text-[28px]">
                Responsive Web Design and Front End Development
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5F5D57]">
                Fast, SEO-optimised Next.js and React portals built for Canadian SMBs replacing legacy spreadsheets and desktop tools.
              </p>
              <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#D6D2C6] pt-3 font-mono text-[10px] text-[#5F5D57]">
                <span>custom responsive websites · Next.js</span>
                <span className="text-[#0D5C59]">98/100 Lighthouse</span>
              </div>
            </Link>

            <Link
              href="/services/ai-automation"
              className="group flex flex-col bg-[#EAE7DE] p-6 transition-colors hover:bg-[#E3DFD4] lg:p-9"
            >
              <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em] text-[#5F5D57]">
                <span className="flex items-center gap-2">
                  <span className="h-1.5 w-1.5 bg-[#0D5C59]" aria-hidden />
                  02 / ai-automation
                </span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
              <h3 className="mt-10 text-2xl font-bold leading-tight md:text-[28px]">
                AI Workflow Automation for Business
              </h3>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-[#5F5D57]">
                Connect CRM, ERP, and accounting tools to automate lead management, bill-of-lading document processing, and invoice routing across Canadian operations.
              </p>
              <div className="mt-auto flex items-center justify-between gap-4 border-t border-[#C9C4B6] pt-3 font-mono text-[10px] text-[#5F5D57]">
                <span>custom AI workflow automation · OCR</span>
                <span className="text-[#0D5C59]">Zero Double-Entry</span>
              </div>
            </Link>
          </div>

          <div className="ca-scroll-reveal grid border-l border-[#D6D2C6] sm:grid-cols-2 lg:grid-cols-4">
            {compactServices.map((svc) => {
              const Icon = svc.icon;
              return (
                <Link
                  key={svc.slug}
                  href={svc.slug}
                  className="group flex flex-col border-b border-r border-[#D6D2C6] p-5 transition-colors hover:bg-[#EAE7DE]"
                >
                  <div className="flex items-center justify-between">
                    <Icon className="h-4 w-4 text-[#5F5D57] transition-colors group-hover:text-[#0D5C59]" />
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#B9B5A7] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                  <h3 className="mt-6 text-sm font-bold leading-snug">{svc.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#5F5D57]">{svc.desc}</p>
                  <div className="mt-auto border-t border-[#E3DFD4] pt-2.5 font-mono text-[10px] text-[#8A877E]">
                    {svc.keyword}
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* ─── CITIES ─── */}
      <section id="cities" className="border-y border-[#141414] bg-[#EAE7DE] px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHead
            number="02"
            label="Cities"
            title="Five Canadian cities. One engineering standard."
          >
            Live city hubs, provincial tax and privacy compliance, and remote delivery from Russia and Pakistan engineering hubs.
          </SectionHead>

          {/* Regina featured */}
          <div className="ca-scroll-reveal mt-10 border border-[#141414] border-l-[4px] border-l-[#0D5C59] bg-[#F4F2EC]">
            <div className="grid lg:grid-cols-[1fr_260px]">
              <div className="p-6 md:p-8">
                <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <h3 className="font-heading text-2xl font-bold">Regina, Saskatchewan</h3>
                  <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.18em] text-[#0D5C59]">
                    <span className="h-1.5 w-1.5 bg-[#0D5C59]" aria-hidden />
                    Live
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-3 border-y border-[#D6D2C6]">
                  <div className="py-4 pr-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A877E]">Sales Tax</div>
                    <div className="mt-1 text-3xl font-extrabold tabular-nums">11%</div>
                    <div className="mt-1 font-mono text-[10px] text-[#5F5D57]">5% GST + 6% PST</div>
                  </div>
                  <div className="border-l border-[#D6D2C6] px-4 py-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A877E]">Privacy</div>
                    <div className="mt-1 text-lg font-bold">PIPEDA</div>
                    <div className="mt-1 font-mono text-[10px] text-[#5F5D57]">Federal standard</div>
                  </div>
                  <div className="border-l border-[#D6D2C6] px-4 py-4">
                    <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A877E]">Primary Sector</div>
                    <div className="mt-1 text-lg font-bold">Agribusiness</div>
                    <div className="mt-1 font-mono text-[10px] text-[#5F5D57]">Mfg. + GTH logistics</div>
                  </div>
                </div>

                <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5F5D57]">
                  Approx. $1B/yr advanced manufacturing and Global Transportation Hub (GTH) legacy ERP modernization.
                  Regina is AzeemLab&apos;s first live Canadian engagement blueprint.
                </p>
              </div>

              <div className="flex flex-col justify-center gap-3 border-t border-[#D6D2C6] p-6 lg:border-l lg:border-t-0">
                <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A877E]">Blueprint</div>
                <Link
                  href="/canada/regina"
                  className="group inline-flex items-center justify-between gap-3 bg-[#0D5C59] px-4 py-3 text-sm font-semibold text-[#F4F2EC] transition-colors hover:bg-[#093F3D]"
                >
                  <span>Open Regina Hub</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/canada/regina/legacy-system-modernization"
                  className="inline-flex items-center justify-between gap-3 border-b border-[#B9B5A7] pb-1 text-xs font-semibold text-[#5F5D57] transition-colors hover:border-[#0D5C59] hover:text-[#0D5C59]"
                >
                  <span>Legacy modernization blueprint</span>
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </Link>
              </div>
            </div>
          </div>

          {/* City table */}
          <div className="ca-scroll-reveal mt-6 overflow-x-auto border border-[#141414]">
            <table className="w-full min-w-[880px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#141414] bg-[#F4F2EC]">
                  {['City / Province', 'Status', 'Tax Rate', 'Privacy', 'Primary Focus'].map((h) => (
                    <th key={h} className="px-5 py-3 font-mono text-[10px] font-normal uppercase tracking-[0.18em] text-[#5F5D57]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {targetCities.slice(1).map((city) => (
                  <tr key={city.name} className="border-b border-[#C9C4B6] transition-colors last:border-b-0 hover:bg-[#F4F2EC]">
                    <td className="px-5 py-4">
                      <Link href={city.href ?? '/canada'} className="font-bold transition-colors hover:text-[#0D5C59]">
                        {city.name}
                      </Link>
                      <div className="font-mono text-[10px] text-[#8A877E]">{city.fullName}</div>
                    </td>
                    <td className="px-5 py-4">
                      <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.14em] text-[#0D5C59]">
                        <span className="h-1.5 w-1.5 bg-[#0D5C59]" aria-hidden />
                        {city.status}
                      </span>
                    </td>
                    <td className="px-5 py-4">
                      <div className="text-lg font-bold tabular-nums">{city.tax}</div>
                      <div className="font-mono text-[10px] text-[#8A877E]">{city.taxDetail}</div>
                    </td>
                    <td className="px-5 py-4 font-mono text-[11px] text-[#5F5D57]">{city.privacy}</td>
                    <td className="px-5 py-4 text-xs leading-relaxed text-[#5F5D57]">{city.focus}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── CMA EXPANSION ─── */}
      <section className="px-4 py-14 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="ca-scroll-reveal flex flex-col justify-between gap-3 md:flex-row md:items-end">
            <div>
              <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5F5D57]">Index / CMA</div>
              <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.02em] md:text-3xl">
                Additional mid-sized Canadian CMAs
              </h2>
            </div>
            <div className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A877E]">
              Phase 2 expansion · 100k to 500k population · StatCan 2021
            </div>
          </div>

          <div className="ca-scroll-reveal mt-6 overflow-x-auto border-y border-[#141414]">
            <table className="w-full min-w-[760px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b border-[#141414]">
                  {['Census Metropolitan Area', '2021 CMA Pop.', 'Primary Industrial / Tech Angle', 'Sales Tax'].map((h) => (
                    <th key={h} className="px-4 py-3 font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-[#5F5D57]">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {expansionCmas.map((row) => (
                  <tr key={row.city} className="border-b border-[#D6D2C6] transition-colors last:border-b-0 hover:bg-[#EAE7DE]">
                    <td className="px-4 py-4 font-bold">{row.city}</td>
                    <td className="px-4 py-4 font-mono text-xs tabular-nums text-[#5F5D57]">{row.pop}</td>
                    <td className="px-4 py-4 text-xs leading-relaxed text-[#5F5D57]">{row.sector}</td>
                    <td className="px-4 py-4 font-mono text-[11px] font-semibold text-[#0D5C59]">{row.tax}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ─── DELIVERY ─── */}
      <section id="delivery" className="px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-0">
            <div className="lg:col-span-7 lg:pr-12">
              <SectionHead number="03" label="Delivery" title="How we deliver for Canadian clients">
                A fixed-scope process built for legacy replacement, tax compliance, and source-code ownership.
              </SectionHead>

              <div className="ca-scroll-reveal mt-8 border-t border-[#141414]">
                {deliverySteps.map((step) => (
                  <div key={step.n} className="grid grid-cols-[auto_1fr] gap-6 border-b border-[#D6D2C6] py-6">
                    <div className="font-mono text-[11px] tabular-nums text-[#8A877E]">{step.n}</div>
                    <div>
                      <h3 className="text-lg font-bold">{step.t}</h3>
                      <p className="mt-1.5 max-w-lg text-sm leading-relaxed text-[#5F5D57]">{step.d}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <aside className="lg:col-span-5 lg:border-l lg:border-[#D6D2C6] lg:pl-10">
              <div className="ca-scroll-reveal lg:sticky lg:top-24">
                <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5F5D57]">Market context</div>
                <h3 className="mt-3 font-heading text-xl font-bold leading-tight md:text-2xl">
                  Why mid-sized Canadian cities are underserved by enterprise software
                </h3>

                <div className="mt-6 grid grid-cols-2 border-y border-[#141414]">
                  {marketStats.map((stat, i) => (
                    <div
                      key={stat.label}
                      className={[
                        'p-4',
                        i % 2 === 0 ? 'border-r border-[#D6D2C6]' : '',
                        i >= 2 ? 'border-t border-[#D6D2C6]' : '',
                      ].join(' ')}
                    >
                      <div className="text-2xl font-extrabold tabular-nums text-[#0D5C59]">{stat.val}</div>
                      <div className="mt-1 text-[11px] leading-tight text-[#5F5D57]">{stat.label}</div>
                      <div className="mt-1 font-mono text-[9px] uppercase tracking-[0.12em] text-[#8A877E]">{stat.src}</div>
                    </div>
                  ))}
                </div>

                <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5F5D57]">Delivery SLA</div>
                <dl className="mt-2 divide-y divide-[#D6D2C6] border-b border-[#D6D2C6]">
                  {slaRows.map((row) => (
                    <div key={row.label} className="flex items-center justify-between gap-4 py-2 text-xs">
                      <dt className="text-[#5F5D57]">{row.label}</dt>
                      <dd className="font-mono font-semibold tabular-nums">{row.val}</dd>
                    </div>
                  ))}
                </dl>

                <div className="mt-6 font-mono text-[10px] uppercase tracking-[0.22em] text-[#5F5D57]">Core stack</div>
                <p className="mt-2 font-mono text-[11px] leading-relaxed text-[#5F5D57]">
                  Next.js 15 · TypeScript · PostgreSQL · Tailwind CSS · Framer Motion · OpenAI API · Vercel · AWS S3
                </p>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* ─── PRICING ─── */}
      <section id="pricing" className="border-t border-[#141414] px-4 py-16 md:px-6 md:py-24">
        <div className="mx-auto max-w-7xl">
          <SectionHead number="04" label="Pricing / CAD" title="Clear starting prices for Canadian projects">
            One-time, milestone-based pricing in Canadian dollars. Every engagement starts with a written scope, so you know what is included before work begins.
          </SectionHead>

          <div className="ca-scroll-reveal mt-10 grid border-t border-[#141414] lg:grid-cols-3">
            {packageTiers.map((tier, i) => (
              <div
                key={tier.name}
                className={[
                  'flex flex-col p-6 md:p-8',
                  i > 0 ? 'border-t border-[#D6D2C6] lg:border-l lg:border-t-0' : '',
                  tier.featured ? 'bg-[#EAE7DE]' : '',
                ].join(' ')}
              >
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-xl font-bold">{tier.name}</h3>
                  {tier.featured && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.18em] text-[#0D5C59]">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-2 min-h-[48px] text-sm leading-relaxed text-[#5F5D57]">{tier.tagline}</p>

                <div className="mt-6">
                  <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A877E]">{tier.priceLabel}</div>
                  <div className="mt-1 text-4xl font-extrabold tracking-tight tabular-nums">{formatCad(tier.price)}</div>
                </div>

                <ul className="mt-6 space-y-2.5 text-sm text-[#5F5D57]">
                  {tier.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#0D5C59]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/contact"
                  className={[
                    'group mt-8 inline-flex items-center justify-between gap-3 px-5 py-3.5 text-sm font-semibold transition-colors',
                    tier.featured
                      ? 'bg-[#0D5C59] text-[#F4F2EC] hover:bg-[#093F3D]'
                      : 'border border-[#141414] text-[#141414] hover:bg-[#141414] hover:text-[#F4F2EC]',
                  ].join(' ')}
                >
                  <span>Discuss this package</span>
                  <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
              </div>
            ))}
          </div>

          <div className="ca-scroll-reveal mt-8 grid gap-6 lg:grid-cols-[1fr_300px]">
            <div className="overflow-x-auto border-y border-[#141414]">
              <table className="w-full min-w-[560px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[#141414]">
                    {['Service', 'Starting from', 'Typical range'].map((h) => (
                      <th key={h} className="px-4 py-3 font-mono text-[10px] font-normal uppercase tracking-[0.16em] text-[#5F5D57]">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {serviceBands.map((band) => (
                    <tr key={band.slug} className="border-b border-[#D6D2C6] transition-colors last:border-b-0 hover:bg-[#EAE7DE]">
                      <td className="px-4 py-4">
                        <Link href={`/services/${band.slug}`} className="font-bold transition-colors hover:text-[#0D5C59]">
                          {band.label}
                        </Link>
                        <div className="mt-0.5 text-xs text-[#8A877E]">{band.note}</div>
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap font-mono font-semibold">{formatCad(band.starter)}</td>
                      <td className="px-4 py-4 whitespace-nowrap font-mono text-xs text-[#5F5D57]">{band.range}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <aside className="flex flex-col border border-[#141414] p-6">
              <div className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8A877E]">Ongoing care</div>
              <h3 className="mt-2 text-lg font-bold">{carePlan.label}</h3>
              <div className="mt-1 text-3xl font-extrabold tabular-nums">
                {formatCad(carePlan.price)}
                <span className="text-sm font-normal text-[#8A877E]"> /mo</span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#5F5D57]">{carePlan.note}</p>
              <Link
                href="/contact"
                className="group mt-auto inline-flex w-full items-center justify-between gap-3 border border-[#141414] px-4 py-3 text-sm font-semibold transition-colors hover:bg-[#141414] hover:text-[#F4F2EC]"
              >
                <span>Ask about a care plan</span>
                <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </aside>
          </div>

          <p className="mt-5 max-w-3xl text-xs leading-relaxed text-[#8A877E]">{pricingFootnote}</p>
        </div>
      </section>

      {/* ─── FAQ ─── */}
      <section id="faq" className="border-t border-[#D6D2C6] px-4 py-16 md:px-6">
        <div className="mx-auto max-w-4xl">
          <div className="font-mono text-[10px] uppercase tracking-[0.22em] text-[#5F5D57]">05 / FAQ</div>
          <h2 className="mt-3 font-heading text-3xl font-bold tracking-[-0.03em] md:text-[40px]">
            Frequently Asked Questions
          </h2>

          <div className="ca-scroll-reveal mt-8 border-t border-[#141414]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group border-b border-[#D6D2C6]">
                <summary className="grid cursor-pointer list-none grid-cols-[auto_1fr_auto] items-center gap-4 py-5">
                  <span className="font-mono text-[10px] text-[#8A877E]">Q</span>
                  <span className="text-sm font-semibold md:text-base">{faq.question}</span>
                  <span className="flex h-7 w-7 items-center justify-center border border-[#141414]">
                    <Plus className="h-3.5 w-3.5 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="pb-5 pl-8 pr-10 text-sm leading-relaxed text-[#5F5D57]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section id="contact" className="px-4 pb-20 md:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="ca-scroll-reveal border border-[#0D5C59] bg-[#0D5C59] px-6 py-10 text-[#F4F2EC] md:px-12 md:py-12">
            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div className="max-w-2xl">
                <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F4F2EC]/60">
                  AzeemLab Canada · 48h Fixed-Milestone Proposal
                </div>
                <h2 className="mt-4 font-heading text-3xl font-bold leading-[1.04] tracking-[-0.03em] md:text-[40px]">
                  Your Regina ERP audit or Moncton bilingual portal starts with a 48-hour scoping call.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#F4F2EC]/75 md:text-base">
                  We review your legacy stack, map provincial tax and privacy requirements, and return a fixed-price milestone plan in CAD. No open-ended retainer, no seat fees.{' '}
                  <Link href="/process" className="font-semibold text-[#F4F2EC] underline decoration-[#F4F2EC]/40 underline-offset-4 hover:decoration-[#F4F2EC]">See our engineering process</Link>{' '}
                  or{' '}
                  <Link href="/canada/regina/legacy-system-modernization" className="font-semibold text-[#F4F2EC] underline decoration-[#F4F2EC]/40 underline-offset-4 hover:decoration-[#F4F2EC]">read the Regina modernization blueprint</Link>.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 lg:shrink-0">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-3 bg-[#F4F2EC] px-6 py-3.5 text-sm font-semibold text-[#0D5C59] transition-colors hover:bg-white"
                >
                  <span>Contact AzeemLab</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Link>
                <Link
                  href="/services"
                  className="inline-flex items-center gap-3 border border-[#F4F2EC]/50 px-6 py-3.5 text-sm font-semibold text-[#F4F2EC] transition-colors hover:border-[#F4F2EC] hover:bg-[#F4F2EC] hover:text-[#0D5C59]"
                >
                  <span>All Services</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
