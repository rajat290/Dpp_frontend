import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Illustrative customer demo',
  description: 'Explore an illustrative Digital Product Passport and supplier data workflow using fictional sample information.',
  robots: { index: false, follow: false },
};

export default function CustomerDemoLayout({ children }: { children: React.ReactNode }) {
  return children;
}
