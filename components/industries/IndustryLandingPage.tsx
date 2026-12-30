import type { IndustryProfile } from '@/lib/industries';
import { Checks, Columns, Cta, Head, Hero, Section, Split } from '@/components/marketing/ui';

const productFoundation = [
  { title: 'Product & material records', detail: 'Structured records for selected products, materials, components and specifications.' },
  { title: 'Supplier records', detail: 'Company and supplier information that can be related to products and materials.' },
  { title: 'Documents & evidence', detail: 'A product-context approach to organising supporting files and references.' },
  { title: 'Traceability relationships', detail: 'Connect the records that describe known product, material and supplier relationships.' },
  { title: 'Product identity pages', detail: 'Prepare selected product information for a shareable page and QR-linked destination.' },
  { title: 'Workspace foundation', detail: 'A shared place for teams to organise and review product information.' }
];

const help = [
  ['Collect', 'Request structured information from suppliers and organise the responses for review.'],
  ['Structure', 'Maintain product, material, component and supplier records in a consistent context.'],
  ['Evidence', 'Associate certificates, declarations and supporting files with the records they describe.'],
  ['Connect', 'Relate the known stages and suppliers without implying visibility where source data is missing.'],
  ['Respond', 'Prepare relevant information for buyer, customer and compliance-related requests.'],
  ['Share', 'Provide selected product information to authorised stakeholders.'],
];

export function IndustryLandingPage({ industry }: { industry: IndustryProfile }) {
  return (
    <main className="m-main">
      <Hero crumb={industry.name} title={industry.title} lead={industry.description} image={industry.image.replace('w=1500', 'w=2000')} alt={industry.imageAlt}
        primary={{ label: 'Book a demo', href: `/contact?industry=${encodeURIComponent(industry.name)}` }} secondary={{ label: 'Explore platform', href: '/platform' }} />

      <Section>
        <Head title="Where information gets difficult to connect" copy={<p>Common discovery themes, not assumptions about every business.</p>} />
        <Columns items={industry.challenges.map((c, i) => ({ number: `0${i + 1}`, title: c.title, text: c.detail }))} />
      </Section>

      <Section tone="paper">
        <Head title="One connected foundation for the information behind your products" />
        <Columns cols={3} items={help.map(([title, text]) => ({ title, text }))} />
      </Section>

      <Section tone="dark">
        <Head title="Follow the records through your value chain" copy={<p>An example sequence. Actual tiers and data availability vary by product and business.</p>} />
        <Columns items={industry.workflow.map(step => ({ number: step.stage, title: step.title, text: step.detail }))} />
        <p className="m-note" style={{ marginTop: 40 }}>FibraTrace organises information supplied by participating businesses. It does not independently verify supplier claims.</p>
      </Section>

      <Section>
        <Head title="What is available, and what is planned" copy={<p>Availability for a specific workflow is confirmed during scoping.</p>} />
        <div className="m-grid" style={{ '--cols': 3 } as React.CSSProperties}>
          <article className="m-panel">
            <h3 className="m-h3">Product foundations in the current build</h3>
            <Checks items={productFoundation.map(item => item.title)} />
          </article>
          <article className="m-panel">
            <h3 className="m-h3">Implementation services</h3>
            <Checks items={['Supplier follow-up and coordination', 'Product and material data structuring', 'Document collection and organisation', 'Review of supplied information and gaps', 'Mapping known supplier and production stages']} />
          </article>
          <article className="m-panel m-paper">
            <h3 className="m-h3">Planned capabilities</h3>
            <p className="m-note" style={{ marginTop: 8 }}>Not represented as live functionality.</p>
            <Checks items={['Industry-specific data models and validation rules', 'Automated ERP and external system integrations', 'Background synchronisation and lifecycle data exchange', 'Automated regulatory interpretation or verification']} />
          </article>
        </div>
        <p className="m-note" style={{ marginTop: 28 }}><b>Digital Product Passport is one output, not the whole platform.</b> Where a passport is relevant, its quality depends on the source information and agreed review process.</p>
      </Section>

      <Section tone="tint">
        <Split even title="Make product information easier to work with" copy={<p>Value comes from clearer ownership, better organised records and less friction between supply-chain partners.</p>} checks={industry.outcomes}
          media={<div className="m-panel"><h3 className="m-h3">Start here</h3><p className="m-copy" style={{ marginTop: 10 }}>{industry.ctaCopy}</p></div>} />
        <p className="m-note" style={{ marginTop: 32 }}>Photo: <a href={industry.imageCreditUrl} target="_blank" rel="noreferrer">{industry.imageCredit}</a></p>
      </Section>

      <Cta title={industry.ctaTitle} copy={industry.ctaCopy} />
    </main>
  );
}
