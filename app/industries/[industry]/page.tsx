import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { IndustryLandingPage } from '@/components/industries/IndustryLandingPage';
import { industries, industryBySlug } from '@/lib/industries';

type Props = { params: Promise<{ industry: string }> };

export function generateStaticParams() {
  return industries.map(({ slug }) => ({ industry: slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { industry: slug } = await params;
  const industry = industryBySlug[slug];
  if (!industry) return {};
  return {
    title: `${industry.name} Supply Chain Data & Traceability`,
    description: `Explore how FibraTrace helps ${industry.name.toLowerCase()} businesses organise product, material, supplier and evidence information. ${industry.cardValue}`,
    alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: `/industries/${slug}` } : undefined,
    openGraph: {
      title: `${industry.name} supply-chain data solutions | FibraTrace`,
      description: industry.description,
      images: [{ url: industry.image, alt: industry.imageAlt }]
    },
    twitter: { card: 'summary_large_image', title: `${industry.name} | FibraTrace`, description: industry.description }
  };
}

export default async function IndustryPage({ params }: Props) {
  const { industry: slug } = await params;
  const industry = industryBySlug[slug];
  if (!industry) notFound();
  return <IndustryLandingPage industry={industry}/>;
}
