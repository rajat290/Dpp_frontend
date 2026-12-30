'use client';

import { FormEvent, useState } from 'react';
import { useRouter } from 'next/navigation';
import { BadgeCheck, CircleAlert, ExternalLink, Globe2, Package, QrCode } from '@/components/ui/icons';

type Row = Record<string, unknown>;
type Props = { workspaceId: string; passports: Row[]; products: Row[]; identifiers: Row[] };
const value = (row: Row, key: string) => row[key] == null ? '' : String(row[key]);
const fields = [
  ['product.name','Product name'],
  ['product.productCode','Product code'],
  ['product.category','Category'],
  ['product.description','Description'],
  ['product.specifications','Selected specifications'],
  ['product.manufacturingCompany','Manufacturing company'],
  ['product.manufacturingLocation','Manufacturing location (country/region/city)'],
  ['materials','Materials and composition'],
] as const;

export function PassportWorkspace({ workspaceId, passports, products, identifiers }: Props) {
  const router = useRouter();
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const [selected,setSelected] = useState<Row|null>(null);
  const [selectedFields,setSelectedFields] = useState<string[]>(['product.name','product.productCode','product.category','materials']);
  const [batchReference,setBatchReference] = useState('');
  const [identifierScope,setIdentifierScope] = useState<'product'|'batch'>('product');
  const api = `/api/workspaces/${workspaceId}`;

  async function call(path: string, method = 'GET', payload?: Row) {
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(api+path,{method,...(payload ? {headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)} : {})});
      const result = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The passport action could not be completed.');
      return result as Row;
    } catch(cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); return null; }
    finally { setBusy(false); }
  }

  async function openPassport(id: string) {
    const result = await call('/passports/'+id);
    if (result) setSelected(result);
  }

  async function createPassport(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const result = await call('/passports','POST',{productId:String(form.get('productId')||''),schemaVersion:'textile-apparel-v1'});
    if (result) { setNotice('Passport draft created. Select the public fields and create its first version.'); formElement.reset(); router.refresh(); await openPassport(value(result,'id')); }
  }

  async function createVersion() {
    if (!selected) return;
    if (!selectedFields.length) { setError('Select at least one passport field.'); return; }
    const result = await call('/passports/'+value(selected,'id')+'/versions','POST',{fields:selectedFields});
    if (result) { setNotice('Immutable draft version created. Review the public preview before approval.'); await openPassport(value(selected,'id')); router.refresh(); }
  }

  async function versionAction(version: Row, action: 'approve'|'publish'|'unpublish') {
    if (!selected) return;
    const passportId=value(selected,'id'), versionId=value(version,'id');
    const path = action==='unpublish' ? `/passports/${passportId}/unpublish` : `/passports/${passportId}/versions/${versionId}/${action}`;
    const result=await call(path,'POST',action==='unpublish'?{versionId}:{});
    if(result){setNotice(action==='approve'?'Passport version approved.':action==='publish'?'Passport version published. Public identifiers now resolve to this version.':'Passport publication withdrawn. Public identifiers no longer reveal this passport.');await openPassport(passportId);router.refresh();}
  }

  async function createIdentifier(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if(!selected)return;
    const formElement=event.currentTarget;
    const form=new FormData(formElement);
    const scope=String(form.get('scope')||'product');
    const payload:Row={scope,...(scope==='batch'?{batchReference:String(form.get('batchReference')||'').trim()}: {})};
    const result=await call('/passports/'+value(selected,'id')+'/identifiers','POST',payload);
    if(result){setNotice('Identifier created. Download its QR code and test the public passport link.');formElement.reset();setBatchReference('');setIdentifierScope('product');await openPassport(value(selected,'id'));router.refresh();}
  }

  const currentVersion = selected && Array.isArray(selected.versions) ? (selected.versions as Row[])[0] : null;
  const selectedIdentifiers = selected && Array.isArray(selected.identifiers) ? selected.identifiers as Row[] : [];

  return <section className="workspace-section ft-passports">
    <span className="workspace-eyebrow">DIGITAL PRODUCT IDENTITY · PASSPORT STUDIO</span>
    <h1>Product passport studio</h1>
    <p>Turn product, material and supplier records into a structured customer-facing digital identity. Control what is shared, review each version and publish when it is ready.</p><a className="ft-passport-sample-link" href="/passport-demo" target="_blank" rel="noreferrer"><ExternalLink size={14}/> View sample passport</a><div className="ft-passport-overview"><article><QrCode/><span><small>Passport records</small><strong>{passports.length.toString().padStart(2,"0")}</strong><em>Across your portfolio</em></span></article><article><BadgeCheck/><span><small>Active identifiers</small><strong>{identifiers.filter(item=>value(item,"status")==="active").length.toString().padStart(2,"0")}</strong><em>Product and batch links</em></span></article><article><CircleAlert/><span><small>Awaiting publication</small><strong>{passports.filter(item=>value(item,"status")!=="published").length.toString().padStart(2,"0")}</strong><em>Drafts and review stages</em></span></article><article><Globe2/><span><small>Public experience</small><strong>Live-ready</strong><em>QR-linked information</em></span></article></div><div className="ft-passport-create-heading"><div><span>START A NEW IDENTITY</span><h2>Create a product passport</h2><p>Start with an existing product record. Your source records remain unchanged.</p></div><div className="ft-passport-art"><Package size={28}/><QrCode size={25}/></div></div>
    <form className="record-form workflow-form ft-passport-create-form" onSubmit={createPassport}>
      <label>Product *<select name="productId" required defaultValue=""><option value="" disabled>Select a product</option>{products.map(item=><option key={value(item,'id')} value={value(item,'id')}>{value(item,'name')} · {value(item,'productCode') || 'No product code'}</option>)}</select></label>
      <label>Passport schema<input value="textile-apparel-v1" readOnly aria-label="Passport schema version"/></label>
      <button disabled={busy || products.length===0}>{busy?'Creating…':'Create passport draft'}</button>
    </form>
    <div className="ft-passport-lifecycle"><div><b>01</b><span><strong>Choose source data</strong><small>Select an existing product and public fields</small></span></div><div><b>02</b><span><strong>Version snapshot</strong><small>Freeze the selected public information</small></span></div><div><b>03</b><span><strong>Approve & publish</strong><small>Review before making the passport public</small></span></div><div><b>04</b><span><strong>Issue QR identity</strong><small>Generate product or batch identifiers</small></span></div></div>
    {error?<p className="record-error" role="alert">{error}</p>:null}
    {notice?<p className="record-notice" role="status">{notice}</p>:null}
    <div className="ft-passport-register-heading"><div><span>YOUR DIGITAL PRODUCT PORTFOLIO</span><h2>Passport register <em>{passports.length}</em></h2><p>Manage the lifecycle, latest version and public status of each product identity.</p></div></div>
    {passports.length?<div className="ft-passport-card-grid">{passports.map(item=><article className="record-card ft-passport-record-card" key={value(item,'id')}><div><strong>{value(item,'productName')}</strong><span>{value(item,'schemaVersion')} · Updated {value(item,'updatedAt') ? new Date(value(item,'updatedAt')).toLocaleString() : '—'}</span><small>Status: {value(item,'status').replaceAll('_',' ')}</small></div><button type="button" className="secondary-button" disabled={busy} onClick={()=>openPassport(value(item,'id'))}>Manage passport</button></article>)}</div>:<p className="records-empty">No passport drafts yet. Create one for a product above.</p>}

    {selected?<section className="workflow-panel ft-passport-workflow">
      <div className="workflow-panel-heading"><div><span className="workspace-eyebrow">PASSPORT WORKFLOW</span><h2>{value(selected,'productName')}</h2><p>{value(selected,'schemaVersion')} · {value(selected,'status').replaceAll('_',' ')}</p></div><button type="button" className="secondary-button" onClick={()=>setSelected(null)}>Close</button></div>
      <h3>1. Choose public fields</h3>
      <p>Only selected, allowlisted product and material fields are copied into the immutable public snapshot.</p>
      <div className="workflow-checks">{fields.map(([key,title])=><label key={key}><input type="checkbox" checked={selectedFields.includes(key)} onChange={event=>setSelectedFields(current=>event.target.checked?[...current,key]:current.filter(item=>item!==key))}/>{title}</label>)}</div>
      <button type="button" disabled={busy} onClick={createVersion}>Create new draft version</button>

      <h3>2. Review, approve and publish</h3>
      {Array.isArray(selected.versions) && (selected.versions as Row[]).length ? <div className="record-list">{(selected.versions as Row[]).map(version=>{
        const approved=Boolean(value(version,'approvedAt'));
        const published=Boolean(value(version,'publishedAt')) && !value(version,'unpublishedAt');
        const snapshot=(version.publicSnapshot||{}) as Row;
        return <article className="record-card record-card-block" key={value(version,'id')}>
          <div><strong>Version {value(version,'versionNumber')}</strong><span>SHA-256 · {value(version,'contentSha256')}</span><small>{approved?'Approved':'Awaiting approval'} · {published?'Published':value(version,'unpublishedAt')?'Unpublished':'Not published'}</small></div>
          <details className="workflow-preview"><summary>Preview exact public snapshot</summary><pre className="workflow-code">{JSON.stringify(snapshot,null,2)}</pre></details>
          <div className="workflow-actions">
            {!approved?<button type="button" disabled={busy} onClick={()=>versionAction(version,'approve')}>Approve version</button>:null}
            {approved && !published && !value(version,'unpublishedAt')?<button type="button" disabled={busy} onClick={()=>versionAction(version,'publish')}>Publish version</button>:null}
            {published?<button type="button" className="secondary-button" disabled={busy} onClick={()=>versionAction(version,'unpublish')}>Unpublish</button>:null}
          </div>
        </article>;
      })}</div>:<p className="records-empty">No version exists yet. Choose the fields and create the first draft version.</p>}

      <h3>3. Issue product or batch identifiers</h3>
      {currentVersion && value(currentVersion,'publishedAt') && !value(currentVersion,'unpublishedAt') ? <form className="record-form workflow-form" onSubmit={createIdentifier}>
        <label>Identifier scope<select name="scope" value={identifierScope} onChange={event=>{const next=event.target.value as 'product'|'batch';setIdentifierScope(next);if(next==='product')setBatchReference('');}}><option value="product">Product / style</option><option value="batch">Batch / lot</option></select></label>
        <label>Batch reference (required for batch)<input name="batchReference" value={batchReference} onChange={event=>setBatchReference(event.target.value)} maxLength={120} required={identifierScope==='batch'} disabled={identifierScope!=='batch'} placeholder={identifierScope==='batch'?'LOT-2026-001':'Only needed for batch identifiers'}/></label>
        <button disabled={busy}>Generate identifier & QR</button>
      </form>:<p className="workflow-disclaimer">Publish an approved version before issuing identifiers. Existing identifiers will resolve to the latest published version.</p>}
      {selectedIdentifiers.length?<div className="record-list">{selectedIdentifiers.map(identifier=><article className="record-card" key={value(identifier,'id')}><div><strong>{value(identifier,'scope')==='batch'?'Batch '+value(identifier,'batchReference'):'Product identifier'}</strong><span>{value(identifier,'id')}</span><small>{value(identifier,'status')}</small></div><a href={`/api/workspaces/${workspaceId}/identifiers/${value(identifier,'id')}/qr.svg`} download>Download QR (SVG)</a><a href={`/p/${value(identifier,'token')}`} target="_blank" rel="noreferrer">Open public passport</a></article>)}</div>:<p className="records-empty">No identifiers have been issued for this passport.</p>}
    </section>:null}
    <h2 className="records-subtitle">All issued identifiers ({identifiers.length})</h2>
    {identifiers.length?<div className="record-list">{identifiers.map(item=><article className="record-card" key={value(item,'id')}><div><strong>{value(item,'productName')}</strong><span>{value(item,'scope')==='batch'?'Batch '+value(item,'batchReference'):'Product identifier'} · {value(item,'status')}</span></div><a href={`/api/workspaces/${workspaceId}/identifiers/${value(item,'id')}/qr.svg`} download>Download QR</a><a href={`/p/${value(item,'token')}`} target="_blank" rel="noreferrer">Public page</a></article>)}</div>:<p className="records-empty">No product or batch identifiers yet.</p>}
    <p className="workflow-disclaimer">Published snapshots are immutable. Publishing a newer version updates active identifiers to the newer snapshot. Unpublishing disables public resolution for the passport's identifiers. No compliance or independent-verification claim is made.</p>
  </section>;
}
