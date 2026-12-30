import type { Metadata } from 'next';
import { ReadinessChecklist } from '@/components/marketing/ReadinessChecklist';
import { Hero, Section } from '@/components/marketing/ui';

export const metadata: Metadata = {
  title: 'Digital Product Passport Readiness Checklist',
  description: 'A 15-point self-check covering product, material, supplier and evidence information before a Digital Product Passport pilot.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/dpp-readiness-checklist' } : undefined,
};

export default function Page() {
  return (
    <main className="m-main">
      <Hero crumb="Readiness checklist" title="How ready is your product information?" lead="Tick what is true today for one product group. No email needed." />
      <Section><ReadinessChecklist /></Section>
    </main>
  );
}
