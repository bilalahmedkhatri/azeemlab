import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { canadaCities, getCanadaCity } from '@/lib/canada-cities';
import { CityHubContent } from '@/components/canada/CityHubContent';
import { MonctonContent } from '@/components/canada/MonctonContent';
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
    city.metaTitle,
    city.metaDescription
  );
}

export default async function CityPage({ params }: PageProps) {
  const { city: slug } = await params;
  const city = getCanadaCity(slug);
  if (!city) notFound();

  return city.slug === 'moncton' ? <MonctonContent /> : <CityHubContent city={city} />;
}
