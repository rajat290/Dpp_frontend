'use client';

import { FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  ArrowDown, ArrowRight, ArrowUp, Boxes, Building2, CheckCircle2, ChevronDown,
  CircleAlert, ClipboardList, Factory, Filter, Layers3, MailPlus, Package,
  Plus, Search, ShieldCheck, Users, X,
} from '@/components/ui/icons';
import { SupplierInvitationControl } from './SupplierInvitationControl';

type Row = Record<string, unknown>;
type Props = {
  section: 'products' | 'suppliers';
  workspaceId: string;
  items: Row[];
  materials?: Row[];
  suppliers?: Row[];
  search: string;
  offset: number;
  nextCursor: string;
};

const supplierStatuses = [
  ['not_started', 'Not started'],
  ['invited', 'Invited'],
  ['in_progress', 'In progress'],
  ['submitted', 'Submitted'],
  ['under_review', 'Under review'],
  ['needs_clarification', 'Needs clarification'],
  ['approved', 'Approved'],
  ['inactive', 'Inactive'],
] as const;

function field(row: Row, key: string): string {
  const value = row[key];
  return value === null || value === undefined ? '' : String(value);
}
function titleCase(value: string) {
  return value.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
}
function statusTone(status: string) {
  if (['approved', 'active', 'published'].includes(status)) return 'success';
  if (['under_review', 'submitted', 'in_progress', 'invited'].includes(status)) return 'info';
  if (['needs_clarification', 'rejected'].includes(status)) return 'warning';
  if (['inactive', 'archived'].includes(status)) return 'muted';
  return 'neutral';
}

