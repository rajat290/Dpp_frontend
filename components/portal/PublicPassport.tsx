'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUpRight, Check, ChevronDown, CircleHelp, Globe2, Leaf, MapPin, Recycle, Shirt, ShieldCheck, Sparkles } from '@/components/ui/icons';

type PublishedPassportData = {
  schemaVersion?: string;
  productId?: string;
  lastUpdated?: string;
  selectedFields?: string[];
  publicationNote?: string;
  data?: Record<string, unknown>;
};

const fieldLabels: Record<string, string> = {
  productName: 'Product name',
  productCode: 'Product code',
  category: 'Product category',
  description: 'Product description',
  specifications: 'Product specifications',
  manufacturingCompany: 'Manufacturing company',
  manufacturingLocation: 'Manufacturing location',
  materials: 'Materials & composition',
  fibreComposition: 'Fibre composition',
  fabricType: 'Fabric type',
  fabricWeight: 'Fabric weight',
  colour: 'Colour',
  sizeRange: 'Size range',
  manufacturingProcess: 'Manufacturing process',
  countryOfOrigin: 'Country of origin',
  careInformation: 'Care information',
  country: 'Country',
  countryCode: 'Country code',
  region: 'Region',
  city: 'City',
  componentName: 'Component',
  compositionPercent: 'Composition',
  quantity: 'Quantity',
  quantityUnit: 'Unit',
  recycledClassification: 'Recycled classification',
  informationStatus: 'Information status',
};

function labelFor(key: string) {
  return fieldLabels[key] ?? key.replace(/([A-Z])/g, ' $1').replace(/^./, value => value.toUpperCase());
}

function displayDate(value?: string) {
  if (!value) return 'Not specified';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : date.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' });
}

export function PublicPassport({ identifier, publishedPassport }: { identifier: string; publishedPassport?: Record<string, unknown> }) {
  if (publishedPassport) return <PublishedPassport identifier={identifier} snapshot={publishedPassport as PublishedPassportData} />;
  return <DemonstrationPassport identifier={identifier} />;
}

