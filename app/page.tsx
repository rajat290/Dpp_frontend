import type { Metadata } from 'next';
import { ClipboardCheck, FileCheck2, Network, QrCode } from '@/components/ui/icons';
import { Actions, Cards, Columns, Cta, Faq, Head, Hero, More, Screen, Section, Split, unsplash } from '@/components/marketing/ui';
import { Tabs } from '@/components/marketing/Tabs';
import { ChainVisual, PassportVisual, RequestsVisual } from '@/components/marketing/Visuals';
import { industries } from '@/lib/industries';
import { articles } from '@/lib/articles';
import { testimonials } from '@/lib/testimonials';
import { photoCredit, photos } from '@/lib/photos';

export const metadata: Metadata = {
  title: 'Supply Chain Data Infrastructure & Traceability for Manufacturers',
  description: 'Connect product, material, supplier and evidence information across manufacturing supply chains. Organise traceability, product identity and data exchange workflows across industries.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/' } : undefined,
  openGraph: {
    images: ['/opengraph-image'],
    title: 'Supply-chain data infrastructure for manufacturers and exporters',
    description: 'Connect product records, material details, supplier contributions and supporting evidence across manufacturing supply chains.',
  },
};

const faqs = [
  ['Is a Digital Product Passport just a QR code?', 'No. A QR code is an access point. A useful passport depends on structured product information, relevant supplier contributions, supporting evidence and a process for keeping information current.'],
  ['Do we need to digitise our entire supply chain first?', 'No. A practical first step focuses on one product group, selected suppliers and the information you already have. The scope can grow as the process matures.'],
  ['Does FibraTrace certify products or guarantee compliance?', 'No. FibraTrace organises product data and supports DPP readiness. Collecting or reviewing a document does not by itself prove a claim, certify a product or establish legal compliance.'],
  ['Can we start with a small pilot?', 'Yes. A scoped pilot shows the data, supplier coordination and effort involved before you expand to more products or suppliers.'],
];

const roles = [
  { id: 'manufacturers', tab: 'Manufacturers & exporters', title: 'Prepare information once and reuse it', copy: 'Keep specifications, composition and supporting files with each product, so the next buyer request starts from a record instead of an inbox.', checks: ['Product and material records in one place', 'Documents linked to the item they support', 'A visible list of what is still missing'], href: '/solutions/manufacturers', photo: '1764114903065-4cc137dd303b' },
  { id: 'brands', tab: 'Brands & sourcing teams', title: 'See what is behind each product', copy: 'Coordinate supplier requests, review what comes back and connect materials to the products in your range.', checks: ['Supplier requests with owners and deadlines', 'A review history for each response', 'Known links and gaps in one view'], href: '/solutions/brands', photo: '1753162657263-cc50d923409e' },
  { id: 'suppliers', tab: 'Suppliers', title: 'Answer a clear request, once', copy: 'When a customer invites you, you see exactly what is needed and can send details and files together.', checks: ['One list of open items', 'Access limited to your own relationships', 'Submissions recorded with a date'], href: '/solutions/suppliers', photo: '1779031242515-205111711b23' },
];

