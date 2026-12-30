import { Cta, Hero, More, Section } from '@/components/marketing/ui';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'EU Textile Digital Product Passport Timeline',
  description: 'Track the European Commission’s indicative timeline for textile and apparel Digital Product Passport requirements under ESPR.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/regulatory-timeline' } : undefined,
};

const milestones = [
  { date: '20 JUL 2026', state: 'Framework milestone', title: 'EU DPP Registry becomes operational', detail: 'The European Commission’s horizontal DPP framework includes the operational registry and supporting standards work.' },
  { date: 'Q4 2027', state: 'Planned adoption', title: 'Textile ESPR Delegated Act', detail: 'The Commission’s current textile page lists Q4 2027 as the planned adoption window for the textile delegated act. This is an indicative planning date, not a final compliance deadline.' },
  { date: 'After adoption', state: 'Further implementation', title: 'Technical specifications and guidance', detail: 'Additional guidance, technical specifications and implementation measures are expected to support the introduction of textile DPP requirements.' },
  { date: 'At least 18 months after adoption', state: 'Transition period', title: 'Minimum operator transition period', detail: 'The Commission’s horizontal DPP timeline states that economic operators receive a transition period of at least 18 months following adoption of an ESPR delegated act. The textile-specific legal date must be checked when the act is published.' },
];

const sources = [
  ['Commission: textile and apparel', 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport/textile-apparel_en'],
  ['Commission: DPP overview', 'https://single-market-economy.ec.europa.eu/single-market/digital-product-passport_en'],
];

export default function RegulatoryTimeline() {
  return (
    <main className="m-main">
      <Hero crumb="Regulatory timeline" title="Prepare early. Track the rules as they develop." lead="The European Commission’s indicative timeline for textile Digital Product Passport requirements. Dates can change as legislative and technical work progresses." />
      <Section>
        <div style={{ maxWidth: 860 }}>
          <p className="m-panel m-paper" style={{ marginBottom: 40 }}>Textile-specific requirements are expected in a future ESPR delegated act. The exact information requirements and legally binding application date are not yet stated on the Commission’s textile page.</p>
          <ol className="m-rows">
            {milestones.map(item => (
              <li key={item.date} style={{ gridTemplateColumns: 'minmax(0,200px) minmax(0,1fr)' }} className="max-sm:!grid-cols-1">
                <span className="m-num">{item.date}</span>
                <div><span className="m-note">{item.state}</span><h2 className="m-h3">{item.title}</h2><p>{item.detail}</p></div>
              </li>
            ))}
          </ol>
          <p className="m-note" style={{ marginTop: 32 }}>An informational summary, not legal advice. Check the official sources before making business or legal decisions.</p>
          <ul style={{ listStyle: 'none', padding: 0 }}>{sources.map(([label, url]) => <li key={url}><a className="m-link" href={url} target="_blank" rel="noopener noreferrer">{label}</a></li>)}</ul>
          <div style={{ marginTop: 20 }}><More href="/resources" label="Read textile DPP guides" /></div>
        </div>
      </Section>
      <Cta />
    </main>
  );
}
