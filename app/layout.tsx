// Deployment retry marker: no runtime behavior changed.
import type { Metadata } from 'next';
import './globals.css';
import './portal.css';
import './phase5-product-experience.css';
import './colour.css';
import './site.css';
import { Noto_Sans } from 'next/font/google';
import { SiteChromeGate } from '@/components/SiteChromeGate';

const brandFont = Noto_Sans({ subsets: ['latin'], variable: '--font-brand', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ? new URL(process.env.NEXT_PUBLIC_SITE_URL) : undefined;

export const metadata: Metadata = {
  metadataBase: siteUrl,
  title: { default: 'Supply Chain Data Infrastructure & Traceability | FibraTrace', template: '%s | FibraTrace' },
  description: 'Connect product, material, supplier and evidence information across manufacturing supply chains. Organise traceability, product identity and data exchange workflows across industries.',
  applicationName: 'FibraTrace',
  alternates: siteUrl ? { canonical: '/' } : undefined,
  openGraph: {
    type: 'website',
    siteName: 'FibraTrace',
    title: 'Supply-chain data infrastructure for manufacturers and exporters',
    description: 'Connect product records, material details, supplier contributions and supporting evidence across manufacturing supply chains.',
  },
  twitter: { card: 'summary_large_image', title: 'FibraTrace | Product data & traceability', description: 'Supply-chain data infrastructure and traceability workflows for manufacturers and exporters across industries.' },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 } },
};

const structuredData = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      name: 'FibraTrace',
      description: 'Supply-chain data infrastructure for manufacturers, exporters and suppliers across multiple industries.',
      logo: siteUrl ? new URL('/brand-mark.svg', siteUrl).toString() : undefined,
      url: siteUrl?.toString(),
    },
    {
      '@type': 'WebSite',
      name: 'FibraTrace',
      description: 'Product, material, supplier and evidence data infrastructure for complex manufacturing supply chains.',
      url: siteUrl?.toString(),
      publisher: { '@type': 'Organization', name: 'FibraTrace' },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" className={`${brandFont.variable}`}><body><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}/><SiteChromeGate>{children}</SiteChromeGate></body></html>;
}