export function CoreRecordsWorkspace({ section, workspaceId, items, materials = [], suppliers = [], search, offset, nextCursor }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const isProducts = section === 'products';
  const api = '/api/workspaces/' + workspaceId;
  const filteredItems = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) => {
      const keys = isProducts
        ? ['name', 'productCode', 'styleNumber', 'sku', 'category', 'manufacturingCompany', 'status']
        : ['displayName', 'legalName', 'supplierType', 'category', 'businessEmail', 'countryCode', 'status'];
      return keys.some((key) => field(item, key).toLowerCase().includes(needle));
    });
  }, [items, isProducts, search]);

  async function send(path: string, method: 'POST' | 'PATCH', payload: Row) {
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(path, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The request could not be completed.');
      setNotice('Changes saved successfully.');
      router.refresh();
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong.');
      return false;
    } finally {
      setBusy(false);
    }
  }

  async function submit(event: FormEvent<HTMLFormElement>, path: string, method: 'POST' | 'PATCH', keys: string[]) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload: Row = {};
    keys.forEach((key) => {
      const raw = String(form.get(key) ?? '').trim();
      if (raw) payload[key] = key === 'compositionPercent' ? Number(raw) : raw;
    });
    const saved = await send(path, method, payload);
    if (saved && method === 'POST') {
      formElement.reset();
      setCreateOpen(false);
    }
  }

  const activeCount = items.filter((item) => {
    const status = field(item, 'status');
    return isProducts ? status !== 'archived' : !['inactive', 'needs_clarification'].includes(status);
  }).length;
  const secondaryCount = isProducts
    ? items.reduce((sum, item) => sum + (Array.isArray(item.components) ? item.components.length : 0), 0)
    : items.filter((item) => ['submitted', 'under_review', 'approved'].includes(field(item, 'status'))).length;
  const attentionCount = items.filter((item) => ['needs_clarification', 'rejected'].includes(field(item, 'status'))).length;

  return (
    <div className="ft-core-records">
      <header className="ft-core-heading">
        <div>
          <div className="ft-core-eyebrow"><span>WORKSPACE DATA</span><i />{isProducts ? 'PRODUCT MASTER' : 'SUPPLIER NETWORK'}</div>
          <h1>{isProducts ? 'Product portfolio' : 'Supplier directory'}</h1>
          <p>{isProducts
            ? 'Manage product identity and connect each product to its materials, suppliers and supporting evidence.'
            : 'Maintain supplier profiles, coordinate invitations and track each relationship through your data-collection workflow.'}</p>
        </div>
        <button className="ft-core-primary" type="button" onClick={() => { setCreateOpen((open) => !open); setError(''); }}>
          {createOpen ? <X size={16} /> : <Plus size={16} />}
          {createOpen ? 'Close form' : isProducts ? 'Add product' : 'Add supplier'}
        </button>
      </header>

      <section className="ft-core-summary" aria-label={isProducts ? 'Product portfolio summary' : 'Supplier network summary'}>
        <article><span className="ft-core-summary-icon"><Package size={17} /></span><div><small>Total {isProducts ? 'products' : 'suppliers'}</small><strong>{items.length.toLocaleString()}</strong><span>Records in this page</span></div></article>
        <article><span className="ft-core-summary-icon"><CheckCircle2 size={17} /></span><div><small>{isProducts ? 'Active records' : 'Active relationships'}</small><strong>{activeCount.toLocaleString()}</strong><span>{isProducts ? 'Not archived' : 'Current supplier status'}</span></div></article>
        <article><span className="ft-core-summary-icon"><Layers3 size={17} /></span><div><small>{isProducts ? 'Material links' : 'In review or submitted'}</small><strong>{secondaryCount.toLocaleString()}</strong><span>{isProducts ? 'Components across listed products' : 'Supplier workflow progress'}</span></div></article>
        <article className={attentionCount ? 'is-attention' : ''}><span className="ft-core-summary-icon"><CircleAlert size={17} /></span><div><small>Needs attention</small><strong>{attentionCount.toLocaleString()}</strong><span>{isProducts ? 'Archived or flagged records excluded' : 'Clarification or rejection status'}</span></div></article>
      </section>

      {createOpen && (
        <section className="ft-core-create" aria-labelledby="ft-core-create-title">
          <div className="ft-core-create-heading">
            <div><span>NEW RECORD</span><h2 id="ft-core-create-title">{isProducts ? 'Create a product record' : 'Register a supplier'}</h2><p>Enter the known information now. You can complete the record and link supporting data later.</p></div>
            <button type="button" className="ft-core-close" onClick={() => setCreateOpen(false)} aria-label="Close create form"><X size={18} /></button>
          </div>
          {isProducts ? (
            <form className="ft-core-form" onSubmit={(event) => submit(event, api + '/products', 'POST', ['name', 'productCode', 'styleNumber', 'sku', 'category', 'description', 'manufacturingCompany'])}>
              <label className="is-required">Product name *<input name="name" required minLength={2} maxLength={240} placeholder="e.g. Organic cotton crew-neck T-shirt" /></label>
              <label>Product code<input name="productCode" maxLength={100} placeholder="Internal product reference" /></label>
              <label>Style number<input name="styleNumber" maxLength={100} /></label>
              <label>SKU<input name="sku" maxLength={100} /></label>
              <label>Category<input name="category" maxLength={120} placeholder="e.g. Apparel / T-shirt" /></label>
              <label>Manufacturing company<input name="manufacturingCompany" maxLength={240} /></label>
              <label className="is-wide">Description<textarea name="description" maxLength={5000} rows={3} placeholder="Product description and intended use" /></label>
              <div className="ft-core-form-actions"><span>Required fields are marked with *</span><button type="submit" disabled={busy}>{busy ? 'Creating…' : 'Create product'}</button></div>
            </form>
          ) : (
            <form className="ft-core-form" onSubmit={(event) => submit(event, api + '/suppliers', 'POST', ['legalName', 'displayName', 'countryCode', 'supplierType', 'category', 'contactName', 'businessEmail', 'phone', 'manufacturingCapabilities'])}>
              <label className="is-required">Legal name *<input name="legalName" required minLength={2} maxLength={200} placeholder="Registered company name" /></label>
              <label className="is-required">Display name *<input name="displayName" required minLength={2} maxLength={200} placeholder="Name shown in your workspace" /></label>
              <label>Country code<input name="countryCode" maxLength={2} placeholder="IN" /></label>
              <label>Supplier type<input name="supplierType" maxLength={80} placeholder="Manufacturer, processor…" /></label>
              <label>Category<input name="category" maxLength={120} placeholder="Textile mill, dye house…" /></label>
              <label>Contact person<input name="contactName" maxLength={160} /></label>
              <label>Business email<input name="businessEmail" type="email" /></label>
              <label>Phone<input name="phone" maxLength={40} /></label>
              <label className="is-wide">Manufacturing capabilities<textarea name="manufacturingCapabilities" maxLength={2000} rows={3} placeholder="Processes, materials or services supplied" /></label>
              <div className="ft-core-form-actions"><span>Supplier information is private to this workspace.</span><button type="submit" disabled={busy}>{busy ? 'Creating…' : 'Register supplier'}</button></div>
            </form>
          )}
        </section>
      )}

      {error ? <p className="ft-core-feedback is-error" role="alert">{error}</p> : null}
      {notice ? <p className="ft-core-feedback is-success" role="status">{notice}</p> : null}

      <section className="ft-core-list-section">
        <div className="ft-core-list-heading">
          <div><span>{isProducts ? 'PRODUCT RECORDS' : 'REGISTERED ORGANISATIONS'}</span><h2>{isProducts ? 'All products' : 'All suppliers'} <small>{items.length}</small></h2></div>
          <form className="ft-core-search" method="GET" action={'/workspace/' + section}>
            <Search size={16} />
            <input name="search" defaultValue={search} placeholder={isProducts ? 'Search by name, SKU or code' : 'Search name, type or email'} aria-label={'Search ' + section} />
            <button type="submit">Search</button>
          </form>
        </div>
        {filteredItems.length ? (
          <div className="ft-core-table-wrap">
            <table className="ft-core-table">
              <thead><tr>{isProducts
                ? <><th>PRODUCT</th><th>IDENTIFIERS</th><th>MATERIALS</th><th>STATUS</th><th>LAST UPDATED</th><th><span className="ft-sr-only">Actions</span></th></>
                : <><th>SUPPLIER</th><th>TYPE / CATEGORY</th><th>CONTACT</th><th>COUNTRY</th><th>RELATIONSHIP</th><th><span className="ft-sr-only">Actions</span></th></>}</tr></thead>
              <tbody>
                {filteredItems.map((item) => isProducts ? (
                  <ProductRow key={field(item, 'id')} item={item} api={api} materials={materials} suppliers={suppliers} busy={busy} send={send} submit={submit} />
                ) : (
                  <SupplierRow key={field(item, 'id')} item={item} api={api} workspaceId={workspaceId} busy={busy} send={send} submit={submit} />
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="ft-core-empty">
            <span>{isProducts ? <Package size={23} /> : <Building2 size={23} />}</span>
            <h3>{search ? 'No matching records' : isProducts ? 'Your product portfolio starts here' : 'Your supplier network starts here'}</h3>
            <p>{search ? 'Try another name, identifier or category.' : isProducts ? 'Create your first product, then connect its materials and suppliers to build a traceable product record.' : 'Register a supplier to begin collecting source information and evidence across your supply chain.'}</p>
            {!search ? <button type="button" onClick={() => setCreateOpen(true)}><Plus size={15} /> {isProducts ? 'Add first product' : 'Register first supplier'}</button> : null}
          </div>
        )}
        <div className="ft-core-pagination">
          <span>Showing {filteredItems.length} of {items.length} records on this page</span>
          <div>
            {offset > 0 ? <Link href={'/workspace/' + section + '?' + new URLSearchParams({ search, offset: String(Math.max(0, offset - 50)) }).toString()}><ArrowUp size={14} /> Previous</Link> : null}
            {nextCursor ? <Link href={'/workspace/' + section + '?' + new URLSearchParams({ search, offset: nextCursor }).toString()}>Next page <ArrowDown size={14} /></Link> : null}
          </div>
        </div>
      </section>
    </div>
  );
}

function ProductRow({ item, api, materials, suppliers, busy, send, submit }: {
  item: Row; api: string; materials: Row[]; suppliers: Row[]; busy: boolean;
  send: (path: string, method: 'POST' | 'PATCH', payload: Row) => Promise<boolean>;
  submit: (event: FormEvent<HTMLFormElement>, path: string, method: 'POST' | 'PATCH', keys: string[]) => Promise<void>;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = field(item, 'id');
  const components = Array.isArray(item.components) ? item.components as Row[] : [];
  const status = field(item, 'status') || 'draft';
  return <>
    <tr className="ft-core-data-row">
      <td><div className="ft-core-primary-cell"><span className="ft-core-record-icon"><Package size={17} /></span><span><Link className="ft-core-product-link" href={'/workspace/products/' + field(item, 'id')}><strong>{field(item, 'name') || 'Untitled product'}</strong><small>{field(item, 'category') || 'Category not set'}</small></Link></span></div></td>
      <td><span className="ft-core-id">{field(item, 'productCode') || 'No product code'}</span><small className="ft-core-subline">{field(item, 'sku') ? 'SKU ' + field(item, 'sku') : field(item, 'styleNumber') || 'No SKU or style number'}</small></td>
      <td><strong className="ft-core-count">{components.length}</strong><small className="ft-core-subline">linked components</small></td>
      <td><span className={'ft-core-status tone-' + statusTone(status)}><i />{titleCase(status)}</span></td>
      <td><span className="ft-core-date">{field(item, 'updatedAt') ? new Date(field(item, 'updatedAt')).toLocaleDateString() : '—'}</span></td>
      <td><button type="button" className="ft-core-row-action" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>{expanded ? 'Close' : 'Manage'} <ChevronDown size={14} /></button></td>
    </tr>
    {expanded ? <tr className="ft-core-detail-row"><td colSpan={6}>
      <div className="ft-core-detail-grid">
        <section><div className="ft-core-detail-title"><div><span>PRODUCT PROFILE</span><h3>Edit product details</h3></div><span className="ft-core-detail-tag">{field(item, 'sku') || 'No SKU'}</span></div>
          <form className="ft-core-form ft-core-edit-form" onSubmit={(event) => submit(event, api + '/products/' + id, 'PATCH', ['name', 'productCode', 'styleNumber', 'sku', 'category', 'description', 'manufacturingCompany'])}>
            <label>Name<input name="name" defaultValue={field(item, 'name')} required minLength={2} /></label><label>Product code<input name="productCode" defaultValue={field(item, 'productCode')} /></label><label>Style number<input name="styleNumber" defaultValue={field(item, 'styleNumber')} /></label><label>SKU<input name="sku" defaultValue={field(item, 'sku')} /></label><label>Category<input name="category" defaultValue={field(item, 'category')} /></label><label>Manufacturing company<input name="manufacturingCompany" defaultValue={field(item, 'manufacturingCompany')} /></label><label className="is-wide">Description<textarea name="description" defaultValue={field(item, 'description')} rows={2} /></label><button type="submit" disabled={busy}>Save product details</button>
          </form>
          <button type="button" className="ft-core-text-action" disabled={busy || status === 'archived'} onClick={() => send(api + '/products/' + id, 'PATCH', { status: 'archived' })}>Archive this product</button>
        </section>
        <section><div className="ft-core-detail-title"><div><span>PRODUCT COMPOSITION</span><h3>Materials & suppliers</h3></div><span className="ft-core-detail-tag">{components.length} components</span></div>
          {components.length ? <div className="ft-core-component-list">{components.map((component) => <div className="ft-core-component" key={field(component, 'id')}><div><strong>{field(component, 'material_name') || field(component, 'component_name') || 'Component'}</strong><small>{field(component, 'composition_percent') ? field(component, 'composition_percent') + '%' : 'Composition not provided'}</small></div><form onSubmit={(event) => submit(event, api + '/products/' + id + '/components/' + field(component, 'id') + '/suppliers', 'POST', ['supplierRelationshipId', 'supplierRole'])}><select name="supplierRelationshipId" required defaultValue=""><option value="" disabled>Link supplier</option>{suppliers.map((supplier) => <option key={field(supplier, 'id')} value={field(supplier, 'id')}>{field(supplier, 'displayName')}</option>)}</select><input type="hidden" name="supplierRole" value="material_supplier" /><button type="submit" disabled={busy || !suppliers.length}>Link</button></form></div>)}</div> : <p className="ft-core-inline-empty">No materials linked yet. Add a material below to start the composition record.</p>}
          <form className="ft-core-add-component" onSubmit={(event) => submit(event, api + '/products/' + id + '/components', 'POST', ['materialId', 'componentName', 'compositionPercent'])}>
            <label>Material<select name="materialId" required defaultValue=""><option value="" disabled>Select a material</option>{materials.map((material) => <option key={field(material, 'id')} value={field(material, 'id')}>{field(material, 'name')}</option>)}</select></label>
            <label>Component label<input name="componentName" placeholder="Optional label" /></label>
            <label>Composition %<input name="compositionPercent" type="number" min="0" max="100" step="0.01" placeholder="0–100" /></label>
            <button type="submit" disabled={busy || !materials.length}>Add material</button>
          </form>
        </section>
      </div>
    </td></tr> : null}
  </>;
}

function SupplierRow({ item, api, workspaceId, busy, send, submit }: {
  item: Row; api: string; workspaceId: string; busy: boolean;
  send: (path: string, method: 'POST' | 'PATCH', payload: Row) => Promise<boolean>;
  submit: (event: FormEvent<HTMLFormElement>, path: string, method: 'POST' | 'PATCH', keys: string[]) => Promise<void>;
}) {
  const [expanded, setExpanded] = useState(false);
  const id = field(item, 'id');
  const status = field(item, 'status') || 'not_started';
  return <>
    <tr className="ft-core-data-row">
      <td><div className="ft-core-primary-cell"><span className="ft-core-record-icon"><Factory size={17} /></span><span><strong>{field(item, 'displayName') || 'Unnamed supplier'}</strong><small>{field(item, 'legalName') || 'Legal name not provided'}</small></span></div></td>
      <td><span>{field(item, 'supplierType') || 'Supplier'}</span><small className="ft-core-subline">{field(item, 'category') || 'Category not set'}</small></td>
      <td><span>{field(item, 'contactName') || 'Contact not set'}</span><small className="ft-core-subline">{field(item, 'businessEmail') || 'No business email'}</small></td>
      <td><span className="ft-core-country">{field(item, 'countryCode') || '—'}</span></td>
      <td><span className={'ft-core-status tone-' + statusTone(status)}><i />{titleCase(status)}</span></td>
      <td><button type="button" className="ft-core-row-action" aria-expanded={expanded} onClick={() => setExpanded((value) => !value)}>{expanded ? 'Close' : 'Manage'} <ChevronDown size={14} /></button></td>
    </tr>
    {expanded ? <tr className="ft-core-detail-row"><td colSpan={6}>
      <div className="ft-core-detail-grid">
        <section><div className="ft-core-detail-title"><div><span>SUPPLIER PROFILE</span><h3>Organisation details</h3></div><span className="ft-core-detail-tag">{field(item, 'countryCode') || 'Country not set'}</span></div>
          <form className="ft-core-form ft-core-edit-form" onSubmit={(event) => submit(event, api + '/suppliers/' + id, 'PATCH', ['displayName', 'supplierType', 'category', 'contactName', 'businessEmail', 'phone', 'manufacturingCapabilities'])}>
            <label>Display name<input name="displayName" defaultValue={field(item, 'displayName')} /></label><label>Supplier type<input name="supplierType" defaultValue={field(item, 'supplierType')} /></label><label>Category<input name="category" defaultValue={field(item, 'category')} /></label><label>Contact person<input name="contactName" defaultValue={field(item, 'contactName')} /></label><label>Business email<input name="businessEmail" type="email" defaultValue={field(item, 'businessEmail')} /></label><label>Phone<input name="phone" defaultValue={field(item, 'phone')} /></label><label className="is-wide">Manufacturing capabilities<textarea name="manufacturingCapabilities" defaultValue={field(item, 'manufacturingCapabilities')} rows={2} /></label><button type="submit" disabled={busy}>Save supplier details</button>
          </form>
          <label className="ft-core-status-control">Relationship status<select value={status} disabled={busy} onChange={(event) => send(api + '/suppliers/' + id, 'PATCH', { status: event.target.value })}>{supplierStatuses.map(([value, label]) => <option key={value} value={value}>{label}</option>)}</select></label>
        </section>
        <section><div className="ft-core-detail-title"><div><span>SUPPLIER COLLABORATION</span><h3>Invite a supplier contact</h3></div><span className="ft-core-detail-tag"><Users size={13} /> Access</span></div>
          <p className="ft-core-detail-copy">Create a time-limited invitation for the supplier contact to sign in and contribute information to this workspace.</p>
          <SupplierInvitationControl workspaceId={workspaceId} supplierId={id} supplierName={field(item, 'displayName')} />
          <div className="ft-core-help-link"><MailPlus size={15} /><span>Supplier invitations are tied to this supplier record and can be revoked from the invitation history.</span></div>
        </section>
      </div>
    </td></tr> : null}
  </>;
}
