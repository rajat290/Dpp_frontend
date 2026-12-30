import type { Metadata } from 'next';
import { SolutionPage } from '@/components/marketing/SolutionPage';
import { Screen, unsplash } from '@/components/marketing/ui';

export const metadata: Metadata = {
  title: 'Supplier Data for Brands & Sourcing Teams',
  description: 'Collect supplier information, review what was submitted and relate materials to the products they support.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/solutions/brands' } : undefined,
};

export default function Page() {
  return (
    <SolutionPage
      crumb={'For brands and sourcing teams'}
      title={'See what is behind each product'}
      lead={'Coordinate supplier requests, review what comes back and connect materials and evidence to the products in your range.'}
      image={unsplash('1753162657263-cc50d923409e', 2000)}
      problems={[
        { title: 'Follow-ups never end', text: 'Sourcing teams chase the same suppliers across email and chat.' },
        { title: 'No one knows the source', text: 'It is unclear who submitted a value, when, and whether anyone reviewed it.' },
        { title: 'Tiers stay hidden', text: 'You can name your direct supplier, but not what feeds them.' },
      ]}
      featureTitle={'A view your team can check'}
      featureCopy={'Follow a product upstream and see which stages have evidence and which do not.'}
      checks={['Supplier requests and responses in one place', 'Review history with the person and date', 'Known links and gaps in one traceability view', 'Supplier-reported information stays labelled']}
      media={<Screen name="traceability" />}
      stepsTitle={'From supplier list to connected view'}
      steps={[
        { title: 'Set the scope', text: 'Agree the products, suppliers and information that matter.' },
        { title: 'Invite suppliers', text: 'Each one sees only what you ask them for.' },
        { title: 'Review responses', text: 'Accept or return submissions, with a history.' },
        { title: 'Map relationships', text: 'Connect suppliers and materials to finished products.' },
      ]}
    />
  );
}
