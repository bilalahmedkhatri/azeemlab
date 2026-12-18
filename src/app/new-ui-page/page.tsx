import { services, caseStudies } from '@/lib/data';
import { homeFaqs } from '@/lib/search-content';
import { serviceShowcaseVisuals } from '@/lib/visuals';
import { NewUiHome } from '@/components/sections/NewUiHome';

const featuredSlugs = ['sikander-arts-karachi', 'ai-letter-generator', 'quantumleap-ai-platform'];

export default function NewUiPage() {
  return <NewUiHome
    services={services.map(({ slug, title, description }) => ({ slug, title, description, image: serviceShowcaseVisuals[slug].src }))}
    projects={featuredSlugs.flatMap(slug => caseStudies.filter(project => project.slug === slug).map(project => ({ slug, client: project.client, category: project.category })))}
    faqs={homeFaqs}
  />;
}
