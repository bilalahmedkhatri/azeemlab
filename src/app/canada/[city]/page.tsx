import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { canadaCities, getCanadaCity } from '@/lib/canada-cities';
import { CityHubContent } from '@/components/canada/CityHubContent';
import { createPageMetadata } from '@/lib/site';

type PageProps = {
  params: Promise<{ city: string }>;
};

export function generateStaticParams() {
  return canadaCities.map((city) => ({ city: city.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: slug } = await params;
  const city = getCanadaCity(slug);
  if (!city) return { title: 'Page Not Found' };

  return createPageMetadata(
    `/canada/${city.slug}`,
    `Web Development, AI and Software for ${city.name}, ${city.provinceAbbr} | AzeemLab`,
    `${city.intro} CAD pricing, ${city.tax} ${city.taxDetail} and ${city.privacy} alignment.`
  );
}

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCanadaCity(slug);
  if (!city) notFound();

  return <CityHubContent city={city} />;
}
