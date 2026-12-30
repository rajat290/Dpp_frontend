'use client';

import { Fragment, FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowDown, ArrowUp, CheckCircle2, CircleAlert, FileCheck2, Layers3, Plus, Search, X, Boxes } from '@/components/ui/icons';

type Row = Record<string, unknown>;
type Props = { workspaceId: string; items: Row[]; search: string; offset: number; nextCursor: string };

const field = (row: Row, key: string) => row[key] == null ? '' : String(row[key]);
const label = (value: string) => value.replaceAll('_', ' ').replace(/\b\w/g, (letter) => letter.toUpperCase());
const reviewStates = [
  ['not_reviewed', 'Not reviewed'],
  ['supplier_reported', 'Supplier reported'],
  ['customer_provided', 'Customer provided'],
  ['reviewed', 'Reviewed'],
  ['evidence_supported', 'Evidence supported'],
  ['needs_clarification', 'Needs clarification'],
  ['rejected', 'Rejected'],
] as const;

function tone(status: string) {
  if (status === 'evidence_supported' || status === 'reviewed') return 'success';
  if (status === 'supplier_reported' || status === 'customer_provided') return 'info';
  if (status === 'needs_clarification' || status === 'rejected') return 'warning';
  return 'neutral';
}

export function MaterialsWorkspace({ workspaceId, items, search, offset, nextCursor }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [expanded, setExpanded] = useState<string | null>(null);
  const api = '/api/workspaces/' + workspaceId;
  const filtered = useMemo(() => {
    const needle = search.trim().toLowerCase();
    if (!needle) return items;
    return items.filter((item) => ['name','materialType','category','recycledClassification','dataSource','reviewStatus'].some((key) => field(item,key).toLowerCase().includes(needle)));
  }, [items, search]);

  const recycled = items.filter((item) => ['recycled','mixed'].includes(field(item,'recycledClassification'))).length;
  const evidence = items.filter((item) => field(item,'reviewStatus') === 'evidence_supported').length;
  const attention = items.filter((item) => ['needs_clarification','rejected'].includes(field(item,'reviewStatus'))).length;
  const unreviewed = items.filter((item) => !field(item,'reviewStatus') || field(item,'reviewStatus') === 'not_reviewed').length;

  async function save(path: string, method: 'POST' | 'PATCH', payload: Row) {
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The material record could not be saved.');
      setNotice(method === 'POST' ? 'Material record created.' : 'Material record updated.');
      router.refresh();
      return true;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong.');
      return false;
    } finally { setBusy(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>, path: string, method: 'POST' | 'PATCH') {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload: Row = {};
    for (const key of ['name','materialType','category','recycledClassification','dataSource']) {
      const raw = String(form.get(key) ?? '').trim();
      if (raw) payload[key] = raw;
    }
    const ok = await save(path, method, payload);
    if (ok && method === 'POST') { formElement.reset(); setCreateOpen(false); }
  }

  const previous = offset > 0 ? '/workspace/materials?' + new URLSearchParams({ search, offset: String(Math.max(0, offset - 50)) }) : null;
  const next = nextCursor ? '/workspace/materials?' + new URLSearchParams({ search, offset: nextCursor }) : null;

  return <div className="ft-materials">
    <header className="ft-materials-heading">
      <div><div className="ft-core-eyebrow"><span>WORKSPACE DATA</span><i />MATERIAL MASTER</div><h1>Materials & composition</h1><p>Maintain material identity, classification and source information. Track what has been reported, reviewed and supported by evidence.</p></div>
      <button className="ft-core-primary" type="button" onClick={() => { setCreateOpen((value) => !value); setError(''); }}><Plus size={16}/>{createOpen ? 'Close form' : 'Add material'}</button>
    </header>

    <section className="ft-core-summary" aria-label="Material portfolio summary">
      <article><span className="ft-core-summary-icon"><Boxes size={17}/></span><div><small>Materials on this page</small><strong>{items.length}</strong><span>Current result page</span></div></article>
      <article><span className="ft-core-summary-icon"><Layers3 size={17}/></span><div><small>Recycled / mixed</small><strong>{recycled}</strong><span>Classification reported</span></div></article>
      <article><span className="ft-core-summary-icon"><FileCheck2 size={17}/></span><div><small>Evidence supported</small><strong>{evidence}</strong><span>Review state recorded</span></div></article>
      <article className={attention ? 'is-attention' : ''}><span className="ft-core-summary-icon"><CircleAlert size={17}/></span><div><small>Needs attention</small><strong>{attention + unreviewed}</strong><span>{attention} clarification / rejection · {unreviewed} not reviewed</span></div></article>
    </section>
    <div className="ft-materials-context">
      <div><strong>Keep reported data distinct from verified evidence</strong><p>A material classification or supplier declaration is not independent verification. Record the source, then link supporting documents and provenance as they are reviewed.</p></div>
      <nav aria-label="Related workspace areas"><Link href="/workspace/documents">Manage evidence <span>↗</span></Link><Link href="/workspace/traceability">View traceability <span>↗</span></Link></nav>
    </div>

    {createOpen ? <section className="ft-core-create">
      <div className="ft-core-create-heading"><div><span>NEW MASTER DATA</span><h2>Register a material</h2><p>Start with the identity and source information available today. You can refine the record later.</p></div><button type="button" className="ft-core-close" aria-label="Close material form" onClick={() => setCreateOpen(false)}><X size={16}/></button></div>
      <form className="ft-core-form" onSubmit={(event) => submit(event, api + '/materials', 'POST')}>
        <label className="is-required">Material name *<input name="name" required minLength={2} maxLength={240} placeholder="e.g. Organic cotton fibre"/></label>
        <label>Material type<input name="materialType" maxLength={120} placeholder="Cotton, polyester, linen…"/></label>
        <label>Category<input name="category" maxLength={120} placeholder="Natural fibre, synthetic…"/></label>
        <label>Recycled classification<select name="recycledClassification" defaultValue="unknown"><option value="unknown">Unknown</option><option value="recycled">Recycled</option><option value="virgin">Virgin</option><option value="mixed">Mixed</option></select></label>
        <label className="is-wide">Information source<input name="dataSource" maxLength={240} placeholder="Supplier declaration, invoice, test report…"/></label>
        <div className="ft-core-form-actions"><span>Only enter information supported by the records you have.</span><button type="submit" disabled={busy}>{busy ? 'Creating…' : 'Create material'}</button></div>
      </form>
    </section> : null}

    {error ? <p className="ft-core-feedback is-error" role="alert">{error}</p> : null}
    {notice ? <p className="ft-core-feedback is-success" role="status">{notice}</p> : null}

    <section className="ft-core-list-section">
      <div className="ft-core-list-heading"><div><span>MATERIAL MASTER DATA</span><h2>Material register <small>{items.length}</small></h2></div>
        <form className="ft-core-search" method="GET" action="/workspace/materials"><Search size={16}/><input name="search" defaultValue={search} placeholder="Search name, type, source or status" aria-label="Search materials"/><button type="submit">Search</button></form>
      </div>
      {filtered.length ? <div className="ft-core-table-wrap"><table className="ft-core-table ft-material-table"><thead><tr><th>MATERIAL</th><th>CATEGORY</th><th>CLASSIFICATION</th><th>INFORMATION SOURCE</th><th>REVIEW STATE</th><th><span className="ft-sr-only">Actions</span></th></tr></thead>
        <tbody>{filtered.map((item) => {
          const id = field(item,'id');
          const status = field(item,'reviewStatus') || 'not_reviewed';
          return <Fragment key={id}>
            <tr className="ft-core-data-row"><td><div className="ft-core-primary-cell"><span className="ft-core-record-icon"><Layers3 size={17}/></span><span><strong>{field(item,'name') || 'Unnamed material'}</strong><small>{field(item,'materialType') || 'Material type not set'}</small></span></div></td>
              <td>{field(item,'category') || '—'}</td><td><span className="ft-material-class">{label(field(item,'recycledClassification') || 'unknown')}</span></td><td><span className="ft-material-source">{field(item,'dataSource') || 'Source not recorded'}</span></td>
              <td><span className={'ft-core-status tone-' + tone(status)}><i/>{label(status)}</span></td>
              <td><button type="button" className="ft-core-row-action" aria-expanded={expanded === id} onClick={() => setExpanded((value) => value === id ? null : id)}>{expanded === id ? 'Close' : 'Manage'}</button></td></tr>
            {expanded === id ? <tr className="ft-core-detail-row"><td colSpan={6}><div className="ft-material-detail">
              <section><div className="ft-core-detail-title"><div><span>MATERIAL PROFILE</span><h3>Edit material identity</h3></div><span className="ft-core-detail-tag">Record</span></div>
                <form className="ft-core-form ft-core-edit-form" onSubmit={(event) => submit(event, api + '/materials/' + id, 'PATCH')}>
                  <label>Name<input name="name" defaultValue={field(item,'name')} required minLength={2}/></label><label>Material type<input name="materialType" defaultValue={field(item,'materialType')}/></label><label>Category<input name="category" defaultValue={field(item,'category')}/></label><label>Classification<select name="recycledClassification" defaultValue={field(item,'recycledClassification') || 'unknown'}><option value="unknown">Unknown</option><option value="recycled">Recycled</option><option value="virgin">Virgin</option><option value="mixed">Mixed</option></select></label><label className="is-wide">Information source<input name="dataSource" defaultValue={field(item,'dataSource')}/></label><button type="submit" disabled={busy}>Save material</button>
                </form>
              </section>
              <section><div className="ft-core-detail-title"><div><span>DATA REVIEW</span><h3>Review state & next steps</h3></div><span className={'ft-core-status tone-' + tone(status)}><i/>{label(status)}</span></div>
                <label className="ft-core-status-control">Material information status<select value={status} disabled={busy} onChange={(event) => save(api + '/materials/' + id, 'PATCH', { reviewStatus: event.target.value })}>{reviewStates.map(([value, text]) => <option key={value} value={value}>{text}</option>)}</select></label>
                <div className="ft-material-next"><CheckCircle2 size={16}/><div><strong>Evidence and provenance</strong><p>Attach certificates, declarations or test reports in Documents & Evidence. Use Traceability to connect this material to products and supplier relationships.</p><Link href="/workspace/documents">Open evidence workspace →</Link></div></div>
                <p className="ft-material-disclaimer">“Evidence supported” is a recorded review state, not a claim of independent certification or audit.</p>
              </section>
            </div></td></tr> : null}
          </Fragment>;
        })}</tbody></table></div> : <div className="ft-core-empty"><span><Layers3 size={23}/></span><h3>{search ? 'No matching materials' : 'Your material register starts here'}</h3><p>{search ? 'Try another material name, type, category or source.' : 'Create material records to describe the inputs used across your products and supply chain.'}</p>{!search ? <button type="button" onClick={() => setCreateOpen(true)}><Plus size={15}/>Add first material</button> : null}</div>}
      <div className="ft-core-pagination"><span>Showing {filtered.length} of {items.length} materials on this page</span><div>{previous ? <Link href={previous}><ArrowUp size={14}/>Previous</Link> : null}{next ? <Link href={next}>Next page <ArrowDown size={14}/></Link> : null}</div></div>
    </section>
  </div>;
}
