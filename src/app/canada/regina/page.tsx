import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCanadaCity } from '@/lib/canada-cities';
import { CityHubContent } from '@/components/canada/CityHubContent';
import { createPageMetadata } from '@/lib/site';

const city = getCanadaCity('regina');

export const metadata: Metadata = city
  ? createPageMetadata(
      '/canada/regina',
      city.metaTitle,
      city.metaDescription
    )
  : { title: 'Page Not Found' };

export default function ReginaHubPage() {
  if (!city) notFound();

  return <CityHubContent city={city} />;
}
