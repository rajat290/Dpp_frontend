import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight, Check } from '@/components/ui/icons';

/* Shared building blocks for the public pages. Styles live in app/site.css. */

export const unsplash = (id: string, width = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=80`;

type Action = { label: string; href: string };
type Variant = 'solid' | 'outline' | 'light' | 'ghost';

export function Btn({ href, label, variant = 'solid' }: Action & { variant?: Variant }) {
  return <Link href={href} className={variant === 'solid' ? 'm-btn' : `m-btn m-btn-${variant}`}>{label}</Link>;
}

export function More({ href, label }: Action) {
  return <Link href={href} className="m-link">{label} <ArrowRight size={16} /></Link>;
}

export function Actions({ primary, secondary, onDark }: { primary: Action; secondary?: Action; onDark?: boolean }) {
  return (
    <div className="m-actions">
      <Btn {...primary} variant={onDark ? 'light' : 'solid'} />
      {secondary && <Btn {...secondary} variant={onDark ? 'ghost' : 'outline'} />}
    </div>
  );
}

export function Hero({ crumb, label, title, lead, primary, secondary, image, alt = '', visual, large, children }: {
  crumb?: string; label?: string; title: ReactNode; lead: string; primary?: Action; secondary?: Action;
  image?: string; alt?: string; visual?: ReactNode; large?: boolean; children?: ReactNode;
}) {
  return (
    <section className={`m-hero${large ? ' m-hero-lg' : ''}${visual ? ' m-hero-split' : ''}`}>
      {image && <><img src={image} alt={alt} fetchPriority="high" /><div className="m-scrim" /></>}
      <div className="m-wrap">
        <div className="m-hero-text">
          {crumb && <nav className="m-crumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span>/</span><span>{crumb}</span></nav>}
          {label && <span className="m-label" style={{ color: 'var(--c-200)' }}>{label}</span>}
          <h1 className="m-h1">{title}</h1>
          <p className="m-lead">{lead}</p>
          {primary && <Actions primary={primary} secondary={secondary} onDark />}
          {children}
        </div>
        {visual}
      </div>
    </section>
  );
}

export function Section({ tone, tight, id, children }: { tone?: 'paper' | 'tint' | 'dark' | 'deep'; tight?: boolean; id?: string; children: ReactNode }) {
  return <section id={id} className={['m-section', tight && 'm-tight', tone && `m-${tone}`].filter(Boolean).join(' ')}><div className="m-wrap">{children}</div></section>;
}

export function Head({ label, title, copy, center }: { label?: string; title: string; copy?: ReactNode; center?: boolean }) {
  return (
    <div className={center ? 'm-head m-center' : 'm-head'}>
      {label && <span className="m-label">{label}</span>}
      <h2 className="m-h2">{title}</h2>
      {copy && <div className="m-copy">{copy}</div>}
    </div>
  );
}

export function Checks({ items }: { items: readonly string[] }) {
  return <ul className="m-checks">{items.map(item => <li key={item}><Check size={18} />{item}</li>)}</ul>;
}

export function Split({ label, title, copy, checks, link, media, flip, even }: {
  label?: string; title: string; copy?: ReactNode; checks?: readonly string[]; link?: Action; media: ReactNode; flip?: boolean; even?: boolean;
}) {
  return (
    <div className={`m-split${flip ? ' m-flip' : ''}${even ? ' m-even' : ''}`}>
      <div>
        {label && <span className="m-label">{label}</span>}
        <h2 className="m-h2">{title}</h2>
        {copy && <div className="m-copy">{copy}</div>}
        {checks && <Checks items={checks} />}
        {link && <div style={{ marginTop: 28 }}><More {...link} /></div>}
      </div>
      {media}
    </div>
  );
}

const screens = {
  overview: 'Workspace overview with product readiness',
  suppliers: 'Supplier directory',
  requests: 'Supplier request register with deadlines and status',
  documents: 'Documents and evidence register',
  traceability: 'Traceability view from garment to fibre',
  passports: 'Digital product passport studio with public preview',
  products: 'Product register',
};
export type ScreenName = keyof typeof screens;

/** A real screen from the read-only demo workspace, in a laptop frame. */
export function Screen({ name, eager }: { name: ScreenName; eager?: boolean }) {
  return (
    <figure className="m-screen">
      <div><img src={`/product/${name}.jpg`} alt={`${screens[name]} in the FibraTrace demo workspace`} width={1920} height={1200} loading={eager ? 'eager' : 'lazy'} /></div>
      <span aria-hidden="true" />
      <figcaption>Product demo · fictional sample data</figcaption>
    </figure>
  );
}

export type Column = { icon?: ReactNode; number?: string; title: string; text: string; link?: Action };

export function Columns({ items, cols = 4 }: { items: readonly Column[]; cols?: number }) {
  return (
    <ul className="m-cols" style={{ '--cols': cols } as React.CSSProperties}>
      {items.map(item => (
        <li key={item.title}>
          {item.icon}
          {item.number && <span className="m-num">{item.number}</span>}
          <h3 className="m-h3">{item.title}</h3>
          <p>{item.text}</p>
          {item.link && <More {...item.link} />}
        </li>
      ))}
    </ul>
  );
}

export type Card = { image: string; alt: string; title: string; text?: string; href: string; cta?: string };

export function Cards({ items, cols = 3, small }: { items: readonly Card[]; cols?: number; small?: boolean }) {
  return (
    <ul className={small ? 'm-cards m-cards-sm' : 'm-cards'} style={{ '--cols': cols } as React.CSSProperties}>
      {items.map(item => (
        <li key={item.href}>
          <Link href={item.href} className="m-card">
            <span><img src={item.image} alt={item.alt} loading="lazy" /></span>
            <h3 className="m-h3">{item.title}</h3>
            {item.text && <p>{item.text}</p>}
            {item.cta && <span className="m-link">{item.cta} <ArrowRight size={16} /></span>}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function Rows({ items }: { items: readonly { title: string; text: string }[] }) {
  return (
    <ol className="m-rows">
      {items.map((item, i) => (
        <li key={item.title}><span className="m-num">{String(i + 1).padStart(2, '0')}</span><div><h3 className="m-h3">{item.title}</h3><p>{item.text}</p></div></li>
      ))}
    </ol>
  );
}

export function Faq({ items }: { items: readonly (readonly string[])[] }) {
  return <div className="m-faq">{items.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div>;
}

export function Cta({ title = 'Start with one product group.', copy = 'Tell us what you make, which suppliers are involved and what your buyers are asking for. We’ll help shape a realistic first scope.', label = 'Book a demo' }: { title?: string; copy?: string; label?: string }) {
  return (
    <section className="m-cta">
      <img src={unsplash('1753162661865-27093f29dacc')} alt="" loading="lazy" />
      <div className="m-wrap">
        <h2 className="m-h2">{title}</h2>
        <p>{copy}</p>
        <Actions primary={{ label, href: '/contact' }} secondary={{ label: 'View live demo', href: '/customer-demo' }} onDark />
      </div>
    </section>
  );
}