export default function Home() {
  return (
    <main className="m-main">
      <Hero large image={photos.review.src} alt={photos.review.alt}
        title="Supply chain data you can put in front of a buyer"
        lead="FibraTrace brings product, material, supplier and evidence information together, and turns it into Digital Product Passports. Built for textile and apparel first."
        primary={{ label: 'Book a demo', href: '/contact' }} secondary={{ label: 'View live demo', href: '/customer-demo' }} />

      <section className="m-strip" aria-label="Rules your buyers may ask about">
        <div className="m-wrap">
          <p>Product data for the questions behind</p>
          <ul><li>EU Digital Product Passport</li><li>ESPR</li><li>CSRD</li><li>CSDDD</li><li>EU Forced Labour Regulation</li><li>German Supply Chain Act</li></ul>
        </div>
      </section>

      <Section tone="dark">
        <Split title="Stop chasing the same answers"
          copy={<p>Every new buyer request restarts the hunt through inboxes, shared drives and spreadsheets. One connected record shows what you have, who supplied it and what is missing.</p>}
          link={{ label: 'View live demo', href: '/customer-demo' }} media={<Screen name="overview" />} />
      </Section>

      <Section tone="paper">
        <Head center title="Built for everyone in the chain" copy={<p>Each team sees the same record, from its own side.</p>} />
        <Tabs label="Who it is for" items={roles.map(role => ({
          id: role.id, tab: role.tab,
          panel: <Split title={role.title} copy={<p>{role.copy}</p>} checks={role.checks} link={{ label: 'Learn more', href: role.href }} media={<img className="m-photo" src={unsplash(role.photo, 1000)} alt="" loading="lazy" />} />,
        }))} />
      </Section>

      <Section>
        <Split label="Collect" title="Ask suppliers clearly, and track every reply"
          copy={<p>Send a request for the information you need, with an owner and a due date. See what has arrived, what needs clarification and what is overdue.</p>}
          checks={['Invitations that show suppliers only their own requests', 'Status from requested to accepted']}
          link={{ label: 'How it works', href: '/how-it-works' }} media={<RequestsVisual />} />
        <Split flip label="Connect" title="Trace a finished product back to its fibre"
          copy={<p>Relate garment, fabric, yarn and fibre records, with the supplier and the evidence at each stage. Gaps stay visible instead of being guessed.</p>}
          checks={['Supplier-reported information stays labelled', 'Missing documents flagged at the stage concerned']}
          link={{ label: 'Explore the platform', href: '/platform' }} media={<ChainVisual />} />
        <Split label="Publish" title="Share a passport, not your whole database"
          copy={<p>Choose the information that appears on a product page, manage versions and link it with a QR code.</p>}
          checks={['You decide what is shared', 'Internal records stay internal']}
          link={{ label: 'Digital Product Passport', href: '/dpp' }} media={<PassportVisual />} />
      </Section>

      <Section tone="tint">
        <Head title="One platform, four outcomes" copy={<p>Start with the one you need now. The record underneath is shared.</p>} />
        <Columns items={[
          { icon: <Network size={32} />, title: 'Traceability', text: 'See which suppliers and materials sit behind each product, and where the chain is unknown.', link: { label: 'Learn more', href: '/platform' } },
          { icon: <ClipboardCheck size={32} />, title: 'Supplier collaboration', text: 'Run information requests with clear owners, deadlines and review history.', link: { label: 'Learn more', href: '/solutions/brands' } },
          { icon: <FileCheck2 size={32} />, title: 'Evidence management', text: 'Keep declarations and certificates attached to the records they support.', link: { label: 'Learn more', href: '/services' } },
          { icon: <QrCode size={32} />, title: 'Product passports', text: 'Publish selected product information to a QR-linked page.', link: { label: 'Learn more', href: '/dpp' } },
        ]} />
      </Section>

      <Section tone="deep">
        <Head title="A first pilot you can check" copy={<p>Deliverables, data sources and responsibilities are agreed before work begins. You know who submitted what, who reviewed it and what is shared.</p>} />
        <Columns items={[
          { number: '01', title: 'Product and supplier map', text: 'The product group, suppliers and information owners in scope.' },
          { number: '02', title: 'Information request matrix', text: 'Required fields, what you have, what is missing and who to follow up.' },
          { number: '03', title: 'Evidence register', text: 'Selected documents linked to the records they support.' },
          { number: '04', title: 'Passport preview', text: 'A product-facing example of how selected information is shown.' },
        ]} />
        <div className="m-actions" style={{ gap: 32 }}><More href="/trust" label="Visit the Trust Center" /><More href="/regulatory-timeline" label="Textile DPP timeline" /></div>
      </Section>

      {testimonials.length > 0 && (
        <Section tone="paper">
          <Head center title="What our customers say" />
          <div className="m-grid" style={{ '--cols': 3 } as React.CSSProperties}>
            {testimonials.map(item => (
              <figure key={item.name} className="m-panel" style={{ margin: 0 }}>
                <img className="m-photo" src={item.photo} alt={item.name} loading="lazy" />
                <blockquote style={{ margin: '20px 0 12px' }}>“{item.quote}”</blockquote>
                <figcaption className="m-note">{item.name} · {item.role}, {item.company}</figcaption>
              </figure>
            ))}
          </div>
        </Section>
      )}

      <Section>
        <Head title="Industries we work with" copy={<p>Textiles and apparel are our first focus. The same record structure adapts to other manufactured products.</p>} />
        <Cards small cols={5} items={industries.map(industry => ({ image: industry.image.replace('w=1500', 'w=600'), alt: industry.imageAlt, title: industry.name, href: `/industries/${industry.slug}` }))} />
      </Section>

      <Section tone="paper">
        <Head title="Guides and resources" copy={<p>Practical reading on passports, supplier data and traceability.</p>} />
        <Cards items={articles.slice(0, 3).map((article, i) => ({ image: unsplash([`1761069183521-fc1a0d8be3dd`, `1753162657263-cc50d923409e`, `1681726267019-ce6433fd7b49`][i], 800), alt: '', title: article.title, text: article.description, href: `/resources/${article.slug}`, cta: 'Read guide' }))} />
        <Actions primary={{ label: 'All resources', href: '/resources' }} secondary={{ label: 'DPP readiness checklist', href: '/dpp-readiness-checklist' }} />
      </Section>

      <Section>
        <Head center title="Frequently asked questions" />
        <Faq items={faqs} />
        <p className="m-note m-center" style={{ marginTop: 32 }}>{photoCredit}</p>
      </Section>

      <Cta />
    </main>
  );
}
