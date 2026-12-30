import type { Metadata } from 'next';
import { Cta, Head, Hero, Screen, Section, Split } from '@/components/marketing/ui';

export const metadata: Metadata = {
  title: 'FibraTrace vs Spreadsheets for Product Traceability',
  description: 'Where spreadsheets and email work for supplier data, where they break down, and what a connected product record changes.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/compare/spreadsheets' } : undefined,
};

const rows = [
  ['Asking suppliers for information', 'Email threads and attached templates', 'A request per supplier, with open items visible'],
  ['Finding the file behind a material', 'Search folders and inboxes', 'Documents linked to the record they support'],
  ['Knowing who said what', 'Depends on file names and memory', 'Submitter, reviewer and date recorded'],
  ['Seeing what is missing', 'Compare sheets by hand', 'Gaps listed against each product'],
  ['Controlling what is shared', 'Forward a whole file', 'Choose what appears on a product page'],
  ['Cost to start', 'Already on your computer', 'A scoped pilot, priced before work begins'],
];

export default function Compare() {
  return (
    <main className="m-main">
      <Hero crumb="Compare" title="Spreadsheets are fine, until the questions connect." lead="For a few products and one or two suppliers, a spreadsheet may be all you need. The strain shows when the same facts must be traced, reviewed and reused."
        primary={{ label: 'Book a demo', href: '/contact' }} secondary={{ label: 'Check your readiness', href: '/dpp-readiness-checklist' }} />
      <Section>
        <Head title="Task by task" />
        <table className="m-table">
          <thead><tr><th scope="col">The task</th><th scope="col">Spreadsheets and email</th><th scope="col">FibraTrace</th></tr></thead>
          <tbody>{rows.map(([task, before, after]) => <tr key={task}><th scope="row">{task}</th><td data-label="Spreadsheets and email">{before}</td><td data-label="FibraTrace">{after}</td></tr>)}</tbody>
        </table>
        <p className="m-note" style={{ marginTop: 24 }}>Existing sheets and documents are the usual starting input for a pilot.</p>
      </Section>
      <Section tone="paper"><Split title="Documents that stay with the record" copy={<p>Each file is listed with its supplier, the record it supports and its review state.</p>} media={<Screen name="documents" />} /></Section>
      <Cta />
    </main>
  );
}
