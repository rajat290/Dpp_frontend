import { Cta, Columns, Faq, Head, Hero, More, Rows, Screen, Section, Split } from '@/components/marketing/ui';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Digital Product Passport for Textiles & Apparel | FibraTrace',
  description: 'Prepare textile and apparel product data for Digital Product Passport experiences. Connect product records, material details, supplier contributions and supporting evidence.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/dpp' } : undefined,
  openGraph: {
    title: 'Digital Product Passport for textiles and apparel | FibraTrace',
    description: 'A practical starting point for connected product data, supplier information and product-facing passport experiences.',
  },
};

const foundations = [
  { title: 'Product & style records', copy: 'Define the product, style, SKU, components and attributes that belong in the product record.' },
  { title: 'Material composition', copy: 'Connect fibres, yarns, fabrics, trims and components to the products in which they are used.' },
  { title: 'Supplier contributions', copy: 'Identify who provides each piece of information and coordinate requests and responses.' },
  { title: 'Supporting evidence', copy: 'Associate specifications, declarations and other supporting files with the records they describe.' },
  { title: 'Review & data ownership', copy: 'Make information sources, review responsibility, gaps and update expectations clear.' },
  { title: 'Product-facing identity', copy: 'Prepare selected information for a shareable product page and a QR-linked destination.' },
];

const steps = [
  ['01', 'Choose a focused product scope', 'Select a product group, styles or SKUs and agree the intended audience and use case.'],
  ['02', 'Map available information', 'Review product attributes, material details, supplier records and existing documents.'],
  ['03', 'Coordinate supplier input', 'Identify information owners, send structured requests and track submitted responses.'],
  ['04', 'Connect and review records', 'Relate products, materials, suppliers and evidence, then identify missing or unclear information.'],
  ['05', 'Prepare the passport experience', 'Agree which information is suitable to share and prepare a product-facing page with a QR destination.'],
];

const faqs = [
  ['Is a Digital Product Passport just a QR code?', 'No. A QR code can provide access to a digital destination. The passport experience depends on the structured product information, relevant supplier contributions, supporting evidence and processes behind it.'],
  ['Do textile manufacturers need every supplier connected before starting?', 'Not necessarily. A first engagement can focus on selected products, relevant suppliers and the information available today. The scope can expand as data ownership and collection processes mature.'],
  ['Does FibraTrace certify products or guarantee regulatory compliance?', 'No. FibraTrace supports product-data organisation and DPP-readiness workflows. A record or document collected in a workflow does not by itself authenticate a claim, establish certification or guarantee legal compliance.'],
  ['Can we use existing spreadsheets and documents?', 'Yes. Existing product sheets, material specifications and supplier documents can be reviewed as starting inputs. The first step is to understand their coverage, quality, ownership and update needs.'],
  ['What does a first pilot deliver?', 'A pilot may produce an agreed product scope, an information map, structured sample records, a view of supplier and evidence gaps, and an illustrative product-facing passport experience. Final deliverables are agreed before work begins.'],
];

export default function DppPage() {
  return (
    <main className="m-main">
      <Hero crumb="Digital Product Passport" title="Build the product information behind a better passport."
        lead="Connect specifications, material composition, supplier contributions and supporting evidence, then publish selected information to a QR-linked product page."
        primary={{ label: 'Discuss a DPP pilot', href: '/contact' }} secondary={{ label: 'View live demo', href: '/customer-demo' }} visual={<Screen name="passports" eager />} />

      <Section tone="paper" tight>
        <div className="m-center" style={{ maxWidth: 820 }}>
          <h2 className="m-h2">A passport is only as useful as the information connected to it</h2>
          <p className="m-copy" style={{ marginTop: 16 }}>A QR code is an access point, not the passport itself. The work is organising product and material data, knowing who can provide it, connecting evidence and deciding how it is maintained and shared.</p>
        </div>
      </Section>

      <Section>
        <Head title="Six connected parts of a practical DPP workflow" copy={<p>Build a usable foundation from the information your business and suppliers already maintain.</p>} />
        <Columns cols={3} items={foundations.map((item, i) => ({ number: `0${i + 1}`, title: item.title, text: item.copy }))} />
      </Section>

      <Section tone="tint">
        <div className="m-split m-even" style={{ alignItems: 'start' }}>
          <div>
            <h2 className="m-h2">Start with a product group. Build from what exists.</h2>
            <p className="m-copy">Agree an achievable first scope without assuming every supplier or data source is ready on day one.</p>
            <div style={{ marginTop: 28 }}><More href="/how-it-works" label="Implementation process" /></div>
          </div>
          <Rows items={steps.map(([, title, text]) => ({ title, text }))} />
        </div>
      </Section>

      <Section>
        <Split flip title="Make selected product information easier to access"
          copy={<p>Once the scope and review responsibilities are agreed, a product page presents selected details to its audience, and a QR code points to it.</p>}
          checks={['Choose what is shared', 'Keep internal records separate', 'Plan how information is updated']}
          link={{ label: 'View an illustrative passport', href: '/passport-demo' }} media={<Screen name="documents" />} />
      </Section>

      <Section tone="paper"><Head center title="Common questions" /><Faq items={faqs} /></Section>
      <Cta title="Bring your product information into focus." label="Book a consultation" />
    </main>
  );
}
