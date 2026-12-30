import { Columns, Cta, Head, Hero, Rows, Section } from '@/components/marketing/ui';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Trust Center | FibraTrace Security & Data Governance',
  description: 'Review FibraTrace application-level access controls, workspace isolation, audit history and published security boundaries.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/trust' } : undefined,
};

const controls = [
  { title: 'Role-based access', text: 'Platform, operations and customer workspace roles are separated. Customer workspaces distinguish administrators from contributors, with supplier access scoped to assigned relationships.' },
  { title: 'Workspace isolation', text: 'The database applies PostgreSQL row-level security policies to workspace-bound records. Application authorization remains required as an additional control.' },
  { title: 'Audit and review history', text: 'The data model records workspace audit events and durable document-review history, including the actor, action or decision and timestamp where applicable.' },
  { title: 'Credential handling', text: 'Password credentials are stored as password hashes. Session and one-time action tokens are stored as hashes rather than raw tokens.' },
  { title: 'Transport and browser protections', text: 'Production responses configure HTTPS Strict Transport Security alongside content-type, framing, referrer and permissions-policy protections.' },
];

const toConfirm = [
  { title: 'Hosting region and data residency', text: 'Confirm against the active hosting and database configuration.' },
  { title: 'Encryption at rest and key management', text: 'Confirm against the configured database and object-storage providers.' },
  { title: 'Backup, restore and retention commitments', text: 'Document verified provider settings and the recovery process.' },
  { title: 'Independent certifications and penetration testing', text: 'No certification or independent test is claimed on this page.' },
];

export default function TrustCenter() {
  return (
    <main className="m-main">
      <Hero crumb="Trust Center" title="Clear controls. Honest boundaries." lead="The application safeguards implemented in FibraTrace today, kept separate from infrastructure details and attestations that have not been verified." />
      <Section>
        <Head title="How access and information are handled" copy={<p>These describe the application and database design. They are not a penetration-test report, certification or audit opinion.</p>} />
        <Columns cols={3} items={controls.map((c, i) => ({ number: `0${i + 1}`, title: c.title, text: c.text }))} />
      </Section>
      <Section tone="paper">
        <div className="m-split m-even" style={{ alignItems: 'start' }}>
          <div><h2 className="m-h2">What we confirm before a customer deployment</h2><p className="m-copy">Some facts depend on the production provider and configuration. We confirm them against the active deployment.</p></div>
          <Rows items={toConfirm} />
        </div>
      </Section>
      <Cta title="Need to review a specific requirement?" copy="Share your security questionnaire or data-handling requirements and we will tell you what is supported, what needs configuration and what is out of scope." label="Contact FibraTrace" />
    </main>
  );
}
