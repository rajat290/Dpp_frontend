import type { Metadata } from 'next';
import { Cards, Columns, Cta, Head, Hero, More, Section, unsplash } from '@/components/marketing/ui';
import { industries } from '@/lib/industries';

export const metadata: Metadata = {
  title: 'Industry Supply Chain Data Solutions',
  description: 'Explore how FibraTrace connects product, material, supplier and evidence information across textiles, electronics, batteries, automotive, construction, solar and other manufacturing industries.',
  alternates: process.env.NEXT_PUBLIC_SITE_URL ? { canonical: '/industries' } : undefined,
  openGraph: { images: ['/opengraph-image'], title: 'Supply-chain data solutions across industries | FibraTrace', description: 'One common product and supply-chain data platform, adapted to the workflows of multiple industries.' },
};

export default function IndustriesOverviewPage() {
  return (
    <main className="m-main">
      <Hero crumb="Industries" title="One connected data foundation for complex supply chains."
        lead="Every industry has its own materials, components and supplier tiers. FibraTrace brings those records into one platform and adapts the workflow to your products."
        image={unsplash('1773844389459-110d2b5e18e2', 2000)} primary={{ label: 'Book a demo', href: '/contact?intent=industry-demo' }} secondary={{ label: 'Explore the platform', href: '/platform' }} />
      <Section>
        <Head title="Ten industry applications. One shared platform." copy={<p>Each page covers the information flows that matter in that sector. Treat them as starting points that we scope with you.</p>} />
        <Cards cols={5} items={industries.map(industry => ({ image: industry.image.replace('w=1500', 'w=800'), alt: industry.imageAlt, title: industry.name, text: industry.cardValue, href: `/industries/${industry.slug}`, cta: 'Explore industry' }))} />
      </Section>
      <Section tone="dark">
        <Head title="Different operating realities. Reusable data infrastructure." copy={<p>The same foundations support different value chains. What changes is the product structure, terminology, evidence and workflow.</p>} />
        <Columns items={[
          { number: '01', title: 'Structure product data', text: 'Organise product, material, component and specification records.' },
          { number: '02', title: 'Coordinate suppliers', text: 'Collect and review information from the businesses involved in a product.' },
          { number: '03', title: 'Connect evidence', text: 'Relate certificates, declarations and documents to the records they support.' },
          { number: '04', title: 'Share with context', text: 'Prepare selected information for buyers, customers and product identity pages.' },
        ]} />
      </Section>
      <Section tone="paper" tight>
        <div className="m-center" style={{ maxWidth: 780 }}>
          <h2 className="m-h2">Textiles first. Built to carry further.</h2>
          <p className="m-copy" style={{ margin: '16px 0 24px' }}>Our deepest workflows are for textiles and apparel. We are also working with the needs of solar and renewable energy and of construction products, and we shape deeper sector workflows together with early customers.</p>
          <More href="/contact?intent=industry-discovery" label="Discuss your industry" />
        </div>
      </Section>
      <Cta title="Let’s map the information behind your supply chain." />
    </main>
  );
}
