import { FocusedCityContent, focusedCityPages } from '@/components/canada/FocusedCityContent';
import { createPageMetadata } from '@/lib/site';

const city = focusedCityPages.winnipeg;
export const metadata = createPageMetadata('/canada/winnipeg', city.metaTitle, city.metaDescription);

export default function WinnipegPage() {
  return <FocusedCityContent slug="winnipeg" />;
}
