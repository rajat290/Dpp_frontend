'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { RequestsWorkspace } from './RequestsWorkspace';
import { DocumentsWorkspace } from './DocumentsWorkspace';
import { TraceabilityWorkspace } from './TraceabilityWorkspace';
import { PassportWorkspace } from './PassportWorkspace';
import { WorkspaceOverview } from './WorkspaceOverview';
import { CoreRecordsWorkspace } from './CoreRecordsWorkspace';
import { MaterialsWorkspace } from './MaterialsWorkspace';
import { ReportsAnalyticsWorkspace } from './ReportsAnalyticsWorkspace';
import { IntegrationsWorkspace } from './IntegrationsWorkspace';

type Row = Record<string, unknown>;
type Props = { section: string; workspaceId: string | null; initialData: unknown };

const titles: Record<string, string> = {
  overview: 'Workspace overview', integrations: 'Integrations', products: 'Products', suppliers: 'Suppliers',
  materials: 'Materials', documents: 'Documents & evidence', requests: 'Supplier requests', traceability: 'Traceability', passports: 'Digital product passports', reports: 'Reports', settings: 'Workspace settings',
};

function value(row: Row, key: string): string {
  const item = row[key];
  return item === null || item === undefined ? '' : String(item);
}

export function WorkspaceRecords({ section, workspaceId, initialData }: Props) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [notice, setNotice] = useState('');
  if (section === 'integrations') return <IntegrationsWorkspace workspaceId={workspaceId}/>;

  async function send(path: string, method: 'POST' | 'PATCH', payload: Row) {
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(path, { method, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The request could not be completed.');
      setNotice('Saved successfully.');
      router.refresh();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Something went wrong.');
    } finally { setBusy(false); }
  }

  async function submit(event: FormEvent<HTMLFormElement>, path: string, method: 'POST' | 'PATCH', fields: string[]) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const payload: Row = {};
    for (const field of fields) {
      const raw = String(form.get(field) ?? '').trim();
      if (raw) payload[field] = field === 'compositionPercent' ? Number(raw) : raw;
    }
    await send(path, method, payload);
    if (method === 'POST') formElement.reset();
  }

  const api = workspaceId ? `/api/workspaces/${workspaceId}` : '';
  const data = initialData as Row | null;
  const items = Array.isArray(data?.items) ? data.items as Row[] : [];
  const materials = Array.isArray(data?.materials) ? data.materials as Row[] : [];
  const suppliers = Array.isArray(data?.suppliers) ? data.suppliers as Row[] : [];
  const search = value(data ?? {}, 'search');
  const offset = Number(value(data ?? {}, 'offset') || 0);
  const nextCursor = value(data ?? {}, 'nextCursor');
  if (data?.loadError) return <section className="workspace-section"><h1>Could not load workspace data</h1><Feedback error={String(data.loadError)} notice=""/></section>;

  if (!workspaceId) {
    return <section className="workspace-section"><span className="workspace-eyebrow">CUSTOMER ONBOARDING</span><h1>Create your workspace</h1><p>Set up your company profile to start managing products, materials and supplier relationships.</p>
      <form className="record-form" onSubmit={(event) => submit(event, '/api/platform/workspaces', 'POST', ['legalName','displayName','countryCode','industry','businessEmail'])}>
        <label>Legal company name<input name="legalName" required minLength={2} maxLength={240}/></label>
        <label>Workspace display name<input name="displayName" required minLength={2} maxLength={240}/></label>
        <label>Country code (ISO 2 letters)<input name="countryCode" maxLength={2} placeholder="IN"/></label>
        <label>Industry<input name="industry" maxLength={160} placeholder="Textiles / Apparel"/></label>
        <label>Business email<input name="businessEmail" type="email"/></label>
        <button disabled={busy}>{busy ? 'Creating…' : 'Create workspace'}</button>
      </form>
      <Feedback error={error} notice={notice}/>
    </section>;
  }

  if (section === 'documents' && workspaceId) return <DocumentsWorkspace workspaceId={workspaceId} documents={items} suppliers={suppliers} products={Array.isArray(data?.products) ? data.products as Row[] : []} materials={materials} search={search} offset={offset} nextCursor={nextCursor}/>;

  if (section === 'requests' && workspaceId) return <RequestsWorkspace workspaceId={workspaceId} suppliers={suppliers as never[]} requests={items as never[]}/>;

  if (section === 'traceability' && workspaceId) return <TraceabilityWorkspace workspaceId={workspaceId} links={Array.isArray(data?.links) ? data.links as Row[] : []} products={Array.isArray(data?.products) ? data.products as Row[] : []} materials={materials} suppliers={suppliers} documents={Array.isArray(data?.documents) ? data.documents as Row[] : []}/>;

  if (section === 'passports' && workspaceId) return <PassportWorkspace workspaceId={workspaceId} passports={items} products={Array.isArray(data?.products) ? data.products as Row[] : []} identifiers={Array.isArray(data?.identifiers) ? data.identifiers as Row[] : []}/>;

  if (section === 'materials' && workspaceId) {
    return <MaterialsWorkspace workspaceId={workspaceId} items={items} search={search} offset={offset} nextCursor={nextCursor}/>;
  }

  if (section === 'reports' && workspaceId) return <ReportsAnalyticsWorkspace workspaceId={workspaceId} initialData={data as never}/>;

  if (section === 'overview') {
    const metrics = (data?.metrics || {}) as Row;
    const definitions = (data?.definitions || {}) as Row;
    const recentActivity = Array.isArray(data?.recentActivity) ? data.recentActivity as Row[] : [];
    return <WorkspaceOverview metrics={metrics} definitions={definitions} recentActivity={recentActivity}/>;
  }

  if ((section === 'products' || section === 'suppliers') && workspaceId) {
    return <CoreRecordsWorkspace
      section={section}
      workspaceId={workspaceId}
      items={items}
      materials={materials}
      suppliers={suppliers}
      search={search}
      offset={offset}
      nextCursor={nextCursor}
    />;
  }

  if (section === 'materials') return <section className="workspace-section"><span className="workspace-eyebrow">CORE RECORDS</span><h1>Materials</h1><p>Capture material identity and reported composition. Review status distinguishes reported information from evidence-supported information.</p><RecordSearch section="materials" search={search} offset={offset} nextCursor={nextCursor}/>
    <form className="record-form" onSubmit={(e)=>submit(e,`${api}/materials`,'POST',['name','materialType','category','recycledClassification','dataSource'])}>
      <label>Material name *<input name="name" required minLength={2} maxLength={240}/></label><label>Material type<input name="materialType" maxLength={120} placeholder="Cotton"/></label><label>Category<input name="category" maxLength={120}/></label><label>Recycled classification<select name="recycledClassification" defaultValue="unknown"><option value="unknown">Unknown</option><option value="recycled">Recycled</option><option value="virgin">Virgin</option><option value="mixed">Mixed</option></select></label><label className="form-wide">Data source<input name="dataSource" maxLength={240} placeholder="Supplier declaration / invoice / test report"/></label><button disabled={busy}>{busy?'Saving…':'Add material'}</button>
    </form><Feedback error={error} notice={notice}/><h2 className="records-subtitle">Your materials ({items.length})</h2><div className="record-list">{items.map((item)=><article className="record-card" key={value(item,'id')}><div><strong>{value(item,'name')}</strong><span>{value(item,'materialType') || value(item,'category') || 'Material'} · {value(item,'recycledClassification') || 'Classification unknown'}</span><small>Review: {value(item,'reviewStatus') || 'not_reviewed'}</small></div><details className="record-edit"><summary>Edit material</summary><form className="record-form compact-form" onSubmit={(e)=>submit(e,`${api}/materials/${value(item,'id')}`,'PATCH',['name','materialType','category','recycledClassification','dataSource'])}><label>Name<input name="name" defaultValue={value(item,'name')}/></label><label>Material type<input name="materialType" defaultValue={value(item,'materialType')}/></label><label>Category<input name="category" defaultValue={value(item,'category')}/></label><label>Recycled classification<select name="recycledClassification" defaultValue={value(item,'recycledClassification') || 'unknown'}><option value="unknown">Unknown</option><option value="recycled">Recycled</option><option value="virgin">Virgin</option><option value="mixed">Mixed</option></select></label><label className="form-wide">Data source<input name="dataSource" defaultValue={value(item,'dataSource')}/></label><button disabled={busy}>Save material</button></form></details><select aria-label={`Review status for ${value(item,'name')}`} value={value(item,'reviewStatus') || 'not_reviewed'} onChange={(e)=>send(`${api}/materials/${value(item,'id')}`,'PATCH',{reviewStatus:e.target.value})}><option value="not_reviewed">Not reviewed</option><option value="supplier_reported">Supplier reported</option><option value="customer_provided">Customer provided</option><option value="reviewed">Reviewed</option><option value="evidence_supported">Evidence supported</option><option value="needs_clarification">Needs clarification</option><option value="rejected">Rejected</option></select></article>)}</div>
  </section>;

  if (section === 'settings') {
    const profile = (data?.profile || {}) as Row;
    const members = Array.isArray(data?.members) ? data.members as Row[] : [];
    return <section className="workspace-section"><span className="workspace-eyebrow">COMPANY PROFILE</span><h1>Workspace settings</h1><p>Update your organization details. Only workspace administrators can save profile changes.</p>
      <form className="record-form" onSubmit={(e)=>submit(e,`${api}`,'PATCH',['legalName','displayName','countryCode','industry','businessEmail','phone','website'])}>
        <label>Legal name<input name="legalName" defaultValue={value(profile,'legalName')}/></label><label>Display name<input name="displayName" defaultValue={value(profile,'displayName')}/></label><label>Country code<input name="countryCode" maxLength={2} defaultValue={value(profile,'countryCode')}/></label><label>Industry<input name="industry" defaultValue={value(profile,'industry')}/></label><label>Business email<input name="businessEmail" type="email" defaultValue={value(profile,'businessEmail')}/></label><label>Phone<input name="phone" defaultValue={value(profile,'phone')}/></label><label className="form-wide">Website<input name="website" type="url" defaultValue={value(profile,'website')}/></label><button disabled={busy}>{busy?'Saving…':'Save company profile'}</button>
      </form><Feedback error={error} notice={notice}/><h2 className="records-subtitle">Workspace members ({members.length})</h2><RecordList items={members} fields={['displayName','email','role','status']}/>
    </section>;
  }

  return <section className="workspace-section"><span className="workspace-eyebrow">WORKSPACE</span><h1>{titles[section] || 'Workspace'}</h1><p>This workflow is delivered in a later milestone. Your records remain unchanged.</p></section>;
}

