import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowUpRight,
  ArrowLeftRight,
  Bot,
  Code2,
  Clock3,
  FileCheck2,
  Globe2,
  Layers3,
  MapPin,
  Monitor,
  PencilRuler,
  Rocket,
  ShieldCheck,
  Zap,
  CheckCircle2,
  Palette,
  Plus,
  Search,
  ShoppingCart,
} from 'lucide-react';
import { createPageMetadata, absoluteUrl } from '@/lib/site';
import styles from './page.module.css';
import {
  packageTiers,
  serviceBands,
  carePlan,
  pricingFootnote,
  formatCad,
} from '@/lib/pricing';

export const metadata: Metadata = createPageMetadata(
  '/canada',
  'Custom Software & AI Automation for Canadian SMBs | AzeemLab',
  'Custom software development, AI workflow automation and CRM/ERP integrations for Canadian small and mid-sized businesses. Remote delivery and CAD quotes.'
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
    question: 'How do we choose an IT service provider for a Canadian small business?',
    answer:
      'Start with the work you need covered. For day-to-day device support, network monitoring or an enterprise service desk, compare managed IT providers on coverage, response times and escalation. For custom software, AI workflow automation or CRM/ERP integration, compare development teams on scope, system access, testing, handover and ongoing costs. AzeemLab focuses on the development and integration work, delivered remotely.',
  },
  {
    question: 'Can you modernize legacy software alongside our managed IT provider?',
    answer:
      'Yes. We can scope a portal, API integration or workflow around your existing software while your IT provider retains its agreed infrastructure responsibilities. Start with one workflow, document access and dependencies, test migration and rollback, and agree who handles application issues after launch.',
  },
  {
    question: 'Can you build cloud-connected applications for Canadian businesses?',
    answer:
      'We develop web applications and integrations in an agreed cloud environment. Before choosing a platform, identify the systems to connect, data location requirements, account ownership, backup responsibilities and running costs. Your proposal defines application deployment and support responsibilities.',
  },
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

