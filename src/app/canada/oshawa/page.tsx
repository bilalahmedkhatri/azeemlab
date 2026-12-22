import { FocusedCityContent, focusedCityPages } from '@/components/canada/FocusedCityContent';
import { createPageMetadata } from '@/lib/site';

const city = focusedCityPages.oshawa;
export const metadata = createPageMetadata('/canada/oshawa', city.metaTitle, city.metaDescription);

export default function OshawaPage() {
  return <FocusedCityContent slug="oshawa" />;
}