function Feedback({ error, notice }: { error: string; notice: string }) {
  return <>{error ? <p className="record-error" role="alert">{error}</p> : null}{notice ? <p className="record-notice" role="status">{notice}</p> : null}</>;
}

function RecordList({ items, fields }: { items: Row[]; fields: string[] }) {
  if (!items.length) return <p className="records-empty">No records yet.</p>;
  return <div className="record-list">{items.map((item,index)=><article className="record-card" key={value(item,'id') || index}><div><strong>{value(item,fields[0]) || 'Activity'}</strong><span>{fields.slice(1).map((field)=>value(item,field)).filter(Boolean).join(' · ')}</span></div></article>)}</div>;
}

function RecordSearch({ section, search, offset, nextCursor }: { section: string; search: string; offset: number; nextCursor: string }) {
  const previous = offset > 0 ? `/workspace/${section}?${new URLSearchParams({ search, offset: String(Math.max(0, offset - 50)) }).toString()}` : null;
  const next = nextCursor ? `/workspace/${section}?${new URLSearchParams({ search, offset: nextCursor }).toString()}` : null;
  return <div className="record-search"><form method="GET" action={`/workspace/${section}`}><input name="search" defaultValue={search} placeholder={`Search ${section}…`} aria-label={`Search ${section}`}/><button type="submit">Search</button></form><div>{previous ? <a href={previous}>Previous</a> : null}{next ? <a href={next}>Next page</a> : null}</div></div>;
}
