import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getCanadaCity, getCityServiceAngle } from '@/lib/canada-cities';
import { CityServiceContent } from '@/components/canada/CityServiceContent';
import { createPageMetadata } from '@/lib/site';

const city = getCanadaCity('regina');

type PageProps = {
  params: Promise<{ service: string }>;
};

export function generateStaticParams() {
  return (city?.serviceAngles ?? []).map((angle) => ({ service: angle.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { service: serviceSlug } = await params;
  const angle = city ? getCityServiceAngle(city, serviceSlug) : undefined;
  if (!city || !angle) return { title: 'Page Not Found' };

  return createPageMetadata(
    `/canada/${city.slug}/${angle.slug}`,
    `${angle.title} in ${city.name}, ${city.provinceAbbr} | AzeemLab`,
    `${angle.outcome} Starting from CAD pricing, ${city.tax} ${city.taxDetail} and ${city.privacy} alignment.`
  );
}

export default async function ReginaCityServicePage({ params }: PageProps) {
  const { service: serviceSlug } = await params;
  const angle = city ? getCityServiceAngle(city, serviceSlug) : undefined;
  if (!city || !angle) notFound();

  return <CityServiceContent city={city} angle={angle} />;
}
