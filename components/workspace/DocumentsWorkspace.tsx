'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';

type Row = Record<string, unknown>;
type Props = { workspaceId: string; documents: Row[]; suppliers: Row[]; products: Row[]; materials: Row[]; search: string; offset: number; nextCursor: string };

const text = (row: Row, key: string) => row[key] == null ? '' : String(row[key]);
const dateLabel = (value: string) => value ? new Date(value + (value.length === 10 ? 'T00:00:00' : '')).toLocaleDateString() : 'Not set';

export function DocumentsWorkspace({ workspaceId, documents, suppliers, products, materials, search, offset, nextCursor }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  const [selected, setSelected] = useState<Row | null>(null);
  const [detail, setDetail] = useState<Row | null>(null);
  const [reviewNotes, setReviewNotes] = useState('');
  const api = `/api/workspaces/${workspaceId}`;

  async function request(path: string, method = 'GET', body?: BodyInit, json = false) {
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(path, { method, ...(body === undefined ? {} : { body }), ...(json ? { headers: { 'Content-Type': 'application/json' } } : {}) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The document action could not be completed.');
      return result;
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong.');
      return null;
    } finally { setBusy(false); }
  }

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const target = String(form.get('target') || '');
    const [targetType, targetId] = target.split(':');
    if (!targetType || !targetId) { setError('Select the supplier, product or material this evidence belongs to.'); return; }
    const fields: Row = {
      name: String(form.get('name') || '').trim(),
      documentType: String(form.get('documentType') || '').trim(),
      issuer: String(form.get('issuer') || '').trim() || undefined,
      referenceNumber: String(form.get('referenceNumber') || '').trim() || undefined,
      issuedOn: String(form.get('issuedOn') || '') || undefined,
      expiresOn: String(form.get('expiresOn') || '') || undefined,
      visibility: String(form.get('visibility') || 'workspace'),
      purpose: String(form.get('purpose') || '').trim() || 'supporting evidence',
      ...(targetType === 'supplier' ? { supplierRelationshipId: targetId } : targetType === 'product' ? { productId: targetId } : { materialId: targetId }),
    };
    const created = await request(api + '/documents', 'POST', JSON.stringify(fields), true);
    if (!created) return;
    const file = form.get('file');
    if (file instanceof File && file.size > 0) {
      const upload = new FormData();
      upload.set('file', file);
      upload.set('name', fields.name as string);
      const uploaded = await request(api + '/documents/' + created.id + '/versions', 'POST', upload);
      if (!uploaded) { setNotice('Document record created, but file upload failed. Open the record and retry the upload.'); router.refresh(); return; }
    }
    setNotice('Document and evidence record saved.');
    formElement.reset();
    router.refresh();
  }

  async function uploadVersion(event: FormEvent<HTMLFormElement>, documentId: string) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const file = form.get('file');
    if (!(file instanceof File) || !file.size) { setError('Choose a file to upload.'); return; }
    const payload = new FormData();
    payload.set('file', file);
    payload.set('name', String(form.get('name') || file.name));
    const result = await request(api + '/documents/' + documentId + '/versions', 'POST', payload);
    if (result) { setNotice('New document version uploaded. Previous versions remain in history.'); await openDetail(documentId); router.refresh(); }
  }

  async function openDetail(id: string) {
    const result = await request(api + '/documents/' + id);
    if (result) { setSelected(result); setDetail(result); }
  }

  async function review(status: string) {
    if (!detail) return;
    const result = await request(api + '/documents/' + text(detail, 'id') + '/review', 'PATCH', JSON.stringify({ status, notes: reviewNotes.trim() || undefined, purpose: status === 'accepted' ? text(detail, 'acceptedForPurpose') || 'Supporting evidence' : undefined }), true);
    if (result) { setReviewNotes(''); setNotice('Review decision saved and audit history updated.'); await openDetail(text(detail, 'id')); router.refresh(); }
  }

  const previous = offset > 0 ? `/workspace/documents?${new URLSearchParams({ search, offset: String(Math.max(0, offset - 50)) })}` : null;
  const next = nextCursor ? `/workspace/documents?${new URLSearchParams({ search, offset: nextCursor })}` : null;

  const acceptedCount = documents.filter(item => text(item, 'status') === 'accepted' && text(item, 'reviewStatus') === 'reviewed').length;
  const reviewCount = documents.filter(item => ['submitted', 'under_review'].includes(text(item, 'status')) || ['pending', 'under_review'].includes(text(item, 'reviewStatus'))).length;
  const expiredCount = documents.filter(item => text(item, 'expiryState') === 'expired').length;
  const attentionCount = documents.filter(item => ['expired', 'expiring_soon'].includes(text(item, 'expiryState')) || text(item, 'reviewStatus') === 'needs_clarification').length;

  return <section className="workspace-section ft-documents">
    <div className="ft-documents-heading"><div><span className="workspace-eyebrow">EVIDENCE MANAGEMENT</span><h1>Documents & evidence</h1><p>Maintain supplier certificates, material declarations, test reports and product evidence. Uploaded files are private and require workspace authorization to download.</p></div><a href="#ft-document-create" className="ft-documents-primary">Add document <span aria-hidden="true">+</span></a></div>
    <div className="ft-documents-metrics" aria-label="Document library summary"><article><span>Documents on this page</span><strong>{documents.length}</strong><small>Current result set</small></article><article><span>Accepted evidence</span><strong>{acceptedCount}</strong><small>Reviewed for a stated purpose</small></article><article><span>Awaiting review</span><strong>{reviewCount}</strong><small>Submitted or under review</small></article><article><span>Needs attention</span><strong>{attentionCount || expiredCount}</strong><small>Expiry or clarification follow-up</small></article></div>
    <div className="ft-documents-note"><strong>Evidence integrity</strong><p>Uploaded or supplier-reported information is not automatically verified. Acceptance records an authorised workspace review for a stated purpose; it is not independent certification.</p></div>
    <div id="ft-document-create" className="ft-document-create"><div><h2>Add a document</h2><p>Create a private evidence record and attach its first file version.</p></div>
    <form className="record-form document-create-form" onSubmit={create}>
      <label>Document name *<input name="name" required minLength={2} maxLength={240} placeholder="GOTS transaction certificate"/></label>
      <label>Document type *<input name="documentType" required minLength={2} maxLength={120} placeholder="GOTS certificate"/></label>
      <label>Issuer<input name="issuer" maxLength={240}/></label>
      <label>Reference number<input name="referenceNumber" maxLength={120}/></label>
      <label>Issue date<input name="issuedOn" type="date"/></label>
      <label>Expiry date<input name="expiresOn" type="date"/></label>
      <label>Related record *<select name="target" required defaultValue=""><option value="" disabled>Select one record</option><optgroup label="Suppliers">{suppliers.map(item=><option key={text(item,'id')} value={'supplier:'+text(item,'id')}>{text(item,'displayName')}</option>)}</optgroup><optgroup label="Products">{products.map(item=><option key={text(item,'id')} value={'product:'+text(item,'id')}>{text(item,'name')}</option>)}</optgroup><optgroup label="Materials">{materials.map(item=><option key={text(item,'id')} value={'material:'+text(item,'id')}>{text(item,'name')}</option>)}</optgroup></select></label>
      <label>Visibility<select name="visibility" defaultValue="workspace"><option value="workspace">Workspace members</option><option value="supplier">Supplier-visible (authorized portal access only)</option><option value="internal">Internal operations only</option></select></label>
      <label className="form-wide">Evidence purpose<input name="purpose" maxLength={240} placeholder="Support material origin declaration"/></label>
      <label className="form-wide">File (PDF, PNG, JPEG or WebP; max 20 MB)<input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,application/pdf,image/png,image/jpeg,image/webp" required/></label>
      <button disabled={busy}>{busy ? 'Saving…' : 'Create document & upload'}</button>
    </form></div>
    {error ? <p className="record-error" role="alert">{error}</p> : null}
    {notice ? <p className="record-notice" role="status">{notice}</p> : null}
    <div className="record-search"><form method="GET" action="/workspace/documents"><input name="search" defaultValue={search} placeholder="Search documents…" aria-label="Search documents"/><button type="submit">Search</button></form><div>{previous ? <a href={previous}>Previous</a> : null}{next ? <a href={next}>Next page</a> : null}</div></div>
    <div className="ft-documents-library-heading"><div><h2>Evidence library</h2><p>Search records, inspect file history and review evidence status.</p></div><span>{documents.length} records</span></div>
    {documents.length ? <div className="record-list">{documents.map(item => {
      const expiry = text(item,'expiryState');
      const links = Array.isArray(item.links) ? item.links as Row[] : [];
      return <article className="record-card document-record" key={text(item,'id')}>
        <div><strong>{text(item,'name')}</strong><span>{text(item,'documentType')} · {text(item,'issuer') || 'Issuer not recorded'}</span><small>{text(item,'status').replaceAll('_',' ')} · {text(item,'reviewStatus').replaceAll('_',' ')}</small><small>Expires: {dateLabel(text(item,'expiresOn'))} · {expiry.replaceAll('_',' ')} · {text(item,'versionCount') || '0'} version(s)</small><small>{links.length} linked record(s) · {text(item,'visibility')} visibility</small></div>
        <div className="document-card-actions"><button type="button" className="secondary-button" disabled={busy} onClick={()=>openDetail(text(item,'id'))}>Details & history</button><a href={api+'/documents/'+text(item,'id')+'/download'}>Download latest</a></div>
      </article>;
    })}</div> : <p className="records-empty">No documents found. Add the first supplier certificate or evidence file above.</p>}
    {selected && detail ? <section className="request-review-panel document-detail-panel">
      <div className="document-detail-heading"><div><h2>{text(detail,'name')}</h2><p>{text(detail,'documentType')} · {text(detail,'status')} · {text(detail,'reviewStatus')}</p></div><button className="secondary-button" onClick={()=>{setSelected(null);setDetail(null);}}>Close</button></div>
      <p>Issuer: {text(detail,'issuer') || 'Not recorded'} · Reference: {text(detail,'referenceNumber') || 'Not recorded'}</p>
      <p>Issued: {dateLabel(text(detail,'issuedOn'))} · Expires: {dateLabel(text(detail,'expiresOn'))}</p>
      <h3>Version history ({Array.isArray(detail.versions) ? (detail.versions as Row[]).length : 0})</h3>
      {Array.isArray(detail.versions) ? (detail.versions as Row[]).map(version=><article className="record-card" key={text(version,'id')}><strong>Version {text(version,'versionNumber')}</strong><span>{text(version,'mediaType')} · {text(version,'byteSize')} bytes · SHA-256 {text(version,'checksumSha256')}</span><small>{dateLabel(text(version,'createdAt'))}</small></article>) : null}
      <form className="document-version-upload" onSubmit={event=>uploadVersion(event,text(detail,'id'))}><strong>Upload a replacement / new version</strong><input name="name" placeholder="Display name (optional)"/><input name="file" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp" required/><button disabled={busy}>Upload new version</button></form>
      <h3>Review history ({Array.isArray(detail.reviews) ? (detail.reviews as Row[]).length : 0})</h3>
      {Array.isArray(detail.reviews) ? (detail.reviews as Row[]).map(review=><p key={text(review,'id')}>{text(review,'status')} · {text(review,'notes') || 'No note'} · {dateLabel(text(review,'createdAt'))}</p>) : null}
      <label className="request-review-note">Review note<textarea value={reviewNotes} onChange={event=>setReviewNotes(event.target.value)} maxLength={2000} rows={3} placeholder="Record why this evidence is accepted or rejected"/></label>
      <div className="request-review-actions"><button disabled={busy} onClick={()=>review('under_review')}>Mark under review</button><button disabled={busy} onClick={()=>review('accepted')}>Accept evidence</button><button disabled={busy} onClick={()=>review('rejected')}>Reject evidence</button></div>
      {text(detail,'reviewNotes') ? <p>Latest review note: {text(detail,'reviewNotes')}</p> : null}
    </section> : null}
  </section>;
}
