import type { Metadata } from 'next';
import { Hero } from '@/components/marketing/ui';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="m-main">
      <Hero large title="We couldn’t find that page" lead="It may have moved, or the address may be wrong." primary={{ label: 'Back to home', href: '/' }} secondary={{ label: 'Read the guides', href: '/resources' }} />
    </main>
  );
}
