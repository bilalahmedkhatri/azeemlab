export type CityMarketPoint = {
  stat: string;
  label: string;
  source: string;
};

export type CityServiceAngle = {
  slug: string;
  title: string;
  headline: string;
  problem: string;
  outcome: string;
};

export type CityFaq = {
  question: string;
  answer: string;
};

export type CanadaCity = {
  slug: string;
  name: string;
  province: string;
  provinceAbbr: string;
  population: string;
  timezone: string;
  tax: string;
  taxDetail: string;
  privacy: string;
  languages: string;
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  marketPoints: CityMarketPoint[];
  serviceAngles: CityServiceAngle[];
  faqs: CityFaq[];
};

export const canadaCities: CanadaCity[] = [
  {
    slug: 'regina',
    metaTitle: 'Custom Web App Development in Regina, SK | AzeemLab',
    metaDescription: 'Custom web apps, dealer portals and ERP workflow automation for Regina businesses. Remote delivery, CAD quotes and source-code handover.',
    headline: 'Custom web app development for Regina businesses',
    name: 'Regina',
    province: 'Saskatchewan',
    provinceAbbr: 'SK',
    population: '249,217',
    timezone: 'Central Standard (CST)',
    tax: '11%',
    taxDetail: '5% GST + 6% PST',
    privacy: 'PIPEDA',
    languages: 'English',
    intro:
      'Regina is Saskatchewan\'s capital and the operations hub for Prairie agribusiness, advanced manufacturing and Global Transportation Hub logistics. Most mid-sized firms here still run core workflows on older ERP, SQL and desktop tools that cannot keep up with modern supply chains.',
    marketPoints: [
      { stat: '~$1B', label: 'annual regional manufacturing GDP', source: 'Economic Development Regina' },
      { stat: '80%+', label: 'of Canadian farmland surrounds the region', source: 'Economic Development Regina' },
      { stat: '11%', label: 'combined GST + PST on local sales', source: 'Canada Revenue Agency' },
    ],
    serviceAngles: [
      {
        slug: 'ai-automation',
        title: 'Agribusiness workflow automation',
        headline: 'Automate field orders, dispatch and dealer paperwork',
        problem: 'Orders, shipping documents and dealer requests move between email, spreadsheets and a legacy ERP.',
        outcome: 'We connect the systems you already own and automate the repetitive steps without replacing your accounting ledger.',
      },
      {
        slug: 'web-design',
        title: 'Manufacturing and dealer portals',
        headline: 'Give dealers and customers a portal that matches your operation',
        problem: 'Dealers and buyers phone or email for inventory, pricing and order status because there is no self-serve system.',
        outcome: 'A secure Next.js portal with role-based access, live order status and ERP sync.',
      },
      {
        slug: 'seo',
        title: 'SEO services for Regina businesses',
        headline: 'SEO services for Regina manufacturers and B2B teams',
        problem: 'Technical sites bury product and service pages, so regional buyers cannot find them in search.',
        outcome: 'Technical SEO, structured data and regional content architecture built for B2B discovery.',
      },
    ],
    faqs: [
      {
        question: 'Can you modernize our existing Regina ERP instead of replacing it?',
        answer:
          'Yes. We usually keep the accounting core and build a modern web and integration layer around it, then migrate module by module. See the Regina legacy modernization blueprint for the full approach.',
      },
      {
        question: 'How do you handle Saskatchewan 11% GST + PST?',
        answer:
          'We build configurable line-item tax logic that separates 5% GST and 6% PST and supports farm-input and manufacturing exemptions, with an audit trail per invoice.',
      },
      {
        question: 'Do you work in Regina time and who owns the code?',
        answer:
          'We deliver remotely with scheduled overlap for Central Standard Time. Every engagement includes 100% client ownership of the Git repository, documentation and deployment.',
      },
    ],
  },
  {
    slug: 'moncton',
    metaTitle: 'Moncton Web Design & Small Business Automation | AzeemLab',
    metaDescription: 'Web design, custom development and small business automation for Moncton. Plan English/French content, CRM integrations and a CAD-priced project.',
    headline: 'Web design and small business automation in Moncton',
    name: 'Moncton',
    province: 'New Brunswick',
    provinceAbbr: 'NB',
    population: '188,036',
    timezone: 'Atlantic (AST)',
    tax: '15%',
    taxDetail: 'HST',
    privacy: 'PIPEDA',
    languages: 'English + French',
    intro:
      'Moncton is Atlantic Canada\'s fastest-growing metro and its bilingual back-office, insurance and logistics hub. With more than 180 transportation and warehousing firms and a workforce that is 43% English-French bilingual, the city runs on multilingual service and complex distribution workflows.',
    marketPoints: [
      { stat: '3,100+', label: 'employer establishments in the city', source: 'City of Moncton / Jupia 2025' },
      { stat: '180+', label: 'transportation, logistics and warehousing firms', source: 'Moncton Impact' },
      { stat: '43.6%', label: 'of residents speak both English and French', source: 'City of Moncton Community Profile' },
    ],
    serviceAngles: [
      {
        slug: 'ai-integrations',
        title: 'Bilingual AI chatbot integration',
        headline: 'English and French AI chatbot integration for Moncton businesses',
        problem: 'Insurance, finance and 3PL teams answer the same questions twice, in two languages, across email and phone.',
        outcome: 'A guardrailed assistant with language detection, knowledge search and CRM sync, with human handoff for edge cases.',
      },
      {
        slug: 'ai-automation',
        title: 'Logistics and 3PL dispatch automation',
        headline: 'Turn dispatch, customs and bill-of-lading paperwork into a pipeline',
        problem: 'Dispatch boards, customs documents and proof of delivery live in spreadsheets and inboxes.',
        outcome: 'OCR, routing rules and ERP sync that remove double entry and give live shipment status.',
      },
      {
        slug: 'web-design',
        title: 'Insurance and finance client portals',
        headline: 'Replace legacy policy and claims screens with a secure portal',
        problem: 'Policyholders and brokers cannot self-serve because claims and policy data sit in older systems.',
        outcome: 'A secure Next.js portal with role-based access, audit logs and a clean integration layer.',
      },
    ],
    faqs: [
      {
        question: 'Can your AI handle both English and French customer support?',
        answer:
          'Yes. We detect the language of each message, answer from an approved knowledge base in that language, and route low-confidence or sensitive cases to a human. French and English content are maintained together.',
      },
      {
        question: 'How is 15% HST handled in quotes and invoices?',
        answer:
          'We build HST-aware billing and reporting into the system, with the 15% rate applied and broken out correctly for New Brunswick customers and CRA reporting.',
      },
      {
        question: 'Do you overlap with Atlantic time and who owns the code?',
        answer:
          'We schedule overlap for Atlantic Standard Time. Every project includes 100% client ownership of the Git repository, documentation and cloud deployment.',
      },
    ],
  },
  {
    slug: 'kelowna',
    metaTitle: 'Full-Stack Web Development in Kelowna, BC | AzeemLab',
    metaDescription: 'Full-stack web development for Kelowna businesses. Custom booking sites, customer portals, inventory integrations and seasonal workflow automation.',
    headline: 'Full-stack web development for Kelowna businesses',
    name: 'Kelowna',
    province: 'British Columbia',
    provinceAbbr: 'BC',
    population: '220,000+',
    timezone: 'Pacific (PT)',
    tax: '12%',
    taxDetail: '5% GST + 7% PST',
    privacy: 'PIPEDA + BC PIPA',
    languages: 'English',
    intro:
      'Kelowna is the largest city in British Columbia\'s Interior and a rare mix of tourism, agriculture, aerospace and digital tech. With more than 40 wineries nearby, 737 farms and 467 tech companies, local businesses need booking, commerce and operations systems that handle sharp seasonal swings.',
    marketPoints: [
      { stat: '$2.4B', label: 'annual tourism output in the Kelowna area', source: 'Central Okanagan Economic Development Commission' },
      { stat: '467', label: 'tech companies in the Central Okanagan', source: 'COEDC Economic Profile 2024' },
      { stat: '737', label: 'farms across the Central Okanagan', source: 'COEDC Economic Profile 2024' },
    ],
    serviceAngles: [
      {
        slug: 'web-design',
        title: 'Tourism and hospitality booking sites',
        headline: 'Turn seasonal demand into direct bookings, not OTA fees',
        problem: 'Hotels, tours and wineries take bookings by phone or lose margin to third-party platforms.',
        outcome: 'A fast booking site with availability sync, deposits and mobile-first checkout.',
      },
      {
        slug: 'ecommerce',
        title: 'Winery and agri-food direct sales',
        headline: 'Sell wine and farm products online without compliance headaches',
        problem: 'Direct sales need age verification, province-specific shipping rules and live inventory.',
        outcome: 'A compliant storefront with age gates, shipping logic and inventory sync.',
      },
      {
        slug: 'ai-automation',
        title: 'Small business workflow automation',
        headline: 'Marketing and operations automation for Kelowna businesses',
        problem: 'Seasonal staffing, purchase orders and fulfilment are coordinated manually across tools.',
        outcome: 'Connect enquiry forms to your CRM, route follow-up tasks to your team, and automate document handling and order updates around seasonal demand.',
      },
    ],
    faqs: [
      {
        question: 'How do you handle BC PIPA and customer data?',
        answer:
          'We apply role-based access, encryption in transit and at rest, audit logging and consent capture aligned with PIPEDA and British Columbia\'s PIPA.',
      },
      {
        question: 'How is 12% GST + PST applied to online sales?',
        answer:
          'We build province-aware tax logic that applies 5% GST and 7% PST for BC customers, with configurable rules for out-of-province shipping.',
      },
      {
        question: 'Can you support age verification and alcohol shipping rules?',
        answer:
          'Yes. We implement age gates, delivery restrictions and carrier handoff checks, and keep the rules configurable as provincial regulations change.',
      },
    ],
  },
  {
    slug: 'halifax',
    metaTitle: 'Halifax Web Development & Business Automation | AzeemLab',
    metaDescription: 'Custom web development and small business automation for Halifax teams. Connect portals, documents and existing systems with remote delivery and CAD quotes.',
    headline: 'Web development and small business automation in Halifax',
    name: 'Halifax',
    province: 'Nova Scotia',
    provinceAbbr: 'NS',
    population: '465,703',
    timezone: 'Atlantic (AST)',
    tax: '14%',
    taxDetail: 'HST',
    privacy: 'PIPEDA',
    languages: 'English',
    intro:
      'Halifax is Atlantic Canada\'s largest urban centre and Canada\'s ocean city. Ocean science, defence, life sciences and a fast-growing tech sector create demand for secure data platforms, portals and AI tools that can handle sensitive research and operational data.',
    marketPoints: [
      { stat: '500+', label: 'ocean-sector companies in Nova Scotia', source: 'Halifax Partnership' },
      { stat: '2,000+', label: 'technology companies in Halifax', source: 'Halifax Partnership' },
      { stat: '17,000', label: 'aerospace and defence jobs across the province', source: 'Halifax Partnership' },
    ],
    serviceAngles: [
      {
        slug: 'ai-integrations',
        title: 'Ocean and defence data assistants',
        headline: 'Make decades of research and reports searchable',
        problem: 'Sensor readings, survey reports and operational documents are trapped in PDFs and disconnected systems.',
        outcome: 'A retrieval-augmented assistant over approved documents, with access controls and citations.',
      },
      {
        slug: 'web-design',
        title: 'Health and life-sciences portals',
        headline: 'Secure portals for clinical and partner workflows',
        problem: 'Patient, trial and partner workflows run on legacy screens and manual handoffs.',
        outcome: 'A secure Next.js portal with audit trails, role-based access and integration to existing systems.',
      },
      {
        slug: 'seo',
        title: 'SEO services in Halifax',
        headline: 'SEO services for Halifax businesses',
        problem: 'Strong products are invisible because the site lacks technical structure and content depth.',
        outcome: 'Technical SEO, service-page content and internal linking for Halifax businesses, including tech and SaaS teams. Start with crawl and index checks, then prioritise fixes using Search Console.',
      },
    ],
    faqs: [
      {
        question: 'Can you work with sensitive ocean and defence data?',
        answer:
          'We design for least-privilege access, encryption, audit logging and deployment in the environment your contract requires. We scope data residency and access rules before any build starts.',
      },
      {
        question: 'How is Nova Scotia 14% HST handled?',
        answer:
          'We apply the current 14% HST rate in billing and reporting, with line-item tax logic and clean exports for accounting and CRA filing.',
      },
      {
        question: 'Do you overlap with Atlantic time and who owns the code?',
        answer:
          'We schedule overlap for Atlantic Standard Time. Every project includes 100% client ownership of the Git repository, documentation and cloud deployment.',
      },
    ],
  },
  {
    slug: 'victoria',
    metaTitle: 'Custom Web Development in Victoria, BC | AzeemLab',
    metaDescription: 'Custom web development for Victoria businesses. Plan accessible customer portals, booking workflows and integrations with your existing business tools.',
    headline: 'Custom web development for Victoria businesses',
    name: 'Victoria',
    province: 'British Columbia',
    provinceAbbr: 'BC',
    population: '397,237',
    timezone: 'Pacific (PT)',
    tax: '12%',
    taxDetail: '5% GST + 7% PST',
    privacy: 'PIPEDA + BC PIPA',
    languages: 'English',
    intro:
      'Victoria is British Columbia\'s capital and its highest-output tech region, with more than 1,170 tech firms and a globally recognized ocean and blue-economy cluster. Public-sector, tourism and marine organizations here need accessible, secure systems that work with legacy procurement and data rules.',
    marketPoints: [
      { stat: '1,170', label: 'tech firms generating $5.9B in annual revenue', source: 'VIATEC 2023' },
      { stat: '4.9M', label: 'annual visitors to Greater Victoria', source: 'Destination Greater Victoria 2023' },
      { stat: '20,000+', label: 'people employed in the tech sector', source: 'VIATEC 2023' },
    ],
    serviceAngles: [
      {
        slug: 'web-design',
        title: 'Public-sector-adjacent and tech portals',
        headline: 'Ship accessible, secure portals that pass procurement review',
        problem: 'Public-facing services need WCAG accessibility, audit trails and clear data handling before they can launch.',
        outcome: 'A Next.js portal built to accessibility and security requirements, with documentation for review.',
      },
      {
        slug: 'ai-automation',
        title: 'Marine and blue-economy data workflows',
        headline: 'Turn vessel and sensor data into decisions',
        problem: 'Marine and environmental data arrives in mixed formats and is reconciled by hand.',
        outcome: 'Automated ingestion, validation and dashboards that keep operational teams out of spreadsheets.',
      },
      {
        slug: 'seo',
        title: 'SEO services in Victoria, BC',
        headline: 'SEO services for Victoria, BC businesses',
        problem: 'Seasonal tourism and competitive SaaS keywords are expensive without a strong technical foundation.',
        outcome: 'Technical SEO, local service-page content and structured data for Victoria tourism and SaaS businesses. Use crawl checks and Search Console reporting to prioritise work.',
      },
    ],
    faqs: [
      {
        question: 'How do you handle BC PIPA and public-sector data rules?',
        answer:
          'We apply least-privilege access, encryption, audit logging and consent capture aligned with PIPEDA and BC PIPA, and document data flows for procurement and privacy review.',
      },
      {
        question: 'How is 12% GST + PST applied?',
        answer:
          'We build province-aware tax logic that applies 5% GST and 7% PST for BC customers, with configurable rules for other provinces.',
      },
      {
        question: 'Do you overlap with Pacific time and who owns the code?',
        answer:
          'We schedule overlap for Pacific Time. Every project includes 100% client ownership of the Git repository, documentation and cloud deployment.',
      },
    ],
  },
];

