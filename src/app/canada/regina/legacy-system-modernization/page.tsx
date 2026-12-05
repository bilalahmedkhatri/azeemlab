import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Database,
  ExternalLink,
  FileCode2,
  Layers,
  Plus,
  ShieldAlert,
  Wrench,
} from 'lucide-react';
import { createPageMetadata, absoluteUrl } from '@/lib/site';
import { ReginaArchitectureTabs } from '@/components/canada/ReginaArchitectureTabs';
import { ModernizationRoadmap } from '@/components/canada/ModernizationRoadmap';

export const metadata: Metadata = createPageMetadata(
  '/canada/regina/legacy-system-modernization',
  'Legacy System Modernization in Regina, SK | AzeemLab',
  'Modernize aging agricultural, manufacturing, and GTH logistics software in Regina. Custom ERP/CRM bridges, 11% GST+PST logic, and remote delivery.'
);

const faqs = [
  {
    question: 'When should a Regina manufacturer or agribusiness modernize vs. buy a new ERP?',
    answer:
      'Keep your core accounting or ERP if it handles general ledger and payroll reliably, and build a modern cloud layer around it for shop-floor tracking, dealer portals, and field orders. Full ERP replacement only makes sense when the underlying database can no longer be audited or queried safely.',
  },
  {
    question: 'Can AzeemLab integrate custom web portals with on-premise SQL databases or legacy desktop tools?',
    answer:
      'Yes. We use a phased strangler-fig architecture: a lightweight, encrypted sync service reads and writes to your existing SQL Server, Sage, or Access-backed data while your team transitions to a fast Next.js and PostgreSQL web interface without operational downtime.',
  },
  {
    question: 'How do you handle Saskatchewan 11% (5% GST + 6% PST) and agricultural tax exemptions?',
    answer:
      'We implement a configurable line-item tax engine that separates 5% federal GST and 6% Saskatchewan PST, supports farm-input and manufacturing exemption certificates, and logs tax calculation rules per invoice for clean CRA and provincial audits.',
  },
  {
    question: 'How long does a typical legacy system modernization phase take?',
    answer:
      'An initial discovery audit and API bridge typically takes 3 to 4 weeks, while a full first production module (such as a customer portal or dispatch workflow) takes 6 to 12 weeks depending on legacy schema complexity (Estimate).',
  },
  {
    question: 'Does AzeemLab have a physical office in Regina, and who owns the source code?',
    answer:
      'AzeemLab does not have a physical office in Regina; we deliver remotely from our engineering hubs in Russia and Pakistan with scheduled overlap for Saskatchewan Central Standard Time. Every project includes 100% client ownership of the Git repository, documentation, and cloud infrastructure.',
  },
];

const researchPapers = [
  {
    citation: 'Fulton, M., Pigeon, M.-A., Oemichen, B., & Yang, Y. (2021)',
    title: 'Digital Technologies and the Big Data Revolution in the Canadian Agricultural Sector: Opportunities, Challenges, and Alternatives',
    institution: 'Johnson Shoyama Graduate School of Public Policy (University of Regina & USask) & Canadian Centre for the Study of Co-operatives',
    relevance:
      'Documents structural barriers Prairie agribusinesses face when moving from legacy record-keeping to cloud platforms - specifically data governance, interoperability gaps, and vendor lock-in.',
    url: 'https://usaskstudies.coop',
    tags: ['SSHRC Study', 'Ag-Data Governance', 'U of R / USask'],
  },
  {
    citation: 'Khan, S. A., & Mubarik, M. S. (2024)',
    title: 'Digital Supply Chain Management: Evolution, Definitions, and Dimensions',
    institution: 'Emerald Publishing (Dr. Sharfuddin Ahmed Khan, Associate Professor of Industrial Systems Engineering, University of Regina)',
    relevance:
      'Examines how resource-constrained SMEs and industrial supply chains bridge legacy enterprise systems with analytics, tracking, and digital maturity frameworks.',
    url: 'https://www.uregina.ca',
    tags: ['University of Regina', 'Industrial Systems', 'SME Supply Chain'],
  },
  {
    citation: 'Economic Development Regina (EDR) & Invest in Regina (Accessed 2026-11-27)',
    title: 'Greater Regina Area Key Industries: Agribusiness, Energy & Advanced Manufacturing',
    institution: 'Economic Development Regina',
    relevance:
      'Reports nearly $1B/year in regional manufacturing GDP, 80%+ of Canadian farmland surrounding the region, Protein Industries Canada, and Global Transportation Hub (GTH) export logistics.',
    url: 'https://economicdevelopmentregina.com',
    tags: ['~$1B Mfg GDP', 'GTH Logistics', 'Protein Industries'],
  },
  {
    citation: 'Innovation Saskatchewan (Accessed 2026-11-27)',
    title: 'AgTech & SME Adoption Ecosystem (Cultivator & Agtech Growth Fund)',
    institution: 'Government of Saskatchewan / Innovation Saskatchewan',
    relevance:
      'Highlights regional pressure on equipment manufacturers and input suppliers to bridge outdated legacy software with modern precision-agriculture and supply-chain tools.',
    url: 'https://innovationsask.ca',
    tags: ['Saskatchewan AgTech', 'SME Modernization'],
  },
];

