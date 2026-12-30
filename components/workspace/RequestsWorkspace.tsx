'use client';

import { FormEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';

type Supplier = { id: string; displayName: string; status: string };
type RequestRow = { id: string; title: string; supplierName: string; supplierRelationshipId: string; status: string; deadline?: string | null; createdAt?: string };
type Detail = RequestRow & {
  instructions?: string;
  requestedFields: string[];
  requestedDocumentTypes: string[];
  submissions: Array<{ id: string; versionNumber: number; answers: Record<string, unknown>; status: string; submittedAt: string; submittedBy?: string }>;
  reviews: Array<{ id: string; decision: string; notes?: string; createdAt: string }>;
  evidence: Array<{ id: string; name: string; documentType: string; status: string; reviewStatus?: string }>;
};
const label = (status: string) => status.replaceAll('_', ' ').replace(/\b\w/g, c => c.toUpperCase());
const tone = (status: string) => ['accepted','completed','submitted'].includes(status) ? 'success' : ['needs_clarification','overdue','rejected'].includes(status) ? 'warning' : ['closed','cancelled'].includes(status) ? 'muted' : 'info';

export function RequestsWorkspace({ workspaceId, suppliers, requests }: { workspaceId: string; suppliers: Supplier[]; requests: RequestRow[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [detail, setDetail] = useState<Detail | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const [filter, setFilter] = useState('all');
  const [query, setQuery] = useState('');
  const [showCreate, setShowCreate] = useState(false);
  const filtered = useMemo(() => requests.filter(item => (filter === 'all' || item.status === filter) && [item.title,item.supplierName,item.status].join(' ').toLowerCase().includes(query.toLowerCase())), [requests,filter,query]);
  const counts = { total: requests.length, submitted: requests.filter(x=>['submitted','under_review'].includes(x.status)).length, waiting: requests.filter(x=>['sent','pending','requested'].includes(x.status)).length, attention: requests.filter(x=>x.status==='needs_clarification').length };

  async function call(path: string, method: string, body?: unknown) {
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(path, { method, headers: { 'Content-Type': 'application/json' }, ...(body === undefined ? {} : { body: JSON.stringify(body) }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The request could not be completed.');
      setNotice(typeof result?.message === 'string' ? result.message : 'Saved successfully.');
      router.refresh();
      return result;
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); return null; }
    finally { setBusy(false); }
  }
  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const split = (key: string) => String(form.get(key) ?? '').split(/\r?\n|,/).map(item => item.trim()).filter(Boolean);
    const result = await call(`/api/workspaces/${workspaceId}/requests`, 'POST', {
      supplierRelationshipId: String(form.get('supplierRelationshipId')), title: String(form.get('title')).trim(),
      instructions: String(form.get('instructions') ?? '').trim(), requestedFields: split('requestedFields'),
      requestedDocumentTypes: split('requestedDocumentTypes'), deadline: String(form.get('deadline') ?? '') || undefined,
    });
    if (result) { formElement.reset(); setShowCreate(false); }
  }
  async function load(id: string) {
    const result = await call(`/api/workspaces/${workspaceId}/requests/${id}`, 'GET');
    if (result) { setDetail(result as Detail); setReviewNotes(''); }
  }
  async function review(decision: 'accepted' | 'needs_clarification' | 'closed') {
    if (!detail) return;
    const result = await call(`/api/workspaces/${workspaceId}/requests/${detail.id}/review`, 'POST', { decision, notes: reviewNotes.trim() || undefined });
    if (result) await load(detail.id);
  }
  const overdue = (date?: string | null) => !!date && new Date(date + 'T23:59:59') < new Date();

  return <section className="workspace-section ft-requests">
    <div className="ft-requests-heading"><div><span className="workspace-eyebrow">SUPPLIER COLLABORATION</span><h1>Supplier requests</h1><p>Request structured product and supply-chain information, track supplier responses, and review submissions with a clear audit trail.</p></div><button type="button" className="ft-request-primary" onClick={()=>setShowCreate(v=>!v)}>{showCreate?'Close form':'＋ Create request'}</button></div>
    <div className="ft-request-metrics"><article><span>All requests</span><strong>{counts.total}</strong><small>In this workspace</small></article><article><span>Responses received</span><strong>{counts.submitted}</strong><small>Submitted or under review</small></article><article><span>Awaiting supplier</span><strong>{counts.waiting}</strong><small>Sent and awaiting action</small></article><article><span>Needs clarification</span><strong>{counts.attention}</strong><small>Follow-up required</small></article></div>
    <div className="ft-request-guidance"><strong>How supplier collaboration works</strong><span>1. Create a request</span><i>→</i><span>2. Send a one-time invitation link</span><i>→</i><span>3. Supplier submits data</span><i>→</i><span>4. Review and accept or clarify</span></div>
    {error?<p className="record-error" role="alert">{error}</p>:null}{notice?<p className="record-notice" role="status">{notice}</p>:null}
    {showCreate?<form className="ft-request-create" onSubmit={create}><div className="ft-request-form-head"><div><h2>New supplier data request</h2><p>Be specific about the information and evidence required. Suppliers only see requests addressed to them.</p></div></div>
      <div className="ft-request-form-grid"><label>Supplier organisation *<select name="supplierRelationshipId" required defaultValue=""><option value="" disabled>Select a supplier</option>{suppliers.map(item=><option key={item.id} value={item.id}>{item.displayName} · {label(item.status)}</option>)}</select></label><label>Request title *<input name="title" required minLength={2} maxLength={240} placeholder="e.g. Organic cotton fibre composition"/></label>
      <label className="wide">Instructions<textarea name="instructions" maxLength={5000} rows={3} placeholder="Explain the scope, reporting period, units and any important guidance."/></label>
      <label className="wide">Information fields requested<textarea name="requestedFields" rows={4} placeholder={'Fibre composition (%)\nCountry of origin\nManufacturing facility\nProduction lot / batch reference'}/><small>One field per line. Keep questions specific and easy to answer.</small></label>
      <label className="wide">Required document types<textarea name="requestedDocumentTypes" rows={3} placeholder={'GOTS scope certificate\nTransaction certificate\nMaterial test report'}/><small>One document type per line. Suppliers can indicate when a document is unavailable.</small></label><label>Response deadline<input name="deadline" type="date"/></label></div>
      <div className="ft-request-form-actions"><span>{suppliers.length===0?'Add a supplier before creating a request.':'You can send the request after reviewing its details.'}</span><button disabled={busy||suppliers.length===0}>{busy?'Creating…':'Create draft request'}</button></div>
    </form>:null}
    <section className="ft-request-register"><div className="ft-request-register-head"><div><h2>Request register</h2><p>Monitor ownership, response status and deadlines</p></div><label className="ft-request-search"><span>⌕</span><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search supplier or request"/></label></div>
      <div className="ft-request-filters">{['all','draft','sent','submitted','under_review','needs_clarification','accepted','closed'].map(key=><button key={key} type="button" className={filter===key?'active':''} onClick={()=>setFilter(key)}>{key==='all'?'All requests':label(key)}</button>)}</div>
      {filtered.length?<div className="ft-request-list">{filtered.map(item=><article className="ft-request-row" key={item.id}><div className="ft-request-row-icon">↗</div><div className="ft-request-row-main"><strong>{item.title}</strong><span>{item.supplierName}</span><small>Created {item.createdAt?new Date(item.createdAt).toLocaleDateString():'—'} · {item.deadline?'Due '+new Date(item.deadline).toLocaleDateString():'No deadline set'}</small></div><span className={'ft-request-status '+tone(item.status)}>{label(item.status)}</span>{overdue(item.deadline)&&!['accepted','closed'].includes(item.status)?<span className="ft-request-overdue">Overdue</span>:null}<button type="button" className="ft-request-open" disabled={busy} onClick={()=>load(item.id)}>View details →</button>{item.status==='draft'?<button type="button" className="ft-request-send" disabled={busy} onClick={()=>call(`/api/workspaces/${workspaceId}/requests/${item.id}/send`,'POST')}>Send request</button>:null}</article>)}</div>:<div className="ft-request-empty"><strong>No matching requests</strong><span>{requests.length?'Try another search or status filter.':'Create your first request to start collecting supplier data.'}</span></div>}
    </section>
    {detail?<section className="ft-request-detail"><div className="ft-request-detail-head"><div><span className="workspace-eyebrow">REQUEST DETAIL</span><h2>{detail.title}</h2><p>{detail.supplierName} · {label(detail.status)}</p></div><button type="button" className="ft-request-close" onClick={()=>setDetail(null)}>Close details ×</button></div>
      {detail.instructions?<p className="ft-request-instructions">{detail.instructions}</p>:null}
      <div className="ft-request-detail-grid"><article><h3>Requested information</h3>{detail.requestedFields.length?<ul>{detail.requestedFields.map(x=><li key={x}>{x}</li>)}</ul>:<p>No structured fields specified.</p>}<h3>Required documents</h3>{detail.requestedDocumentTypes.length?<ul>{detail.requestedDocumentTypes.map(x=><li key={x}>{x}</li>)}</ul>:<p>No document types specified.</p>}</article>
      <article><h3>Supplier submissions <span>{detail.submissions.length}</span></h3>{detail.submissions.length?detail.submissions.map(sub=><div className="ft-request-submission" key={sub.id}><strong>Version {sub.versionNumber} · {label(sub.status)}</strong><small>{sub.submittedBy||'Supplier contact'} · {new Date(sub.submittedAt).toLocaleString()}</small><pre>{JSON.stringify(sub.answers,null,2)}</pre></div>):<p className="records-empty">No submission received yet.</p>}<h3>Attached evidence <span>{detail.evidence?.length??0}</span></h3>{detail.evidence?.length?detail.evidence.map(file=><p key={file.id}><strong>{file.name}</strong><small> · {file.documentType} · {label(file.reviewStatus||file.status)}</small></p>):<p className="records-empty">No evidence attached.</p>}</article></div>
      <div className="ft-request-history"><h3>Review history</h3>{detail.reviews.length?detail.reviews.map(item=><p key={item.id}><strong>{label(item.decision)}</strong>{item.notes?' · '+item.notes:''}<small> · {new Date(item.createdAt).toLocaleString()}</small></p>):<p>No review decisions recorded.</p>}</div>
      {['submitted','under_review','needs_clarification'].includes(detail.status)?<div className="ft-request-review"><label>Reviewer note<textarea value={reviewNotes} onChange={e=>setReviewNotes(e.target.value)} rows={3} maxLength={3000} placeholder="Explain the reason for acceptance or what needs to be corrected."/></label><div><button disabled={busy} onClick={()=>review('accepted')}>Accept submission</button><button disabled={busy} onClick={()=>review('needs_clarification')}>Request clarification</button><button className="secondary" disabled={busy} onClick={()=>review('closed')}>Close request</button></div></div>:null}
    </section>:null}
  </section>;
}