function DemonstrationPassport({ identifier }: { identifier: string }) {
  const [open, setOpen] = useState('materials');
  const [notice, setNotice] = useState('');
  const title = identifier.toLowerCase().includes('demo') || identifier.toLowerCase().includes('field') ? 'Field overshirt' : 'Everyday jersey tee';
  const code = title === 'Field overshirt' ? 'AT-2048' : 'AT-1102';

  async function sharePage() {
    try {
      if (navigator.share) await navigator.share({ title, url: window.location.href });
      else if (navigator.clipboard) {
        await navigator.clipboard.writeText(window.location.href);
        setNotice('Passport link copied.');
      } else setNotice('Use your browser share option to share this page.');
    } catch {
      setNotice('Sharing was cancelled or is unavailable in this browser.');
    }
  }

  return <main className="public-passport">
    <header className="passport-header">
      <Link href="/" className="passport-brand"><img className="portal-mark" src="/brand-mark.svg" alt="" width="31" height="31"/><span>FibraTrace<small>PRODUCT DATA &amp; TRACEABILITY</small></span></Link>
      <span className="passport-header-meta"><Globe2 size={14}/> English <ChevronDown size={13}/></span>
    </header>
    <div className="passport-demo-alert"><Sparkles size={14}/><span><b>Demonstration passport</b> · Fictional example data for product-page evaluation. This is not a published product record.</span></div>
    <div className="passport-container">
      <Link href="/customer-demo" className="passport-back"><ArrowLeft size={14}/> Back to customer demo</Link>
      <div className="passport-hero-grid">
        <section className="passport-product-art" aria-label="Illustrative apparel product visual">
          <div className="passport-art-label">AARAV TEXTILES <i/> PRODUCT DETAILS</div><div className="passport-shirt"/>
          <div className="passport-art-caption"><span>TEXTILE / APPAREL</span><b>{code}</b></div>
        </section>
        <section className="passport-title-panel">
          <div className="passport-brand-name">AARAV TEXTILES EXPORT <span className="passport-dot"/> INDIA</div>
          <span className="passport-category">APPAREL <i/> SHIRT</span>
          <h1>{title}</h1>
          <p className="passport-description">A versatile cotton overshirt designed for everyday wear. The product information below illustrates how a brand can present selected details to customers.</p>
          <div className="passport-id-row"><span><Shirt size={16}/></span><div><small>PRODUCT IDENTIFIER</small><b>{code}</b></div><button aria-label="Copy product identifier" onClick={() => { void navigator.clipboard?.writeText(code); setNotice('Product identifier copied.'); }}>Copy</button></div>
          <div className="passport-update"><span className="clock-mark">02</span> Example information date · 2 Dec 2026</div>
        </section>
      </div>

      <div className="passport-section-heading">
        <div><span className="passport-section-eyebrow">PRODUCT INFORMATION</span><h2>Made with materials that matter.</h2><p>Explore the selected product details and their stated information sources.</p></div>
        <button className="passport-share" onClick={() => void sharePage()}>Share <ArrowUpRight size={14}/></button>
      </div>
      <div className="passport-info-grid">
        <div className="passport-main-info">
          <PassportAccordion id="materials" title="Materials & composition" icon={<Leaf size={17}/>} open={open} setOpen={setOpen}>
            <p>This product is described with the following material components. Values are illustrative and supplied for this example record.</p>
            <div className="material-passport-row"><span className="material-swatch cotton"/><div><b>Organic cotton woven fabric</b><small>Body fabric · supplier-reported</small></div><span className="material-share">78%</span></div>
            <div className="material-passport-row"><span className="material-swatch recycled"/><div><b>Recycled cotton lining</b><small>Pocket lining · supplier-reported</small></div><span className="material-share">22%</span></div>
            <div className="material-source-note"><ShieldCheck size={14}/><span><b>Information source</b><small>Supplier-reported and reviewed for completeness in this example. No independent verification is implied.</small></span></div>
          </PassportAccordion>
          <PassportAccordion id="origin" title="Manufacturing information" icon={<MapPin size={17}/>} open={open} setOpen={setOpen}>
            <div className="passport-detail-grid"><div><small>Manufacturing country</small><b>India</b></div><div><small>Final assembly</small><b>Partner facility · Tamil Nadu</b></div></div>
            <div className="material-source-note"><ShieldCheck size={14}/><span><b>Information source</b><small>Customer-provided location information; facility detail is illustrative.</small></span></div>
          </PassportAccordion>
          <PassportAccordion id="care" title="Care & repair" icon={<Sparkles size={17}/>} open={open} setOpen={setOpen}>
            <p>Follow the care label supplied with the garment. For longer product life, wash at lower temperatures when suitable, air dry where possible, and repair small damage promptly.</p>
            <div className="care-tags"><span>Wash with similar colours</span><span>Do not bleach</span><span>Line dry where possible</span></div>
          </PassportAccordion>
          <PassportAccordion id="endoflife" title="End of life" icon={<Recycle size={17}/>} open={open} setOpen={setOpen}>
            <p>Where local textile collection is available, consider reuse or textile recycling. Fibre blends and local processing capabilities may affect recycling options.</p>
            <a className="passport-inline-link" href="#materials">Review material details <ArrowDown size={13}/></a>
          </PassportAccordion>
        </div>
        <aside className="passport-side-info">
          <section className="passport-side-card"><span className="side-icon"><ShieldCheck size={18}/></span><h3>About this information</h3><p>Details on this page are examples of fields a product owner may choose to share. A review status does not establish authenticity or certification.</p><button onClick={() => setOpen('materials')}>Explore material information <CircleHelp size={14}/></button></section>
          <section className="passport-side-card passport-brand-card"><span className="passport-brand-logo">AT</span><h3>About the brand</h3><p>Aarav Textiles Export is a fictional example organisation used to demonstrate a product information page.</p></section>
          <div className="passport-identifier-card"><div className="mini-public-qr"><span/></div><div><small>PRODUCT ID</small><b>{code}</b><span>Illustrative identifier</span></div></div>
        </aside>
      </div>
      <section className="passport-footnote"><span><CircleHelp size={16}/></span><p><b>Demonstration only</b><br/>This illustrative page does not establish regulatory compliance, authenticate certificates, or independently verify environmental or product claims.</p><Link href="/contact" className="passport-footnote-link">Discuss a pilot <ArrowUpRight size={13}/></Link></section>
    </div>
    <footer className="passport-footer"><span>Powered by <b>FibraTrace</b></span><span>Product information page · Example content <i/> <Link href="/privacy">Privacy</Link></span></footer>
    {notice ? <div className="passport-notice" role="status">{notice}<button onClick={() => setNotice('')} aria-label="Dismiss notification">×</button></div> : null}
  </main>;
}

