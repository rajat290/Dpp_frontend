import type { Metadata } from 'next';
import { PublicPassport } from '@/components/portal/PublicPassport';

export const metadata: Metadata = {
  title: 'Demonstration product passport',
  description: 'Explore an illustrative customer-facing product passport built from sample textile product information.',
  robots: { index: false, follow: false },
};

export default function PassportDemoPage() {
  return <PublicPassport identifier="demo-at-2048" />;
}
