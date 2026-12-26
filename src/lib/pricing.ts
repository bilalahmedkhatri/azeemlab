export const PRICING_CURRENCY = 'CAD' as const;

export function formatCad(amount: number): string {
  return `${PRICING_CURRENCY} $${amount.toLocaleString('en-CA')}`;
}

export type PackageTier = {
  name: string;
  tagline: string;
  price: number;
  priceLabel: string;
  featured?: boolean;
  includes: string[];
};

export const packageTiers: PackageTier[] = [
  {
    name: 'Launch',
    tagline: 'A focused, fast site for a growing Canadian business.',
    price: 3200,
    priceLabel: 'Starting from',
    includes: [
      'Up to 5 responsive pages',
      'CMS and blog setup',
      'On-page and technical SEO',
      'Contact and lead forms',
      'Three revision rounds',
      'Launch handover',
    ],
  },
  {
    name: 'Growth',
    tagline: 'A fuller site with search and one AI feature built in.',
    price: 6500,
    priceLabel: 'Starting from',
    featured: true,
    includes: [
      'Up to 10 responsive pages',
      'CMS, blog and content structure',
      'Technical SEO and schema',
      'One scoped AI feature',
      'Analytics and conversion tracking',
      'Three revision rounds',
    ],
  },
  {
    name: 'Scale',
    tagline: 'Custom platforms, portals and legacy modernization.',
    price: 16000,
    priceLabel: 'Custom, from',
    includes: [
      'Custom web apps and client portals',
      'ERP/CRM and payment integrations',
      'AI workflow automation',
      'Role-based access and audit logs',
      'Automated testing and CI',
      'Milestone-based delivery',
    ],
  },
];

export type ServiceBand = {
  slug: string;
  label: string;
  starter: number;
  range: string;
  note: string;
};

export const serviceBands: ServiceBand[] = [
  {
    slug: 'web-design',
    label: 'Web design & development',
    starter: 3200,
    range: 'CAD $3,200–$18,000',
    note: '5–10 pages, CMS, SEO setup',
  },
  {
    slug: 'ecommerce',
    label: 'E-commerce development',
    starter: 3200,
    range: 'CAD $3,200–$25,000',
    note: 'Theme or custom store, payments',
  },
  {
    slug: 'seo',
    label: 'SEO & digital marketing',
    starter: 900,
    range: 'CAD $900 audit · $1,200+/mo',
    note: 'Audit, local SEO, content',
  },
  {
    slug: 'branding',
    label: 'Branding & visual identity',
    starter: 1200,
    range: 'CAD $1,200–$7,000',
    note: 'Starter identity to full system',
  },
  {
    slug: 'ai-integrations',
    label: 'AI integrations',
    starter: 2200,
    range: 'CAD $2,200–$15,000',
    note: 'Chatbots, RAG, assistants',
  },
  {
    slug: 'ai-automation',
    label: 'AI workflow automation',
    starter: 2200,
    range: 'CAD $2,200–$12,000',
    note: 'Integrations and pipelines',
  },
];

export const carePlan = {
  label: 'Care & support plan',
  price: 400,
  note: 'Hosting and monitoring, plus up to one hour of minor fixes or content changes per month.',
};

export const pricingFootnote =
  'Starting prices in CAD, before tax. Hosting is separate unless included in a care plan. Third-party subscriptions, ad spend and AI usage are separate. Final scope and price are confirmed in writing before work begins.';
