import { ProjectLinks } from './ProjectLinks';
import { NewUiHome } from './NewUiHome';
import { services, caseStudies } from '@/lib/data';
import { homeFaqs } from '@/lib/search-content';
import { JSONLD } from '@/components/SEO/JSONLD';
import { createFAQSchema } from '@/lib/schema';
import { agencyVisual, serviceShowcaseVisuals } from '@/lib/visuals';
import { absoluteUrl } from '@/lib/site';

const serviceNames: Record<string, string> = {
  'web-design': 'Web design & development',
  branding: 'Brand strategy & identity',
  seo: 'SEO & digital marketing',
  ecommerce: 'E-commerce experiences',
  'ai-integrations': 'AI integration',
  'ai-automation': 'Workflow automation',
};

const projectCopy: Record<string, { summary: string }> = {
  'sikander-arts-karachi': { summary: 'A polished digital home for a painting specialist, complete with a 3D room visualiser and custom cost estimator.' },
  'ai-letter-generator': { summary: 'An AI writing experience with guided prompts, flexible templates, and professional letters in moments.' },
  'quantumleap-ai-platform': { summary: 'A responsive AI platform with a clearer dashboard and a smoother path from complex data to useful insight.' },
};

export function AgencyHome() {
  const projects = ['sikander-arts-karachi', 'ai-letter-generator', 'quantumleap-ai-platform']
    .flatMap(slug => caseStudies.filter(project => project.slug === slug));

  return <>
    <JSONLD id="home-faq-schema" data={{ '@context': 'https://schema.org', ...createFAQSchema(homeFaqs) }} />
    <JSONLD id="home-page-schema" data={{ '@context': 'https://schema.org', '@type': 'WebPage', url: absoluteUrl('/'), name: 'Web Design, AI Chatbots & Automation | AzeemLab', primaryImageOfPage: { '@type': 'ImageObject', url: absoluteUrl(agencyVisual.src), width: agencyVisual.width, height: agencyVisual.height } }} />
    <NewUiHome
      embedded
      services={services.map(service => ({ slug: service.slug, title: serviceNames[service.slug] || service.title, description: service.description, image: serviceShowcaseVisuals[service.slug].src }))}
      projects={projects.map(project => ({ slug: project.slug, client: project.client, category: project.category, summary: projectCopy[project.slug]?.summary }))}
      faqs={homeFaqs}
      heroImageAlt={agencyVisual.alt}
      heroCaption={agencyVisual.caption}
      processDescription="No guesswork. Just a collaborative process that takes your project from the first conversation to launch."
      extra={<ProjectLinks mode="both" />}
    />
  </>;
}