function SectionHead({ number, label, title, action, children }: {
  number: string;
  label: string;
  title: string;
  action?: React.ReactNode;
  children?: React.ReactNode;
}) {
  return (
    <div className={styles.sectionHead}>
      <div>
        <div className={styles.sectionIndex}><span>{number}</span><span>{label}</span></div>
        <h2>{title}</h2>
        {children && <p>{children}</p>}
      </div>
      {action}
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

  const slaRows = [
    { label: 'Proposal turnaround', val: '48 hours' },
    { label: 'Sprint cadence', val: '2 weeks' },
    { label: 'Time-zone overlap (CST)', val: '4h daily' },
    { label: 'Bug response SLA', val: '< 24h' },
    { label: 'Code handover', val: 'Every milestone' },
  ];

  const stepIcons = [Search, PencilRuler, Code2, Rocket];
  const kpiIcons = [MapPin, Clock3, Code2, Layers3];

  return (
    <div className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className={styles.hero} aria-labelledby="canada-heading">
        <div className={styles.wrap}>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link><span aria-hidden="true">/</span><span>Canada</span>
          </nav>
          <div className={styles.heroGrid}>
            <div className={styles.heroCopy}>
              <h1 id="canada-heading">Custom software and AI automation for Canada</h1>
              <p>We help mid-sized Canadian businesses replace spreadsheets and aging ERPs with responsive web design,
                custom AI development, and AI workflow automation. Zero per-seat SaaS lock-in.</p>
              <div className={styles.actions}>
                <Link href="/contact" className={styles.primary}>Request 48h Proposal <ArrowUpRight aria-hidden="true" size={18} /></Link>
                <Link href="#capabilities" className={styles.secondary}>See Canadian capabilities <ArrowUpRight aria-hidden="true" size={18} /></Link>
              </div>
              <div className={styles.remoteNote}><Globe2 aria-hidden="true" size={18} /><span>Remote Delivery · Russia and Pakistan Hubs</span></div>
            </div>
            <div className={styles.heroVisual}>
              <div className={styles.mapDisc} aria-hidden="true">
                {/* Public-domain Natural Earth outline; city links are listed below. */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/images/canada/outline-50m-v2.svg" alt="" width="620" height="430" className={styles.map} />
                <div className={`${styles.mapMarker} ${styles.markerVictoria}`}><i /><span>Victoria</span></div>
                <div className={`${styles.mapMarker} ${styles.markerKelowna}`}><i /><span>Kelowna</span></div>
                <div className={`${styles.mapMarker} ${styles.markerRegina}`}><i /><span>Regina</span></div>
                <div className={`${styles.mapMarker} ${styles.markerMoncton}`}><i /><span>Moncton</span></div>
                <div className={`${styles.mapMarker} ${styles.markerHalifax}`}><i /><span>Halifax</span></div>
              </div>
              <div className={styles.cityDesk}>
                <div className={styles.deskHeading}><span>Canada desk</span><span>5 live city hubs</span></div>
                <div className={styles.cityLinks}>{targetCities.map(city => <Link key={city.name} href={city.href}>{city.name}<ArrowUpRight aria-hidden="true" size={13} /></Link>)}</div>
              </div>
            </div>
          </div>
          <div className={styles.kpis}>
            {kpis.map((kpi, i) => { const Icon = kpiIcons[i]; return <div className={styles.kpi} key={kpi.label}><Icon aria-hidden="true" size={25} /><div><strong>{kpi.val}</strong><span>{kpi.label}</span></div></div>; })}
          </div>
          <nav className={styles.sectionNav} aria-label="On this page">
            {[
              ['#capabilities', '01 Capabilities'], ['#cities', '02 Cities'], ['#delivery', '03 Delivery'], ['#pricing', '04 Pricing'], ['#faq', '05 FAQ'],
            ].map(([href, label]) => <Link key={href} href={href}>{label}<ArrowUpRight aria-hidden="true" size={14} /></Link>)}
          </nav>
        </div>
      </section>

      <section id="capabilities" className={styles.section}>
        <div className={styles.wrap}>
          <SectionHead number="01" label="Capabilities" title="Existing AzeemLab capabilities, mapped to Canada" action={<Link href="/services" className={styles.textLink}>View all services <ArrowUpRight aria-hidden="true" size={18} /></Link>}>
            Core platform disciplines. Same team. Canadian context.
          </SectionHead>
          <div className={styles.mainServices}>
            <Link href="/services/web-design" className={styles.serviceCard}>
              <div className={styles.cardTop}><span className={styles.iconDisc}><Monitor aria-hidden="true" size={30} /></span><ArrowUpRight aria-hidden="true" size={21} /></div>
              <h3>Responsive Web Design and Front End Development</h3>
              <p>Fast, SEO-optimised Next.js and React portals built for Canadian SMBs replacing legacy spreadsheets and desktop tools.</p>
              <div className={styles.cardFooter}><span>custom responsive websites · Next.js</span><ArrowUpRight aria-hidden="true" size={18} /></div>
            </Link>
            <Link href="/services/ai-automation" className={styles.serviceCard}>
              <div className={styles.cardTop}><span className={`${styles.iconDisc} ${styles.blueIcon}`}><Zap aria-hidden="true" size={30} /></span><ArrowUpRight aria-hidden="true" size={21} /></div>
              <h3>AI Workflow Automation for Canadian Small Businesses</h3>
              <p>Connect CRM, ERP, and accounting tools to automate lead management, bill-of-lading document processing, and invoice routing across Canadian operations.</p>
              <div className={styles.cardFooter}><span>custom AI workflow automation · OCR</span><ArrowUpRight aria-hidden="true" size={18} /></div>
            </Link>
          </div>
          <div className={styles.smallServices}>{compactServices.map((svc, i) => { const Icon = svc.icon; return (
            <Link key={svc.slug} href={svc.slug} className={styles.smallService}>
              <div className={styles.cardTop}><span className={`${styles.smallIcon} ${i % 2 ? styles.blueIcon : ''}`}><Icon aria-hidden="true" size={24} /></span><ArrowUpRight aria-hidden="true" size={18} /></div>
              <h3>{svc.title}</h3><p>{svc.desc}</p><div className={styles.cardFooter}>{svc.keyword}</div>
            </Link>
          ); })}</div>
          <div className={styles.mainServices}>
            <Link href="/canada/regina/legacy-system-modernization" className={styles.serviceCard}>
              <h3>Legacy system modernization for Canadian manufacturers</h3>
              <p>Connect an older ERP to a dealer portal, order dashboard or document workflow. Start with one module, map dependencies, and plan testing and rollback before migration.</p>
              <div className={styles.cardFooter}><span>Explore the Regina modernization blueprint</span><ArrowUpRight aria-hidden="true" size={18} /></div>
            </Link>
            <Link href="/canada/moncton/ai-integrations" className={styles.serviceCard}>
              <h3>Bilingual AI chatbot and CRM integration</h3>
              <p>Plan English and French answers from approved business content, with human handoff and a connection to your existing CRM. Define language review and data access before launch.</p>
              <div className={styles.cardFooter}><span>Explore AI chatbot integration in Moncton</span><ArrowUpRight aria-hidden="true" size={18} /></div>
            </Link>
          </div>
          <p>Looking for help with search visibility? Explore <Link href="/canada/halifax/seo" className={styles.textLink}>SEO services in Halifax</Link> and <Link href="/canada/victoria/seo" className={styles.textLink}>SEO services in Victoria, BC</Link>. For custom applications, see <Link href="/canada/kelowna" className={styles.textLink}>full-stack web development in Kelowna</Link>.</p>
        </div>
      </section>

      <section id="cities" className={`${styles.section} ${styles.tintedSection}`}>
        <div className={styles.wrap}>
          <SectionHead number="02" label="Cities" title="Five Canadian cities. One engineering standard.">
            Live city hubs, provincial tax and privacy compliance, and remote delivery from Russia and Pakistan engineering hubs.
          </SectionHead>
          <div className={styles.featuredCity}>
            <div className={styles.cityIntro}>
              <span className={styles.iconDisc}><MapPin aria-hidden="true" size={32} /></span>
              <div><h3>Regina, Saskatchewan</h3><span className={styles.live}><i aria-hidden="true" />Live</span></div>
            </div>
            <div className={styles.cityFacts}>
              <div><span>Sales Tax</span><strong>11%</strong><small>5% GST + 6% PST</small></div>
              <div><span>Privacy</span><strong>PIPEDA</strong><small>Federal standard</small></div>
              <div><span>Primary Sector</span><strong>Agribusiness</strong><small>Mfg. + GTH logistics</small></div>
            </div>
            <div className={styles.cityBlueprint}><p>Regina is AzeemLab&apos;s first live Canadian engagement blueprint.</p><Link href="/canada/regina" className={styles.primary}>Open Regina Hub <ArrowUpRight aria-hidden="true" size={18} /></Link><Link href="/canada/regina/legacy-system-modernization" className={styles.textLink}>Legacy modernization blueprint <ArrowUpRight aria-hidden="true" size={16} /></Link></div>
          </div>
          <div className={styles.tableShell}>
            <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Canadian city hubs">
              <table className={styles.cityTable}>
                <caption className={styles.srOnly}>Five Canadian cities. One engineering standard.</caption>
                <thead><tr>{['City / Province', 'Status', 'Tax Rate', 'Privacy', 'Primary Focus'].map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
                <tbody>{targetCities.slice(1).map(city => <tr key={city.name}>
                  <th scope="row"><Link href={city.href}>{city.name}<ArrowUpRight aria-hidden="true" size={15} /></Link><small>{city.fullName}</small></th>
                  <td><span className={styles.live}><i aria-hidden="true" />{city.status}</span></td>
                  <td><strong className={styles.tax}>{city.tax}</strong><small>{city.taxDetail}</small></td>
                  <td>{city.privacy}</td><td>{city.focus}</td>
                </tr>)}</tbody>
              </table>
            </div>
            <div className={styles.tableHint}><ArrowLeftRight aria-hidden="true" size={16} /><span>Scroll to compare</span></div>
          </div>
          <div className={styles.subHead}><h3>Focused software and automation services</h3><p>Two more ways to start with a defined business problem.</p></div>
          <div className={styles.mainServices}>
            <Link href="/canada/oshawa" className={styles.serviceCard}><h3>AI workflow automation in Oshawa</h3><p>Connect website enquiries, CRM follow-up and document handoffs. Explore a sample workflow and plan a focused first build.</p><div className={styles.cardFooter}><span>Explore Oshawa automation services</span><ArrowUpRight size={18} aria-hidden="true" /></div></Link>
            <Link href="/canada/winnipeg" className={styles.serviceCard}><h3>Custom AI software in Winnipeg</h3><p>Plan a knowledge assistant, document workflow or integration around your existing systems, with clear access and review steps.</p><div className={styles.cardFooter}><span>Explore Winnipeg AI development</span><ArrowUpRight size={18} aria-hidden="true" /></div></Link>
          </div>
          <div className={styles.subHead}><h3>Additional mid-sized Canadian CMAs</h3><p>Phase 2 expansion · 100k to 500k population · StatCan 2021</p></div>
          <div className={styles.tableShell}>
            <div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Additional mid-sized Canadian CMAs">
              <table className={styles.expansionTable}>
                <caption className={styles.srOnly}>Additional mid-sized Canadian CMAs</caption>
                <thead><tr>{['Census Metropolitan Area', '2021 CMA Pop.', 'Primary Industrial / Tech Angle', 'Sales Tax'].map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
                <tbody>{expansionCmas.map(row => <tr key={row.city}><th scope="row">{row.city}</th><td>{row.pop}</td><td>{row.sector}</td><td className={styles.tableAccent}>{row.tax}</td></tr>)}</tbody>
              </table>
            </div>
            <div className={styles.tableHint}><ArrowLeftRight aria-hidden="true" size={16} /><span>Scroll to compare</span></div>
          </div>
        </div>
      </section>

      <section id="delivery" className={styles.section}>
        <div className={styles.wrap}>
          <SectionHead number="03" label="Delivery" title="How we deliver for Canadian clients">
            A fixed-scope process built for legacy replacement, tax compliance, and source-code ownership.
          </SectionHead>
          <ol className={styles.steps}>{deliverySteps.map((step, i) => { const Icon = stepIcons[i]; return (
            <li key={step.n}><span className={styles.stepDisc}><Icon aria-hidden="true" size={30} /><span>{step.n}</span></span><h3>{step.t}</h3><p>{step.d}</p></li>
          ); })}</ol>
          <div className={styles.deliveryBottom}>
            <div className={styles.commitments}><div className={styles.panelHeading}><FileCheck2 aria-hidden="true" size={25} /><h3>Delivery SLA</h3></div><dl>{slaRows.map(row => <div key={row.label}><dt>{row.label}</dt><dd>{row.val}</dd></div>)}</dl></div>
            <div className={styles.ownership}><span className={styles.iconDisc}><ShieldCheck aria-hidden="true" size={30} /></span><h3>100% client ownership</h3><p>{faqs.find((faq) => faq.question === 'Do Canadian clients own 100% of the source code?')?.answer}</p><div className={styles.stack}><span>Core stack</span><p>Next.js 15 · TypeScript · PostgreSQL · Tailwind CSS · Framer Motion · OpenAI API · Vercel · AWS S3</p></div></div>
          </div>
        </div>
      </section>

      <section id="pricing" className={`${styles.section} ${styles.tintedSection}`}>
        <div className={styles.wrap}>
          <SectionHead number="04" label="Pricing / CAD" title="Clear starting prices for Canadian projects">
            One-time, milestone-based pricing in Canadian dollars. Every engagement starts with a written scope, so you know what is included before work begins.
          </SectionHead>
          <div className={styles.pricingGrid}>{packageTiers.map(tier => <div key={tier.name} className={`${styles.priceCard} ${tier.featured ? styles.featuredPrice : ''}`}>
            <div className={styles.priceHeading}><h3>{tier.name}</h3>{tier.featured && <span>Recommended</span>}</div>
            <p className={styles.tagline}>{tier.tagline}</p>
            <div className={styles.price}><span>{tier.priceLabel}</span><strong>{formatCad(tier.price)}</strong></div>
            <ul>{tier.includes.map(item => <li key={item}><CheckCircle2 aria-hidden="true" size={18} /><span>{item}</span></li>)}</ul>
            <Link href="/contact" className={tier.featured ? styles.primary : styles.secondary}>Discuss this package <ArrowUpRight aria-hidden="true" size={18} /></Link>
          </div>)}</div>
          <div className={styles.pricingBottom}>
            <div className={styles.tableShell}><div className={styles.tableScroll} tabIndex={0} role="region" aria-label="Service pricing">
              <table className={styles.serviceTable}><caption className={styles.srOnly}>Clear starting prices for Canadian projects</caption><thead><tr>{['Service', 'Starting from', 'Typical range'].map(h => <th scope="col" key={h}>{h}</th>)}</tr></thead>
                <tbody>{serviceBands.map(band => <tr key={band.slug}><th scope="row"><Link href={`/services/${band.slug}`}>{band.label}</Link><small>{band.note}</small></th><td className={styles.tableAccent}>{formatCad(band.starter)}</td><td>{band.range}</td></tr>)}</tbody>
              </table>
            </div><div className={styles.tableHint}><ArrowLeftRight aria-hidden="true" size={16} /><span>Scroll to compare</span></div></div>
            <aside className={styles.carePlan}><span className={styles.iconDisc}><Layers3 aria-hidden="true" size={30} /></span><span className={styles.label}>Ongoing care</span><h3>{carePlan.label}</h3><div className={styles.carePrice}>{formatCad(carePlan.price)}<span> /mo</span></div><p>{carePlan.note}</p><Link href="/contact" className={styles.secondary}>Ask about a care plan <ArrowUpRight aria-hidden="true" size={18} /></Link></aside>
          </div>
          <p className={styles.footnote}>{pricingFootnote}</p>
        </div>
      </section>

      <section id="faq" className={styles.section}>
        <div className={`${styles.wrap} ${styles.faqGrid}`}>
          <div className={styles.faqIntro}><SectionHead number="05" label="FAQ" title="Frequently Asked Questions" /><Link href="/contact" className={styles.textLink}>Contact AzeemLab <ArrowUpRight aria-hidden="true" size={18} /></Link></div>
          <div className={styles.faqList}>{faqs.map((faq, i) => <details key={faq.question} open={i === 0} className={styles.faqItem}><summary><span>{faq.question}</span><span className={styles.faqToggle}><Plus aria-hidden="true" size={18} /></span></summary><p>{faq.answer}</p></details>)}</div>
        </div>
      </section>

      <section id="contact" className={styles.contact}>
        <div className={styles.wrap}><div className={styles.cta}>
          <div><h2>Your Regina ERP audit or Moncton bilingual portal starts with a 48-hour scoping call.</h2><p>We review your legacy stack, map provincial tax and privacy requirements, and return a fixed-price milestone plan in CAD. No open-ended retainer, no seat fees.</p><Link href="/process" className={styles.ctaLink}>See our engineering process <ArrowUpRight aria-hidden="true" size={16} /></Link></div>
          <div className={styles.ctaActions}><Link href="/contact" className={styles.whiteButton}>Contact AzeemLab <ArrowUpRight aria-hidden="true" size={18} /></Link><Link href="/services" className={styles.ctaLink}>All Services <ArrowUpRight aria-hidden="true" size={16} /></Link></div>
        </div></div>
      </section>
    </div>
  );
}
