import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCanadaCity } from '@/lib/canada-cities';
import { CityHubContent } from '@/components/canada/CityHubContent';
import { createPageMetadata } from '@/lib/site';

const city = getCanadaCity('regina');

export const metadata: Metadata = city
  ? createPageMetadata(
      '/canada/regina',
      `Web Development, AI and Software for ${city.name}, ${city.provinceAbbr} | AzeemLab`,
      `${city.intro} CAD pricing, ${city.tax} ${city.taxDetail} and ${city.privacy} alignment.`
    )
  : { title: 'Page Not Found' };

export default function ReginaHubPage() {
  if (!city) notFound();

  return <CityHubContent city={city} />;
}