function PublishedPassport({ identifier, snapshot }: { identifier: string; snapshot: PublishedPassportData }) {
  const data = snapshot.data ?? {};
  const name = typeof data.productName === 'string' ? data.productName : typeof data.productCode === 'string' ? data.productCode : 'Product passport';
  const code = typeof data.productCode === 'string' ? data.productCode : identifier.slice(0, 12) + '…';
  const company = typeof data.manufacturingCompany === 'string' ? data.manufacturingCompany : '';
  const category = typeof data.category === 'string' ? data.category : '';
  const fields = Object.entries(data).filter(([, value]) => value !== null && value !== undefined && value !== '');
  return <main className="public-passport published-passport">
    <header className="passport-header"><Link href="/" className="passport-brand"><img className="portal-mark" src="/brand-mark.svg" alt="" width="31" height="31"/><span>FibraTrace<small>PRODUCT DATA &amp; TRACEABILITY</small></span></Link><span className="passport-header-meta"><Globe2 size={14}/> Public product information</span></header>
    <div className="passport-demo-alert published-alert"><ShieldCheck size={14}/><span><b>Published product information</b> · Selected fields shared by the product owner. This page does not independently verify claims.</span></div>
    <div className="passport-container">
      <Link href="/" className="passport-back"><ArrowLeft size={14}/> FibraTrace home</Link>
      <section className="published-passport-hero">
        <div className="published-passport-kicker">DIGITAL PRODUCT PASSPORT <span/> {snapshot.schemaVersion ?? 'PRODUCT INFORMATION'}</div>
        <h1>{name}</h1>
        {typeof data.description === 'string' ? <p className="published-passport-description">{data.description}</p> : <p className="published-passport-description">Selected product information provided by the product owner.</p>}
        <div className="published-passport-meta">
          {category ? <span>{category}</span> : null}
          {company ? <span>{company}</span> : null}
          <span>Updated {displayDate(snapshot.lastUpdated)}</span>
        </div>
        <div className="passport-id-row"><span><Shirt size={16}/></span><div><small>PRODUCT IDENTIFIER</small><b>{code}</b></div></div>
      </section>
      <div className="passport-section-heading"><div><span className="passport-section-eyebrow">SHARED PRODUCT DATA</span><h2>Information selected for this passport</h2><p>Only fields included in the published snapshot are presented below.</p></div></div>
      {fields.length ? <div className="published-data-grid">{fields.map(([key, value]) => <PassportDataSection key={key} fieldKey={key} value={value}/>)}</div> : <div className="passport-empty-state"><ShieldCheck size={22}/><h2>No product fields are available</h2><p>The product owner has not included any displayable fields in this published snapshot.</p></div>}
      <section className="passport-footnote"><span><CircleHelp size={16}/></span><p><b>About this information</b><br/>{snapshot.publicationNote || 'This page presents fields selected for publication by the product owner. Information may be supplier-reported or customer-reviewed; independent verification and regulatory compliance are not implied.'}</p></section>
    </div>
    <footer className="passport-footer"><span>Powered by <b>FibraTrace</b></span><span>Version · {snapshot.schemaVersion ?? 'Product profile'} <i/> <Link href="/privacy">Privacy</Link></span></footer>
  </main>;
}

function PassportDataSection({ fieldKey, value }: { fieldKey: string; value: unknown }) {
  return <section className="published-data-card"><div className="published-data-heading"><span className="published-data-icon"><Check size={14}/></span><h2>{labelFor(fieldKey)}</h2></div><div className="published-data-content">{fieldKey === 'materials' && Array.isArray(value) ? <div className="published-materials">{value.map((item, index) => {
    const material: Record<string, unknown> = item && typeof item === 'object' ? item as Record<string, unknown> : { name: item };
    return <div className="published-material-row" key={index}><div><b>{String(material.name ?? 'Material')}</b>{material.componentName ? <small>{String(material.componentName)}</small> : null}{material.informationStatus ? <small>Information status · {String(material.informationStatus)}</small> : null}</div><strong>{material.compositionPercent === null || material.compositionPercent === undefined ? '' : String(material.compositionPercent) + '%'}</strong></div>;
  })}</div> : <PassportValue value={value}/>}</div></section>;
}

function PassportValue({ value }: { value: unknown }): ReactNode {
  if (value === null || value === undefined || value === '') return null;
  if (Array.isArray(value)) {
    if (!value.length) return <p className="passport-value-muted">No information provided.</p>;
    return <ul className="passport-value-list">{value.map((item, index) => <li key={index}><PassportValue value={item}/></li>)}</ul>;
  }
  if (typeof value === 'object') {
    const entries = Object.entries(value as Record<string, unknown>).filter(([, item]) => item !== null && item !== undefined && item !== '');
    if (!entries.length) return <p className="passport-value-muted">No information provided.</p>;
    return <dl className="passport-value-grid">{entries.map(([key, item]) => <div key={key}><dt>{labelFor(key)}</dt><dd><PassportValue value={item}/></dd></div>)}</dl>;
  }
  return <p className="passport-value-text">{String(value)}</p>;
}

function ClockMark() { return <span className="clock-mark">02</span>; }
function PassportAccordion({ id, title, icon, open, setOpen, children }: { id: string; title: string; icon: ReactNode; open: string; setOpen: (id: string) => void; children: ReactNode }) {
  const expanded = open === id;
  return <section className={'passport-accordion ' + (expanded ? 'expanded' : '')}>
    <button className="passport-accordion-head" aria-expanded={expanded} onClick={() => setOpen(expanded ? '' : id)}>
      <span className="passport-accordion-icon">{icon}</span><b>{title}</b><span className="passport-accordion-status"><Check size={12}/> Example information</span><ChevronDown size={17}/>
    </button>
    {expanded ? <div className="passport-accordion-content">{children}</div> : null}
  </section>;
}
