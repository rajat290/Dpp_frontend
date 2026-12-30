import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { articles } from '@/lib/articles';
import { seoArticles } from '@/lib/seo';
import { Cta, Head, Hero, More, Section } from '@/components/marketing/ui';

export function generateStaticParams(){return articles.map(a=>({slug:a.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const{slug}=await params;const a=articles.find(x=>x.slug===slug);const seo=seoArticles[slug];const title=seo?.title??a?.title;const description=seo?.description??a?.description;return a?{title,description,alternates:process.env.NEXT_PUBLIC_SITE_URL?{canonical:`/resources/${a.slug}`}:undefined,authors:[{name:a.author}],openGraph:{images:['/opengraph-image'],type:'article',title,description,publishedTime:new Date(a.date).toISOString(),modifiedTime:new Date(a.updated).toISOString()},twitter:{card:'summary_large_image',title,description}}:{}}

const day = (value: string) => new Date(value + 'T00:00:00').toLocaleDateString('en-IN', { year: 'numeric', month: 'long', day: 'numeric' });

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find(x => x.slug === slug);
  if (!a) notFound();
  const related = articles.filter(x => x.slug !== slug).slice(0, 2);
  const schema = { '@context': 'https://schema.org', '@type': 'Article', headline: a.title, description: a.description, datePublished: a.date, dateModified: a.updated, author: { '@type': 'Organization', name: a.author }, publisher: { '@type': 'Organization', name: 'FibraTrace' } };
  return (
    <main className="m-main">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <Hero crumb={a.category} title={a.title} lead={a.description}>
        <p className="m-note" style={{ marginTop: 24, color: 'var(--c-200)' }}>By {a.author} · Published {day(a.date)} · Updated {day(a.updated)} · {a.read}</p>
      </Hero>
      <Section>
        <div className="m-article">
          <article>
            {a.content.map((s, i) => <section id={`part-${i}`} key={s.heading}><h2 className="m-h2" style={{ fontSize: 26 }}>{s.heading}</h2><p>{s.body}</p></section>)}
            {a.sources?.length ? <section><h2 className="m-h3">Official references</h2><ul>{a.sources.map(source => <li key={source.url}><a className="m-link" href={source.url} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul></section> : null}
            <p className="m-panel m-paper m-note" style={{ margin: '40px 0 24px' }}><b>Editorial scope.</b> General educational information, not legal advice, certification or a guarantee of regulatory compliance. Check official sources for current obligations.</p>
            <More href="/resources" label="Back to all resources" />
          </article>
          <aside>
            <b>IN THIS GUIDE</b>
            {a.content.map((s, i) => <a key={s.heading} href={`#part-${i}`}>{s.heading}</a>)}
            <Link className="m-btn" href="/contact">Discuss requirements</Link>
          </aside>
        </div>
      </Section>
      <Section tone="paper">
        <Head title="Related practical guides" />
        <div className="m-grid">{related.map(x => <Link className="m-panel" href={`/resources/${x.slug}`} key={x.slug}><span className="m-label">{x.category}</span><h3 className="m-h3">{x.title}</h3><p className="m-note" style={{ marginTop: 8 }}>{x.description}</p></Link>)}</div>
      </Section>
      <Cta />
    </main>
  );
}
