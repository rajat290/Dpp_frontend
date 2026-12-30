'use client';

import { FormEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Boxes, Building2, CheckCircle2, ChevronDown, CircleAlert, FileCheck2, FileText, GitBranch, Layers3, MapPin, Package, Plus, Search, ShieldCheck, Sparkles, X } from '@/components/ui/icons';

type Row = Record<string, unknown>;
type Props = { workspaceId: string; links: Row[]; products: Row[]; materials: Row[]; suppliers: Row[]; documents: Row[] };
const value = (row: Row, key: string) => row[key] == null ? '' : String(row[key]);
const human = (raw: string) => raw.replaceAll('_',' ').replace(/\b\w/g, c => c.toUpperCase());
const statusTone = (status: string) => ['evidence_supported','reviewed','accepted'].includes(status) ? 'verified' : status === 'needs_clarification' ? 'attention' : status === 'unknown' ? 'muted' : 'reported';

export function TraceabilityWorkspace({ workspaceId, links, products, materials, suppliers, documents }: Props) {
  const router = useRouter();
  const [selectedId,setSelectedId] = useState(value(products[0] || {},'id'));
  const [selectedNode,setSelectedNode] = useState<{kind:string; id:string; label:string} | null>(null);
  const [showCreate,setShowCreate] = useState(false);
  const [query,setQuery] = useState('');
  const [busy,setBusy] = useState(false);
  const [error,setError] = useState('');
  const [notice,setNotice] = useState('');
  const api = '/api/workspaces/' + workspaceId;
  const selectedProduct = products.find(item => value(item,'id') === selectedId) || products[0] || {};
  const productLinks = useMemo(() => links.filter(link => value(link,'product_id') === selectedId || value(link,'productId') === selectedId),[links,selectedId]);
  const components = Array.isArray(selectedProduct.components) ? selectedProduct.components as Row[] : [];
  const productMaterials = materials.filter(material => components.some(component => value(component,'material_id') === value(material,'id') || value(component,'materialId') === value(material,'id')) || productLinks.some(link => value(link,'material_id') === value(material,'id')));
  const linkedSupplierIds = new Set(productLinks.map(link => value(link,'supplier_relationship_id')).filter(Boolean));
  const productSuppliers = suppliers.filter(supplier => linkedSupplierIds.has(value(supplier,'id')));
  const evidenceIds = new Set(productLinks.flatMap(link => Array.isArray(link.evidence) ? (link.evidence as Row[]).map(item => value(item,'documentId')) : []));
  const productEvidence = documents.filter(doc => evidenceIds.has(value(doc,'id')));
  const gaps = productLinks.filter(link => !Array.isArray(link.evidence) || !(link.evidence as Row[]).length || !['reviewed','evidence_supported'].includes(value(link,'status')));
  const completeness = productLinks.length ? Math.round(((productLinks.length-gaps.length)/productLinks.length)*100) : 0;
  const filteredLinks = productLinks.filter(link => [value(link,'relationship_type'),value(link,'production_stage'),value(link,'material_name'),value(link,'supplier_name'),value(link,'source')].join(' ').toLowerCase().includes(query.toLowerCase()));

  async function create(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const fields: Row = {};
    for (const key of ['productId','materialId','supplierRelationshipId','productionStage','relationshipType','source','status','evidenceDocumentId']) {
      const raw = String(form.get(key) ?? '').trim();
      if (raw) fields[key] = raw;
    }
    if (!fields.productId) fields.productId = selectedId;
    if ([fields.productId,fields.materialId,fields.supplierRelationshipId].filter(Boolean).length < 2) {
      setError('Choose at least two records to connect.'); return;
    }
    if (fields.status === 'evidence_supported' && !fields.evidenceDocumentId) {
      setError('Choose an accepted evidence document for an evidence-supported relationship.'); return;
    }
    setBusy(true); setError(''); setNotice('');
    try {
      const response = await fetch(api + '/traceability-links',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(fields)});
      const result = await response.json().catch(()=>({}));
      if (!response.ok) throw new Error(result?.error?.message || 'The traceability relationship could not be saved.');
      setNotice('Traceability relationship saved.');
      formElement.reset(); setShowCreate(false); router.refresh();
    } catch (cause) { setError(cause instanceof Error ? cause.message : 'Something went wrong.'); }
    finally { setBusy(false); }
  }

  const nodeDetails = selectedNode ? (
    selectedNode.kind === 'product' ? selectedProduct :
    selectedNode.kind === 'material' ? materials.find(item => value(item,'id') === selectedNode.id) :
    selectedNode.kind === 'supplier' ? suppliers.find(item => value(item,'id') === selectedNode.id) :
    documents.find(item => value(item,'id') === selectedNode.id)
  ) as Row | undefined : undefined;

  return <section className="workspace-section ft-traceability">
    <div className="ft-trace-heading">
      <div><span className="workspace-eyebrow">PRODUCT INTELLIGENCE / SUPPLY-CHAIN PROVENANCE</span><h1>Traceability workspace</h1><p>Explore the relationships behind each product, from material inputs to supplier contributions and supporting evidence.</p></div>
      <div className="ft-trace-actions"><label className="ft-trace-product-select"><span>PRODUCT</span><select value={selectedId} onChange={event=>{setSelectedId(event.target.value);setSelectedNode(null);}} aria-label="Select product">{products.map(item=><option key={value(item,'id')} value={value(item,'id')}>{value(item,'name')} · {value(item,'productCode') || value(item,'sku') || 'Product'}</option>)}</select><ChevronDown size={14}/></label><button type="button" className="ft-trace-primary" onClick={()=>setShowCreate(v=>!v)}><Plus size={15}/>{showCreate?'Close':'Add relationship'}</button></div>
    </div>

    {products.length ? <>
      <div className="ft-trace-product-bar">
        <div className="ft-trace-product-visual"><Package size={42}/><span>PRODUCT</span></div>
        <div className="ft-trace-product-identity"><span>PRODUCT / {value(selectedProduct,'category') || 'APPAREL'}</span><h2>{value(selectedProduct,'name') || 'Product record'}</h2><p>{value(selectedProduct,'productCode') || value(selectedProduct,'sku') || 'Product identifier not assigned'} <i/> {value(selectedProduct,'styleNumber') || 'Style not recorded'}</p></div>
        <div className="ft-trace-product-stat"><span>Material inputs</span><strong>{productMaterials.length}</strong></div>
        <div className="ft-trace-product-stat"><span>Linked suppliers</span><strong>{productSuppliers.length}</strong></div>
        <div className="ft-trace-product-stat"><span>Relationships</span><strong>{productLinks.length}</strong></div>
        <div className="ft-trace-product-state"><span>TRACEABILITY COVERAGE</span><strong>{completeness}%</strong><div><i style={{width:completeness+'%'}}/></div><small>{gaps.length} relationship(s) need review</small></div>
      </div>

      <div className="ft-trace-workbench">
        <section className="ft-trace-network-panel">
          <div className="ft-trace-panel-head"><div><span>SUPPLY-CHAIN MAP</span><h2>Product lineage</h2><p>Connected records and reported relationships for the selected product</p></div><div className="ft-trace-map-legend"><span><i className="product-dot"/> Product</span><span><i className="material-dot"/> Material</span><span><i className="supplier-dot"/> Supplier</span></div></div>
          <div className="ft-trace-network">
            <div className="ft-trace-lane"><div className="ft-trace-lane-label"><Package size={14}/> FINISHED PRODUCT</div><button type="button" className={'ft-trace-node product '+(selectedNode?.kind==='product'?'selected':'')} onClick={()=>setSelectedNode({kind:'product',id:selectedId,label:value(selectedProduct,'name')})}><span className="ft-trace-node-icon"><Package size={19}/></span><span><b>{value(selectedProduct,'name')}</b><small>{value(selectedProduct,'productCode') || value(selectedProduct,'sku') || 'Identifier pending'}</small></span><em>Product</em></button></div>
            <div className="ft-trace-connector"><span/><small>{productMaterials.length ? productMaterials.length+' material connection(s)' : 'No material connections recorded'}</small></div>
            <div className="ft-trace-lane"><div className="ft-trace-lane-label"><Layers3 size={14}/> MATERIAL INPUTS</div>{productMaterials.length ? <div className="ft-trace-node-list">{productMaterials.map(material=>{const component=components.find(item=>value(item,'material_id')===value(material,'id')||value(item,'materialId')===value(material,'id'));return <button type="button" key={value(material,'id')} className={'ft-trace-node material '+(selectedNode?.id===value(material,'id')?'selected':'')} onClick={()=>setSelectedNode({kind:'material',id:value(material,'id'),label:value(material,'name')})}><span className="ft-trace-node-icon"><Boxes size={18}/></span><span><b>{value(material,'name')}</b><small>{value(material,'materialType') || value(material,'material_type') || value(material,'category') || 'Material'}{component && value(component,'composition_percent') ? ' · '+value(component,'composition_percent')+'%' : ''}</small></span><em>{human(value(material,'reviewStatus') || value(material,'review_status') || 'not reviewed')}</em></button>})}</div> : <div className="ft-trace-empty-node"><Boxes size={18}/><span><b>No material inputs linked</b><small>Add product composition or a traceability relationship to build this lineage.</small></span></div>}</div>
            <div className="ft-trace-connector"><span/><small>{productSuppliers.length ? productSuppliers.length+' supplier connection(s)' : 'Supplier connections appear when recorded'}</small></div>
            <div className="ft-trace-lane"><div className="ft-trace-lane-label"><Building2 size={14}/> SUPPLIER NETWORK</div>{productSuppliers.length ? <div className="ft-trace-node-list">{productSuppliers.map(supplier=><button type="button" key={value(supplier,'id')} className={'ft-trace-node supplier '+(selectedNode?.id===value(supplier,'id')?'selected':'')} onClick={()=>setSelectedNode({kind:'supplier',id:value(supplier,'id'),label:value(supplier,'displayName')})}><span className="ft-trace-node-icon"><Building2 size={18}/></span><span><b>{value(supplier,'displayName')}</b><small>{value(supplier,'supplierType') || value(supplier,'category') || 'Supply-chain partner'}</small></span><em>{human(value(supplier,'status') || 'active')}</em></button>)}</div> : <div className="ft-trace-empty-node"><Building2 size={18}/><span><b>No suppliers linked to this product</b><small>Supplier relationships must be recorded before they appear here.</small></span></div>}</div>
          </div>
          <div className="ft-trace-network-foot"><span><ShieldCheck size={14}/> Only recorded relationships are drawn. Missing connections are not inferred.</span><span>{productLinks.length} relationship records</span></div>
        </section>

        <aside className="ft-trace-side">
          <section className="ft-trace-side-card ft-trace-alignment"><div className="ft-trace-side-title"><div><span>DATA QUALITY</span><h2>Traceability review</h2></div><span className={'ft-trace-score '+(gaps.length?'attention':'verified')}>{completeness}%</span></div><div className="ft-trace-progress"><i style={{width:completeness+'%'}}/></div><ul><li><CheckCircle2 size={15}/> Product identity <b>{value(selectedProduct,'productCode')||value(selectedProduct,'sku')?'Recorded':'Incomplete'}</b></li><li><CheckCircle2 size={15}/> Material relationships <b>{productMaterials.length?'Linked':'Missing'}</b></li><li><CheckCircle2 size={15}/> Supplier relationships <b>{productSuppliers.length?'Linked':'Missing'}</b></li><li><FileCheck2 size={15}/> Supporting evidence <b>{productEvidence.length?'Linked':'Missing'}</b></li></ul><p>Coverage is a record-completeness indicator, not a certification or regulatory compliance verdict.</p></section>
          <section className="ft-trace-side-card"><div className="ft-trace-side-title"><div><span>SUPPORTING RECORDS</span><h2>Evidence linked</h2></div><span className="ft-trace-count">{productEvidence.length}</span></div>{productEvidence.length ? productEvidence.map(doc=><button type="button" className="ft-trace-evidence" key={value(doc,'id')} onClick={()=>setSelectedNode({kind:'document',id:value(doc,'id'),label:value(doc,'name')})}><FileText size={17}/><span><b>{value(doc,'name')}</b><small>{value(doc,'documentType') || value(doc,'document_type')} · {human(value(doc,'reviewStatus') || value(doc,'review_status') || 'status not recorded')}</small></span></button>) : <p className="ft-trace-muted">No evidence documents are linked to this product's traceability relationships.</p>}</section>
          <section className="ft-trace-side-card"><div className="ft-trace-side-title"><div><span>INSPECTOR</span><h2>{selectedNode ? selectedNode.label : 'Record details'}</h2></div><button type="button" className="ft-trace-icon-button" onClick={()=>setSelectedNode(null)} aria-label="Clear selected record"><X size={14}/></button></div>{selectedNode && nodeDetails ? <div className="ft-trace-inspector"><span>{selectedNode.kind.toUpperCase()}</span>{Object.entries(nodeDetails).filter(([key,val])=>!['components','evidence','id'].includes(key)&&val!==null&&val!==undefined&&typeof val!=='object').slice(0,7).map(([key,val])=><p key={key}><small>{human(key.replaceAll('_',' '))}</small><b>{String(val)}</b></p>)}</div> : <p className="ft-trace-muted">Select a product, material, supplier or evidence item in the map to inspect its recorded details.</p>}</section>
        </aside>
      </div>

      {showCreate ? <section className="ft-trace-create-panel"><div className="ft-trace-create-head"><div><span>TRACEABILITY DATA</span><h2>Create a relationship</h2><p>Connect existing workspace records. Evidence-supported relationships require accepted, reviewed and unexpired evidence.</p></div><button type="button" className="ft-trace-icon-button" onClick={()=>setShowCreate(false)} aria-label="Close relationship form"><X size={16}/></button></div><form className="ft-trace-create-form" onSubmit={create}>
        <label>Product<select name="productId" defaultValue={selectedId} required>{products.map(item=><option key={value(item,'id')} value={value(item,'id')}>{value(item,'name')}</option>)}</select></label>
        <label>Material<select name="materialId" defaultValue=""><option value="">Not selected</option>{materials.map(item=><option key={value(item,'id')} value={value(item,'id')}>{value(item,'name')}</option>)}</select></label>
        <label>Supplier<select name="supplierRelationshipId" defaultValue=""><option value="">Not selected</option>{suppliers.map(item=><option key={value(item,'id')} value={value(item,'id')}>{value(item,'displayName')}</option>)}</select></label>
        <label>Relationship type<input name="relationshipType" required minLength={2} maxLength={120} placeholder="e.g. material sourcing"/></label>
        <label>Production stage<input name="productionStage" maxLength={120} placeholder="Fibre / spinning / dyeing"/></label>
        <label>Information source<input name="source" maxLength={240} defaultValue="customer-provided" placeholder="Supplier declaration"/></label>
        <label>Review state<select name="status" defaultValue="reported"><option value="unknown">Unknown</option><option value="reported">Reported</option><option value="customer_provided">Customer provided</option><option value="reviewed">Reviewed</option><option value="evidence_supported">Evidence supported</option><option value="needs_clarification">Needs clarification</option></select></label>
        <label>Accepted evidence document<select name="evidenceDocumentId" defaultValue=""><option value="">No evidence linked</option>{documents.filter(item=>value(item,'status')==='accepted' && value(item,'reviewStatus')==='reviewed').map(item=><option key={value(item,'id')} value={value(item,'id')}>{value(item,'name')} · {value(item,'documentType')}</option>)}</select></label>
        <div className="ft-trace-form-footer"><span>At least two records must be connected.</span><button type="submit" disabled={busy}>{busy?'Saving…':'Save relationship'}</button></div>
      </form></section> : null}
      {error ? <p className="record-error" role="alert">{error}</p> : null}{notice ? <p className="record-notice" role="status">{notice}</p> : null}

      <section className="ft-trace-register"><div className="ft-trace-register-head"><div><span>RELATIONSHIP REGISTER</span><h2>Recorded product relationships</h2><p>Review each connection, its source and the evidence attached to it.</p></div><label><Search size={15}/><input value={query} onChange={event=>setQuery(event.target.value)} placeholder="Search stage, supplier or material"/></label></div>
        <div className="ft-trace-table-wrap"><table><thead><tr><th>CONNECTED RECORDS</th><th>PRODUCTION STAGE</th><th>INFORMATION SOURCE</th><th>REVIEW STATE</th><th>EVIDENCE</th></tr></thead><tbody>{filteredLinks.map(link=>{const evidence=Array.isArray(link.evidence)?link.evidence as Row[]:[];return <tr key={value(link,'id')}><td><b>{[value(link,'material_name'),value(link,'supplier_name')].filter(Boolean).join(' / ') || 'Product relationship'}</b><small>{value(link,'relationship_type') || 'Relationship'}</small></td><td>{value(link,'production_stage') || 'Not specified'}</td><td>{value(link,'source') || 'Not recorded'}</td><td><span className={'ft-trace-status '+statusTone(value(link,'status'))}>{human(value(link,'status') || 'unknown')}</span></td><td>{evidence.length ? evidence.map(item=>value(item,'name')).join(', ') : 'No evidence linked'}</td></tr>})}</tbody></table>{!filteredLinks.length?<div className="ft-trace-table-empty">{productLinks.length?'No relationships match this search.':'No relationship records for this product yet.'}</div>:null}</div>
      </section>
    </> : <div className="ft-trace-no-products"><Package size={28}/><h2>No products available</h2><p>Create a product first. Product traceability starts with an identifiable product record.</p></div>}
  </section>;
}