export default function ReginaLegacyModernizationPage() {
  const pageUrl = absoluteUrl('/en/canada/regina/legacy-system-modernization');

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
          'Remote-first digital engineering agency delivering custom software development, legacy application modernization, AI workflow automation, and CRM/ERP integrations.',
        areaServed: {
          '@type': 'City',
          name: 'Regina',
          containedInPlace: {
            '@type': 'AdministrativeArea',
            name: 'Saskatchewan',
          },
        },
      },
      {
        '@type': 'Service',
        name: 'Legacy System Modernization for Regina Businesses',
        serviceType: 'Application Modernization & Custom Software Development',
        provider: { '@id': `${absoluteUrl('/en')}#organization` },
        areaServed: 'Regina, Saskatchewan, Canada (Remote Delivery)',
        url: pageUrl,
        description:
          'Phased legacy ERP, desktop database, and spreadsheet modernization for Regina agribusiness, manufacturing, and GTH logistics SMBs.',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: absoluteUrl('/en') },
          { '@type': 'ListItem', position: 2, name: 'Canada', item: absoluteUrl('/en/canada') },
          {
            '@type': 'ListItem',
            position: 3,
            name: 'Regina Legacy System Modernization',
            item: pageUrl,
          },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* 1. Light Lavender-Gradient Hero Card (Screenshot Style) */}
      <section className="pt-24 pb-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-500">
            <Link href="/" className="hover:text-[#111827] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/canada" className="hover:text-[#111827] transition-colors">Canada</Link>
            <span>/</span>
            <span className="text-[#0D9488] font-semibold">Regina / Legacy System Modernization</span>
          </nav>

          <div className="rounded-3xl bg-gradient-to-br from-[#F4EBFF] via-[#F7F3FF] to-[#FCE7F3] p-8 md:p-12 border border-purple-100">
            <div className="grid gap-10 lg:grid-cols-12 items-center">
              <div className="lg:col-span-8">
                <h1 className="font-heading text-3xl md:text-5xl font-extrabold tracking-tight text-[#111827] leading-[1.12] mb-5">
                  Legacy System Modernization for Regina Agribusiness &amp; Manufacturing
                </h1>

                {/* Answer-First AEO Summary (50 words) */}
                <p className="text-sm md:text-base text-slate-700 leading-relaxed mb-7 max-w-2xl">
                  Regina manufacturers, ag-suppliers, and Global Transportation Hub operators often rely on decades-old desktop ERPs and custom Access/Excel tools that block real-time inventory visibility. AzeemLab modernizes legacy systems into cloud applications with Saskatchewan 11% GST+PST billing, ERP/CRM APIs, and full source-code ownership-delivered remotely in fixed milestones.
                </p>

                {/* 4 Colored Dot Feature Quadrants */}
                <div className="grid sm:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#E11D48] shrink-0" />
                    <div className="text-xs text-slate-700">
                      <strong className="block text-sm text-[#111827]">Zero-Downtime Bridge</strong>
                      Wrap SQL/Sage/Access without stopping daily ops.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#2563EB] shrink-0" />
                    <div className="text-xs text-slate-700">
                      <strong className="block text-sm text-[#111827]">11% SK Tax Engine</strong>
                      5% GST + 6% PST &amp; farm-input exemptions.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#7C3AED] shrink-0" />
                    <div className="text-xs text-slate-700">
                      <strong className="block text-sm text-[#111827]">100% Source Ownership</strong>
                      No recurring per-seat SaaS fee hikes.
                    </div>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-2.5 w-2.5 rounded-full bg-[#0D9488] shrink-0" />
                    <div className="text-xs text-slate-700">
                      <strong className="block text-sm text-[#111827]">CST Remote Overlap</strong>
                      Delivered from Russia &amp; Pakistan hubs; no SK office.
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#0D9488] hover:bg-[#0F766E] px-6 py-3 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Book Technical Scoping Call</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <a
                    href="#research-evidence"
                    className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 px-6 py-3 text-sm font-semibold text-[#111827] transition-colors"
                  >
                    <span>Regina Research &amp; Costs</span>
                  </a>
                </div>
              </div>

              {/* Right Soft-Yellow Highlight Telemetry Card */}
              <div className="lg:col-span-4">
                <div className="rounded-3xl bg-[#FDF8E8] border border-amber-200/70 p-6 space-y-4">
                  <div className="flex items-center justify-between border-b border-amber-200/70 pb-3">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-900">
                      Regina Snapshot
                    </span>
                    <span className="rounded-full bg-[#0D9488] px-2.5 py-0.5 text-[11px] font-semibold text-white">
                      CST Overlap
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="rounded-2xl bg-white p-3.5 border border-amber-100">
                      <div className="text-2xl font-extrabold tabular-nums text-[#111827]">11%</div>
                      <div className="text-xs text-slate-600">5% GST + 6% PST</div>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-amber-100">
                      <div className="text-2xl font-extrabold tabular-nums text-[#111827]">6–14w</div>
                      <div className="text-xs text-slate-600">Phase 1 (Est.)</div>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-amber-100">
                      <div className="text-2xl font-extrabold tabular-nums text-[#111827]">~$1B</div>
                      <div className="text-xs text-slate-600">Regina mfg GDP/yr</div>
                    </div>
                    <div className="rounded-2xl bg-white p-3.5 border border-amber-100">
                      <div className="text-2xl font-extrabold tabular-nums text-[#111827]">100%</div>
                      <div className="text-xs text-slate-600">Code ownership</div>
                    </div>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pt-1">
                    <strong>Service-Area Disclosure:</strong> AzeemLab serves Regina remotely (<span className="font-mono">merceralexrusskie@gmail.com</span>) and does not maintain a physical Saskatchewan office.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Staggered Horizontal Roadmap ("Course Map" Style from Screenshot) */}
      <ModernizationRoadmap />

      {/* 3. Problem - Agitation - Solution (Stacked Cards) */}
      <section className="py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-8">
            Where Legacy Prairie ERPs &amp; Spreadsheets Break Under Peak Load
          </h2>

          <div className="grid gap-5 md:grid-cols-3">
            <div className="rounded-2xl bg-[#FDF8E8] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-600 px-3 py-1 text-[11px] font-semibold text-white mb-4">
                <AlertTriangle className="w-3.5 h-3.5" />
                <span>01 / PROBLEM</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                Seeding &amp; Harvest Bottlenecks
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                During April–May seeding and August–October harvest surges, field reps and warehouse staff cannot query on-premise desktop ERPs or locked Excel workbooks remotely.
              </p>
            </div>

            <div className="rounded-2xl bg-[#FFF1F2] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D48] px-3 py-1 text-[11px] font-semibold text-white mb-4">
                <ShieldAlert className="w-3.5 h-3.5" />
                <span>02 / AGITATION</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                Hidden Debt, Tax Errors &amp; Lock-In
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                Brittle macros cause misapplied 5% GST + 6% PST exemptions, duplicate BOM revisions on the plant floor, and costly rewrites when a legacy maintainer leaves.
              </p>
            </div>

            <div className="rounded-2xl bg-[#ECFDF5] p-6">
              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#0D9488] px-3 py-1 text-[11px] font-semibold text-white mb-4">
                <Database className="w-3.5 h-3.5" />
                <span>03 / SOLUTION</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                Phased Cloud Modernization
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                We wrap existing SQL/ERP systems with typed REST APIs, deploy fast Next.js operational portals, automate document intake, and hand over 100% of the code.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Interactive Solution Switcher (Pill Tabs + Stacked Cards) */}
      <section id="architecture-matrix" className="py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-2">
            Explore Modernization by Industry, Architecture, or Compliance
          </h2>
          <p className="text-sm text-slate-600 mb-6">
            Select a view below to inspect Regina-specific workflows, system topology, and tax/privacy guardrails.
          </p>
          <ReginaArchitectureTabs />
        </div>
      </section>

      {/* 5. Academic & Regional Research Papers (Screenshot Event-List Card Style) */}
      <section id="research-evidence" className="py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-2">
            Saskatchewan &amp; Regina Research Supporting Modernization
          </h2>
          <p className="text-sm text-slate-600 mb-8">
            Verified academic and regional economic studies (accessed 2026-11-27) anchoring our engineering decisions.
          </p>

          <div className="space-y-4">
            {researchPapers.map((paper) => (
              <article
                key={paper.title}
                className="rounded-2xl bg-[#F5F6F8] p-6 flex flex-col md:flex-row gap-5 items-start"
              >
                <div className="w-12 h-12 rounded-2xl bg-white border border-slate-200 flex items-center justify-center shrink-0">
                  <BookOpen className="w-5 h-5 text-[#2563EB]" />
                </div>
                <div className="flex-1">
                  <div className="text-xs font-semibold text-[#0D9488] mb-1">
                    {paper.citation} • {paper.institution}
                  </div>
                  <h3 className="text-base md:text-lg font-bold text-[#111827] mb-1.5">
                    {paper.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed mb-3">
                    {paper.relevance}
                  </p>
                  <div className="flex flex-wrap items-center gap-2">
                    {paper.tags.map((tag, i) => (
                      <span
                        key={tag}
                        className={`rounded-full px-3 py-1 text-[11px] font-semibold text-white ${i === 0 ? 'bg-[#0D9488]' : i === 1 ? 'bg-[#2563EB]' : 'bg-[#7C3AED]'
                          }`}
                      >
                        {tag}
                      </span>
                    ))}
                    <a
                      href={paper.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="ml-auto inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                    >
                      <span>Source Institution</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Pastel Pricing & Option Comparison Cards */}
      <section className="py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-2">
            Pricing Guidance (Estimate) &amp; Build vs. Buy Comparison
          </h2>
          <p className="text-sm text-slate-600 mb-8">
            One-time milestone CAD estimates locked within 48 hours of discovery-no recurring seat fees.
          </p>

          <div className="grid gap-5 md:grid-cols-3 mb-8">
            <div className="rounded-2xl bg-[#FDF8E8] p-6">
              <div className="text-xs font-bold uppercase text-amber-800 mb-1">Phase 0 • 2–3 Weeks</div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">Legacy Audit &amp; Blueprint</h3>
              <div className="text-2xl font-extrabold tabular-nums text-[#111827] mb-3">CAD $3.5k–$6k</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Full database schema map, SK 11% tax rule audit, and zero-downtime API cutover plan.
              </p>
            </div>
            <div className="rounded-2xl bg-[#F5EEFF] p-6">
              <div className="text-xs font-bold uppercase text-purple-800 mb-1">Phase 1 • 6–12 Weeks</div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">Core Portal / ERP Bridge</h3>
              <div className="text-2xl font-extrabold tabular-nums text-[#111827] mb-3">CAD $20k–$45k</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Next.js + PostgreSQL portal, two-way ERP/CRM sync, RBAC, and automated QA suite.
              </p>
            </div>
            <div className="rounded-2xl bg-[#FFF1F2] p-6">
              <div className="text-xs font-bold uppercase text-rose-800 mb-1">Add-On • 3–5 Weeks</div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">AI Document Automation</h3>
              <div className="text-2xl font-extrabold tabular-nums text-[#111827] mb-3">CAD $8k–$18k</div>
              <p className="text-xs text-slate-600 leading-relaxed">
                BOL/invoice OCR extraction, human-in-the-loop review, and CRM/accounting routing.
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-sm">
                <thead className="bg-[#F5F6F8] text-xs font-bold uppercase text-slate-600 border-b border-slate-200">
                  <tr>
                    <th className="px-5 py-3.5">Criterion</th>
                    <th className="px-5 py-3.5">AzeemLab Phased Build</th>
                    <th className="px-5 py-3.5">Enterprise SaaS ERP</th>
                    <th className="px-5 py-3.5">In-House Hire</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 text-slate-700">
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-[#111827]">Disruption</td>
                    <td className="px-5 py-3.5">Low (parallel API bridge)</td>
                    <td className="px-5 py-3.5">High (full process re-org)</td>
                    <td className="px-5 py-3.5">Medium–High</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-[#111827]">Per-Seat Fees</td>
                    <td className="px-5 py-3.5 text-[#0D9488] font-bold">$0 (one-time build)</td>
                    <td className="px-5 py-3.5">Recurring annual hikes</td>
                    <td className="px-5 py-3.5">Fixed salary + benefits</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-[#111827]">SK 11% Tax &amp; Exemptions</td>
                    <td className="px-5 py-3.5">Built to exact workflow</td>
                    <td className="px-5 py-3.5">Requires paid consultants</td>
                    <td className="px-5 py-3.5">Custom maintained</td>
                  </tr>
                  <tr>
                    <td className="px-5 py-3.5 font-semibold text-[#111827]">Source Code Ownership</td>
                    <td className="px-5 py-3.5">100% client-owned</td>
                    <td className="px-5 py-3.5">None (vendor locked)</td>
                    <td className="px-5 py-3.5">100% client-owned</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Proof & Illustrative Scenario */}
      <section className="py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-8">
            Verified AzeemLab Delivery + Regina Implementation Blueprint
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl bg-[#FDF8E8] p-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-900 mb-3">
                <Layers className="w-4 h-4" />
                <span>ILLUSTRATIVE REGINA SCENARIO (NO SK CASE STUDY YET)</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                Ag-Equipment Parts Distributor near GTH
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed">
                A 40-person parts supplier running an aging desktop inventory database and Excel quote sheets adopts a phased Next.js dealer portal: live stock sync, automated 5% GST + 6% PST farm-exemption validation, and zero manual re-keying into accounting.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5EEFF] p-6">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-[#7C3AED] mb-3">
                <FileCode2 className="w-4 h-4" />
                <span>VERIFIED AZEEMLAB CASE STUDIES</span>
              </div>
              <h3 className="text-lg font-bold text-[#111827] mb-2">
                QuantumLeap AI Platform &amp; GreenLife E-Commerce
              </h3>
              <p className="text-sm text-slate-700 leading-relaxed mb-4">
                In our published portfolio, AzeemLab re-engineered QuantumLeap&apos;s slow MVP into a Next.js real-time dashboard (<strong>98/100 Lighthouse</strong>, <strong>+160% daily active users</strong>) and rebuilt GreenLife&apos;s checkout &amp; inventory integration (<strong>-52% cart abandonment</strong>).
              </p>
              <div className="flex flex-wrap gap-4 text-xs font-bold">
                <Link href="/portfolio/quantumleap-ai-platform" className="text-[#7C3AED] hover:underline">
                  View QuantumLeap →
                </Link>
                <Link href="/portfolio/greenlife-ecommerce" className="text-[#7C3AED] hover:underline">
                  View GreenLife →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQ Rows (Clean Light Bars with Teal Circle Icons) */}
      <section className="py-12 px-4 sm:px-6">
        <div className="container mx-auto max-w-4xl">
          <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-8">
            Frequently Asked Questions
          </h2>

          <div className="space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.question}
                className="rounded-xl bg-[#F5F6F8] px-6 py-4 group"
              >
                <summary className="cursor-pointer list-none font-bold text-sm md:text-base text-[#111827] flex items-center justify-between gap-4">
                  <span>{faq.question}</span>
                  <span className="w-7 h-7 rounded-full bg-[#0D9488] text-white flex items-center justify-center shrink-0">
                    <Plus className="w-4 h-4 transition-transform duration-200 group-open:rotate-45" />
                  </span>
                </summary>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed pr-10">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Pastel Lavender-Blue Support / CTA Banner + E-E-A-T Footer */}
      <section className="py-12 pb-20 px-4 sm:px-6">
        <div className="container mx-auto max-w-6xl">
          <div className="rounded-3xl bg-gradient-to-r from-[#F3E8FF] via-[#EDE9FE] to-[#E0E7FF] p- flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div className="max-w-2xl">
              <div className="text-xs font-bold uppercase tracking-wider text-[#2563EB] mb-2">
                AzeemLab Technical Scoping / 48h Turnaround
              </div>
              <h2 className="font-heading text-2xl md:text-3xl font-extrabold text-[#111827] mb-3">
                Ready to Modernize Your Regina Legacy System Without Downtime?
              </h2>
              <p className="text-sm text-slate-700 leading-relaxed mb-6">
                Share your current stack (Sage, Access, on-prem SQL, or spreadsheets) and receive a fixed-milestone Phase 1 architecture plan.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Ask a Question / Book Call</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/process"
                  className="inline-flex items-center gap-2 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 px-6 py-3 text-sm font-semibold text-[#111827] transition-colors"
                >
                  <span>Our Process</span>
                </Link>
              </div>
            </div>

            <div className="rounded-2xl bg-white/90 border border-purple-200/70 p-5 text-xs text-slate-600 space-y-2 max-w-sm">
              <div className="font-bold text-[#111827]">Authorship &amp; Verification (E-E-A-T)</div>
              <p><strong>Author:</strong> AzeemLab Principal Systems Architecture Team</p>
              <p><strong>Last Updated:</strong> November 27, 2026</p>
              <div className="pt-2 border-t border-slate-200 flex flex-wrap gap-x-3 gap-y-1 font-semibold">
                <Link href="/canada" className="text-[#0D9488] hover:underline">Canada Hub</Link>
                <Link href="/services/ai-automation" className="text-[#0D9488] hover:underline">AI Automation</Link>
                <Link href="/services/web-design" className="text-[#0D9488] hover:underline">Web Engineering</Link>
                <Link href="/pricing/plan_detail/business" className="text-[#0D9488] hover:underline">Pricing</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
