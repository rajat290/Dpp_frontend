'use client';

import { FormEvent, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';

type RequestItem = { id: string; title: string; instructions?: string | null; requestedFields: string[]; requestedDocumentTypes: string[]; uploadedDocuments?: Array<{id:string;name:string;documentType:string}>; deadline?: string | null; status: string; supplierName: string; submissions?: Array<{ id: string; versionNumber: number; answers: Record<string, unknown>; status: string; submittedAt: string }>; reviews?: Array<{decision:string;notes?:string|null;createdAt:string}> };
type WorkspaceItem = { workspaceId: string; supplierRelationshipId: string; supplierName: string; customerName: string };
type SupplierProfile = { displayName?: string; supplierType?: string; category?: string; contactName?: string; businessEmail?: string; phone?: string; manufacturingCapabilities?: string };

export function ConnectedSupplierPortal({ workspace, workspaces, requests, profile }: { workspace: WorkspaceItem; workspaces: WorkspaceItem[]; requests: RequestItem[]; profile: SupplierProfile }) {
  const router = useRouter();
  const [selectedId, setSelectedId] = useState(requests[0]?.id ?? '');
  const [detail, setDetail] = useState<RequestItem | null>(null);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [uploadingType, setUploadingType] = useState('');
  const [profileBusy, setProfileBusy] = useState(false);
  const [profileError, setProfileError] = useState('');
  const [profileNotice, setProfileNotice] = useState('');
  const selectedBase = requests.find(item => item.id === selectedId) ?? requests[0];
  const selected = detail?.id === selectedBase?.id ? detail : selectedBase;
  const base = '/api/workspaces/' + workspace.workspaceId + '/supplier/requests';
  async function refreshDetail(id: string) {
    const response = await fetch(base + '/' + id, { cache: 'no-store' });
    const result = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(result?.error?.message || 'Request details could not be loaded.');
    setDetail(result as RequestItem);
  }
  useEffect(() => {
    if (!selectedId) return;
    let active = true;
    fetch(base + '/' + selectedId, { cache: 'no-store' }).then(async response => {
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'Request details could not be loaded.');
      return result as RequestItem;
    }).then(result => { if (active) setDetail(result); }).catch(cause => { if (active) setError(cause instanceof Error ? cause.message : 'Request details could not be loaded.'); });
    return () => { active = false; };
  }, [workspace.workspaceId, selectedId]);
  async function uploadEvidence(documentType: string, file?: File) {
    if (!selected || !file) return;
    setUploadingType(documentType); setError(''); setNotice('');
    try {
      const form = new FormData(); form.append('file', file); form.append('name', file.name); form.append('documentType', documentType);
      const response = await fetch(base + '/' + selected.id + '/documents', { method: 'POST', body: form });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The evidence file could not be uploaded.');
      setNotice(documentType + ' uploaded successfully.'); await refreshDetail(selected.id); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setUploadingType(''); }
  }
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!selected) return;
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(base + '/' + selected.id + '/submissions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ answers }) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'Your response could not be submitted.');
      setNotice('Your response has been submitted to ' + workspace.customerName + '.');
      setAnswers({}); await refreshDetail(selected.id); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }
  async function saveProfile(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setProfileBusy(true); setProfileError(''); setProfileNotice('');
    const form = new FormData(event.currentTarget);
    const payload: Record<string, string> = {};
    for (const key of ['displayName','supplierType','category','contactName','businessEmail','phone','manufacturingCapabilities']) { const value = String(form.get(key) ?? '').trim(); if (value) payload[key] = value; }
    try {
      const response = await fetch('/api/workspaces/' + workspace.workspaceId + '/supplier/relationships/' + workspace.supplierRelationshipId + '/profile', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'Supplier profile could not be saved.');
      setProfileNotice('Supplier profile saved.'); router.refresh();
    } catch (cause) { setProfileError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setProfileBusy(false); }
  }
  const profileValue = (key: keyof SupplierProfile) => profile[key] ?? '';
  return <main className="workspace-section supplier-connected"><span className="workspace-eyebrow">LIVE SUPPLIER PORTAL</span><h1>{workspace.supplierName}</h1><p>Supplier relationship with {workspace.customerName}. Only requests assigned to your supplier membership appear here.</p>
    {workspaces.length > 1 ? <label className="supplier-workspace-switch">Customer workspace<select value={workspace.workspaceId} onChange={event => router.push('/supplier/requests?workspaceId=' + encodeURIComponent(event.target.value))}>{workspaces.map(item => <option key={item.workspaceId} value={item.workspaceId}>{item.customerName} · {item.supplierName}</option>)}</select></label> : null}
    <div className="supplier-connected-grid"><aside className="supplier-connected-list"><h2>Assigned requests ({requests.length})</h2>{requests.length ? requests.map(item => <button type="button" key={item.id} className={selected?.id === item.id ? 'selected' : ''} onClick={() => { setSelectedId(item.id); setDetail(null); setAnswers({}); setError(''); setNotice(''); }}><strong>{item.title}</strong><span>{item.status.replaceAll('_', ' ')}{item.deadline ? ' · Due ' + item.deadline : ''}</span></button>) : <p>No requests have been assigned to this supplier yet.</p>}</aside>
      <section className="supplier-connected-detail">{selected ? <><span className="workspace-eyebrow">REQUEST DETAILS</span><h2>{selected.title}</h2><p>{selected.instructions || 'Your customer has requested the information below.'}</p><p className="supplier-request-state">Status: {selected.status.replaceAll('_', ' ')}</p>
        {selected.submissions?.length ? <div className="supplier-submission-history"><strong>Submission history</strong>{selected.submissions.map(item => <div key={item.id}><b>Version {item.versionNumber} · {item.status}</b><pre>{JSON.stringify(item.answers, null, 2)}</pre><small>{new Date(item.submittedAt).toLocaleString()}</small></div>)}</div> : null}
        {selected.reviews?.length ? <div className="supplier-submission-history"><strong>Customer review</strong>{selected.reviews.map((item,index) => <p key={index}>{item.decision.replaceAll('_', ' ')}{item.notes ? ' · ' + item.notes : ''} · {new Date(item.createdAt).toLocaleString()}</p>)}</div> : null}
        {selected.status === 'sent' || selected.status === 'in_progress' || selected.status === 'needs_clarification' ? <form className="record-form" onSubmit={submit}>{selected.requestedFields.map(field => <label key={field}>{field}<textarea required value={answers[field] ?? ''} onChange={event => setAnswers(current => ({ ...current, [field]: event.target.value }))} rows={2}/></label>)}
          {selected.requestedDocumentTypes.map(type => { const uploaded = selected.uploadedDocuments?.some(document => document.documentType.toLowerCase() === type.toLowerCase()); return <label className="supplier-document-upload" key={type}><span>{type} · {uploaded ? 'Uploaded' : 'Required'}</span><input type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" onChange={event => uploadEvidence(type, event.target.files?.[0])} disabled={uploadingType === type}/>{uploadingType === type ? <small>Uploading…</small> : uploaded ? <small>Evidence attached to this request</small> : <small>PDF, PNG, JPG or WebP · max 20 MB</small>}</label>; })}
          <button disabled={busy || selected.requestedDocumentTypes.some(type => !selected.uploadedDocuments?.some(document => document.documentType.toLowerCase() === type.toLowerCase()))}>{busy ? 'Submitting…' : 'Submit response'}</button></form> : <p>This request is not currently accepting a new response.</p>}
      </> : <div><h2>No assigned request selected</h2><p>When your customer sends a request, it will appear here.</p></div>}
      {error ? <p className="record-error" role="alert">{error}</p> : null}{notice ? <p className="record-notice" role="status">{notice}</p> : null}</section>
    </div>
    <section className="supplier-connected-detail supplier-profile-form"><span className="workspace-eyebrow">SUPPLIER PROFILE</span><h2>Company information</h2><p>Update the contact and capability information visible to this customer workspace.</p><form className="record-form" onSubmit={saveProfile}><label>Display name<input name="displayName" required defaultValue={profileValue('displayName')}/></label><label>Supplier type<input name="supplierType" defaultValue={profileValue('supplierType')}/></label><label>Category<input name="category" defaultValue={profileValue('category')}/></label><label>Primary contact<input name="contactName" defaultValue={profileValue('contactName')}/></label><label>Business email<input name="businessEmail" type="email" defaultValue={profileValue('businessEmail')}/></label><label>Phone<input name="phone" defaultValue={profileValue('phone')}/></label><label className="form-wide">Manufacturing capabilities<textarea name="manufacturingCapabilities" rows={3} defaultValue={profileValue('manufacturingCapabilities')}/></label><button disabled={profileBusy}>{profileBusy ? 'Saving…' : 'Save supplier profile'}</button></form>{profileError ? <p className="record-error" role="alert">{profileError}</p> : null}{profileNotice ? <p className="record-notice" role="status">{profileNotice}</p> : null}</section>
  </main>;
}
