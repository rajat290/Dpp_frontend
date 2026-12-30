import type { Metadata } from 'next';
import { SolutionPage } from '@/components/marketing/SolutionPage';
import { Screen, unsplash } from '@/components/marketing/ui';

export const metadata: Metadata = {
  title: 'For Suppliers Responding to Information Requests',
  description: 'See what your customer is asking for, submit details and files together and share only what is relevant.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/solutions/suppliers' } : undefined,
};

export default function Page() {
  return (
    <SolutionPage
      crumb={'For suppliers'}
      title={'A clear request, one place to reply'}
      lead={'If a customer invites you to FibraTrace, you see exactly what they need and can send details and files together.'}
      image={unsplash('1779031242515-205111711b23', 2000)}
      problems={[
        { title: 'Unclear requests', text: 'A spreadsheet arrives with columns nobody has explained.' },
        { title: 'Repeated work', text: 'You send the same certificate again because it was lost.' },
        { title: 'Oversharing', text: 'Sending a whole file reveals more than the customer needs.' },
      ]}
      featureTitle={'Less chasing on both sides'}
      featureCopy={'Your customer tracks each request by status and due date, so you are asked once and asked clearly.'}
      checks={['A single list of what is still open', 'Access limited to your assigned relationships', 'Submissions recorded with a date', 'Nothing shared beyond what you send']}
      media={<Screen name="requests" />}
      stepsTitle={'From invitation to reply'}
      steps={[
        { title: 'Accept the invitation', text: 'Set up access from the link your customer sends.' },
        { title: 'Read the request', text: 'Each item says what is needed and for which product.' },
        { title: 'Submit details and files', text: 'Add values and supporting documents together.' },
        { title: 'Respond to questions', text: 'Update anything your customer sends back.' },
      ]}
    />
  );
}