export const serviceDeliverables: Record<string, string[]> = {
  'web-design': [
    'Responsive Next.js build',
    'CMS and content structure',
    'On-page and technical SEO',
    'Analytics and conversion tracking',
  ],
  ecommerce: [
    'Storefront and checkout',
    'Payment and tax configuration',
    'Inventory and order sync',
    'Shipping and fulfilment rules',
  ],
  seo: [
    'Technical SEO audit',
    'Structured data and schema',
    'Content and keyword architecture',
    'Monthly reporting and fixes',
  ],
  branding: [
    'Logo and visual system',
    'Typography and colour tokens',
    'Brand guidelines',
    'Social and launch assets',
  ],
  'ai-integrations': [
    'Guardrailed assistant or search',
    'Knowledge base and retrieval',
    'CRM or ERP integration',
    'Human handoff and logging',
  ],
  'ai-automation': [
    'Workflow mapping',
    'Document and data ingestion',
    'Integration and routing rules',
    'Monitoring and retries',
  ],
};

export const sharedFaqs: CityFaq[] = [
  {
    question: 'How are prices quoted?',
    answer:
      'Prices are quoted in Canadian dollars and confirmed in writing before work begins. Hosting, third-party subscriptions and AI usage are separate from the project price.',
  },
  {
    question: 'Do we own the source code?',
    answer:
      'Yes. Every engagement includes 100% client ownership of the Git repository, documentation and cloud deployment. There are no per-seat SaaS fees.',
  },
];

export function getCanadaCity(slug: string): CanadaCity | undefined {
  return canadaCities.find((city) => city.slug === slug);
}

export function getCityServiceAngle(city: CanadaCity, slug: string): CityServiceAngle | undefined {
  return city.serviceAngles.find((angle) => angle.slug === slug);
}

export function canadaCityPaths(): string[] {
  return canadaCities.flatMap((city) => [
    `/canada/${city.slug}`,
    ...city.serviceAngles.map((angle) => `/canada/${city.slug}/${angle.slug}`),
  ]);
}
