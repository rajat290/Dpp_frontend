import type { Metadata } from 'next';
import { SolutionPage } from '@/components/marketing/SolutionPage';
import { Screen, unsplash } from '@/components/marketing/ui';

export const metadata: Metadata = {
  title: 'Product Data for Manufacturers & Exporters',
  description: 'Keep product, material and supplier information together so you can answer buyer requests with evidence attached.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/solutions/manufacturers' } : undefined,
};

export default function Page() {
  return (
    <SolutionPage
      crumb={'For manufacturers'}
      title={'One record for every buyer request'}
      lead={'Keep specifications, composition, supplier details and supporting files together, and reuse them the next time a customer asks.'}
      image={unsplash('1764114903065-4cc137dd303b', 2000)}
      problems={[
        { title: 'Every buyer asks differently', text: 'The same facts are retyped into a new template for each customer.' },
        { title: 'Evidence is scattered', text: 'Declarations and test reports sit in inboxes, shared drives and phones.' },
        { title: 'Gaps show up late', text: 'You find out something is missing when the shipment is already planned.' },
      ]}
      featureTitle={'A record you can answer from'}
      featureCopy={'See each product, its materials and the state of its information in one register.'}
      checks={['Product and material details in one structured view', 'Documents linked to the item they support', 'Missing information visible, with an owner', 'A QR-linked page for the details you choose']}
      media={<Screen name="products" />}
      stepsTitle={'From your files to a reusable record'}
      steps={[
        { title: 'Pick a product group', text: 'Choose the styles or SKUs your buyers ask about most.' },
        { title: 'Load what you have', text: 'Specifications, composition sheets and supplier documents.' },
        { title: 'Fill the gaps', text: 'Send suppliers a clear request for what is missing.' },
        { title: 'Share with context', text: 'Give buyers selected information, or a product passport page.' },
      ]}
    />
  );
}
