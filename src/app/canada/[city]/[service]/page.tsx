import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { canadaCities, getCanadaCity, getCityServiceAngle } from '@/lib/canada-cities';
import { CityServiceContent } from '@/components/canada/CityServiceContent';
import { createPageMetadata } from '@/lib/site';

type PageProps = {
  params: Promise<{ city: string; service: string }>;
};

export function generateStaticParams() {
  return canadaCities.flatMap((city) =>
    city.serviceAngles.map((angle) => ({ city: city.slug, service: angle.slug }))
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCanadaCity(citySlug);
  const angle = city ? getCityServiceAngle(city, serviceSlug) : undefined;
  if (!city || !angle) return { title: 'Page Not Found' };

  return createPageMetadata(
    `/canada/${city.slug}/${angle.slug}`,
    `${angle.title} in ${city.name}, ${city.provinceAbbr} | AzeemLab`,
    `${angle.outcome} Starting from CAD pricing, ${city.tax} ${city.taxDetail} and ${city.privacy} alignment.`
  );
}

export default async function CityServicePage({ params }: PageProps) {
  const { city: citySlug, service: serviceSlug } = await params;
  const city = getCanadaCity(citySlug);
  const angle = city ? getCityServiceAngle(city, serviceSlug) : undefined;
  if (!city || !angle) notFound();

  return <CityServiceContent city={city} angle={angle} />;
}
