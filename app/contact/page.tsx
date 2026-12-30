import type { Metadata } from 'next';
import Link from 'next/link';
import { ContactForm } from '@/components/ContactForm';
import { Checks, Hero, Section } from '@/components/marketing/ui';

export const metadata: Metadata = { title: 'Talk to a DPP Implementation Specialist', description: 'Discuss products, supplier information, traceability needs or a Digital Product Passport pilot across manufacturing industries with FibraTrace.', alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/contact' } : undefined };

export default function Contact() {
  return (
    <main className="m-main">
      <Hero crumb="Contact" title="Discuss a Digital Product Passport pilot for your products." lead="Tell us about your products, suppliers and buyer requests. We’ll use the details to understand a sensible first scope." />
      <Section tone="paper">
        <div className="m-split" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="m-h2">Tell us what you’re working on</h2>
            <p className="m-copy">Helpful details to include:</p>
            <Checks items={['Product category and number of styles or SKUs', 'Approximate supplier or site count', 'Information and certificates you already hold', 'Buyer requests or target markets']} />
            <p className="m-note" style={{ marginTop: 28 }}>We use your details only to respond to your enquiry. Read our <Link href="/privacy" style={{ textDecoration: 'underline' }}>Privacy Policy</Link>.</p>
          </div>
          <ContactForm />
        </div>
      </Section>
    </main>
  );
}
