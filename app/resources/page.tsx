import { Cta, Head, Hero, Section, unsplash } from '@/components/marketing/ui';
import type { Metadata } from 'next';
import { ResourceBrowser } from '@/components/ResourceBrowser';
import { articles } from '@/lib/articles';

export const metadata: Metadata = {
  title: 'Resources | Product Data, DPP & Supply-Chain Traceability',
  description: 'Practical guides for manufacturers and exporters on Digital Product Passports, product data, supplier collaboration, traceability and supporting evidence.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/resources' } : undefined,
  openGraph: {
    images: ['/opengraph-image'],
    title: 'FibraTrace Resources | Practical product data guides',
    description: 'Guidance for manufacturers and exporters building better product information and supply-chain workflows.',
    type: 'website',
  },
};

export default function Resources() {
  return (
    <main className="m-main">
      <Hero crumb="Resources" title="Better product information starts with better questions." lead="Practical guidance for manufacturers, exporters and supply-chain teams working on product data, supplier collaboration and traceability."
        image={unsplash('1741874299706-2b8e16839aaa', 2000)} />
      <Section>
        <Head title="Explore the library" copy={<p>Search by question or browse a topic.</p>} />
        <ResourceBrowser articles={articles} />
        <p className="m-note" style={{ marginTop: 40 }}>Guides are general educational information, not legal advice, certification or a guarantee of regulatory compliance. Confirm obligations against current official sources.</p>
      </Section>
      <Cta />
    </main>
  );
}
