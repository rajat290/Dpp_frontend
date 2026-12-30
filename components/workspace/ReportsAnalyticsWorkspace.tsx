'use client';

import { useMemo, useState } from 'react';
import { Activity, AlertTriangle, ArrowDownToLine, Boxes, Building2, CheckCircle2, ClipboardList, FileCheck2, GitBranch, Package, QrCode, RefreshCw } from '@/components/ui/icons';
import type { AppIcon as LucideIcon } from '@/components/ui/icons';

type Row = Record<string, unknown>;
type Analytics = { periodDays:number; generatedAt:string; summary:Row; products:Row[]; suppliers:Row[]; evidence:Row[]; traceability:Row[]; trends:Row[]; definitions:Record<string,string> };
type Props = { workspaceId:string; initialData:Analytics; demo?:boolean };
const number=(v:unknown)=>Number(v??0);
const fmt=(v:unknown)=>number(v).toLocaleString();
const pct=(a:number,b:number)=>b?Math.round(a/b*100):0;
const label=(v:unknown)=>String(v??'—');
const csvCell=(v:unknown)=>'"'+String(v??'').replaceAll('"','""')+'"';

export function ReportsAnalyticsWorkspace({workspaceId,initialData,demo=false}:Props){
 const [data,setData]=useState(initialData);
 const [days,setDays]=useState(String(initialData.periodDays||90));
 const [productSearch,setProductSearch]=useState('');
 const [supplierSearch,setSupplierSearch]=useState('');
 const [busy,setBusy]=useState(false);
 const [error,setError]=useState('');
 const [activeReport,setActiveReport]=useState('portfolio');
 const summary=data.summary||{};
 const products=useMemo(()=>data.products.filter(r=>[r.name,r.productCode,r.status].map(label).join(' ').toLowerCase().includes(productSearch.toLowerCase())),[data.products,productSearch]);
 const suppliers=useMemo(()=>data.suppliers.filter(r=>[r.supplierName,r.status].map(label).join(' ').toLowerCase().includes(supplierSearch.toLowerCase())),[data.suppliers,supplierSearch]);
 const maxTrend=Math.max(1,...data.trends.flatMap(r=>[number(r.products),number(r.submissions),number(r.publications)]));
 async function changePeriod(value:string){
  setDays(value);setError('');
  if(demo){const months=Math.max(2,Math.ceil(Number(value)/30)+1);setData({...data,periodDays:Number(value),trends:initialData.trends.slice(-months)});return;}
  setBusy(true);
  try{const response=await fetch('/api/workspaces/'+workspaceId+'/reports/analytics?days='+value,{cache:'no-store'});const result=await response.json();if(!response.ok)throw new Error(result?.error?.message||'Could not refresh analytics.');setData(result);}
  catch(e){setError(e instanceof Error?e.message:'Could not refresh analytics.');}
  finally{setBusy(false);}
 }
 function exportCsv(){
  const lines=['Section,Metric,Value',
   ...Object.entries(summary).map(([k,v])=>['Portfolio',k,v].map(csvCell).join(',')),
   ...products.map(r=>['Product readiness',label(r.name)+' ('+label(r.productCode)+')',label(r.status),fmt(r.materialComponents),fmt(r.linkedSuppliers),fmt(r.traceabilityLinks),fmt(r.reviewedLinks),r.hasMinimumReviewedCoverage?'Yes':'No'].map(csvCell).join(',')),
   ...suppliers.map(r=>['Supplier performance',label(r.supplierName),label(r.status),fmt(r.totalRequests),fmt(r.respondedRequests),fmt(r.acceptedRequests),fmt(r.overdueRequests),label(r.lastSubmissionAt)].map(csvCell).join(',')),
   ...data.evidence.map(r=>['Evidence',label(r.status),fmt(r.count)].map(csvCell).join(',')),
   ...data.traceability.map(r=>['Traceability',label(r.status),fmt(r.count)].map(csvCell).join(',')),
   ...data.trends.map(r=>['Monthly trend',label(r.label),fmt(r.products),fmt(r.submissions),fmt(r.publications)].map(csvCell).join(','))];
  const blob=new Blob([lines.join('\r\n')],{type:'text/csv;charset=utf-8;'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='fibratrace-analytics-'+days+'d.csv';a.click();URL.revokeObjectURL(url);
 }
 const tabs=[['portfolio','Portfolio readiness'],['suppliers','Supplier performance'],['evidence','Evidence & traceability']];
 return <div className="ft-reports">
  <header className="ft-reports-heading"><div><span className="ft-reports-kicker">OPERATIONS INTELLIGENCE / REPORTING</span><h1>Reports & analytics</h1><p>Understand portfolio readiness, supplier responses and the quality of recorded product data.</p></div><div className="ft-reports-controls"><label><span>ACTIVITY WINDOW</span><select value={days} onChange={e=>changePeriod(e.target.value)} disabled={busy}><option value="30">Last 30 days</option><option value="90">Last 90 days</option><option value="180">Last 6 months</option><option value="365">Last 12 months</option></select></label><button onClick={exportCsv} className="ft-reports-export"><ArrowDownToLine size={16}/> Export CSV</button></div></header>
  {error?<div className="ft-reports-alert"><AlertTriangle size={16}/>{error}</div>:null}
  <div className="ft-reports-source"><span><Activity size={15}/> Workspace-derived reporting</span><span>Generated {new Date(data.generatedAt).toLocaleString()}</span><span>{busy?<><RefreshCw size={13}/> Refreshing…</>:'Window applies to activity trends; portfolio and workflow figures are current snapshots'}</span></div>
  <section className="ft-report-kpis">
   <Kpi icon={Package} label="Products tracked" value={fmt(summary.totalProducts)} detail={fmt(summary.activeProducts)+' active records'}/>
   <Kpi icon={Building2} label="Supplier relationships" value={fmt(summary.totalSuppliers)} detail={fmt(summary.contributingSuppliers)+' with submitted / reviewed activity'}/>
   <Kpi icon={FileCheck2} label="Reviewed documents" value={fmt(summary.reviewedDocuments)} detail={fmt(summary.totalDocuments)+' total evidence records'}/>
   <Kpi icon={QrCode} label="Published passports" value={fmt(summary.publishedPassports)} detail={fmt(summary.inProgressPassports)+' in progress'}/>
   <Kpi icon={ClipboardList} label="Open data requests" value={fmt(summary.openRequests)} detail={fmt(summary.overdueRequests)+' overdue'}/>
   <Kpi icon={GitBranch} label="Reviewed traceability" value={fmt(summary.reviewedTraceabilityLinks)} detail={fmt(summary.traceabilityLinks)+' total recorded links'}/>
  </section>
  <section className="ft-report-trend-grid">
   <article className="ft-report-panel ft-report-trend"><div className="ft-report-panel-head"><div><span>ACTIVITY OVER TIME</span><h2>Operational activity</h2><p>New product records, supplier submissions and passport publications by month</p></div><span className="ft-report-period">{days==='180'?'6 MONTHS':days==='365'?'12 MONTHS':days+' DAYS'}</span></div>
    <div className="ft-trend-legend"><span><i className="products"/>Products</span><span><i className="submissions"/>Submissions</span><span><i className="publications"/>Publications</span></div>
    <div className="ft-trend-chart" role="img" aria-label="Monthly products, supplier submissions and passport publications">
     {data.trends.map((r,i)=><div className="ft-trend-column" key={String(r.label)+i}><div className="ft-trend-bars"><i className="products" style={{height:(number(r.products)/maxTrend*100)+'%'}}/><i className="submissions" style={{height:(number(r.submissions)/maxTrend*100)+'%'}}/><i className="publications" style={{height:(number(r.publications)/maxTrend*100)+'%'}}/></div><span>{label(r.label)}</span></div>)}
    </div>
    <div className="ft-report-chart-foot">Counts are grouped by record creation, submission and publication timestamps respectively.</div>
   </article>
   <article className="ft-report-panel ft-report-coverage"><div className="ft-report-panel-head"><div><span>DATA QUALITY INDICATOR</span><h2>Minimum reviewed coverage</h2><p>Products with identity, material and reviewed traceability records</p></div></div>
    <div className="ft-coverage-score"><strong>{pct(number(summary.productsWithReviewedCoverage),number(summary.totalProducts))}%</strong><span>{fmt(summary.productsWithReviewedCoverage)} of {fmt(summary.totalProducts)} products</span></div>
    <div className="ft-coverage-track"><i style={{width:pct(number(summary.productsWithReviewedCoverage),number(summary.totalProducts))+'%'}}/></div>
    <div className="ft-coverage-breakdown"><div><span>Product identity present</span><b>{fmt(products.filter(p=>p.hasProductCode).length)}</b></div><div><span>At least one material component</span><b>{fmt(products.filter(p=>number(p.materialComponents)>0).length)}</b></div><div><span>Reviewed traceability link</span><b>{fmt(products.filter(p=>number(p.reviewedLinks)>0).length)}</b></div></div>
    <p className="ft-report-caveat">Operational completeness only. This is not a legal compliance, certification or sustainability score.</p>
   </article>
  </section>
  <nav className="ft-report-tabs" aria-label="Analytics reports">{tabs.map(([id,name])=><button key={id} className={activeReport===id?'active':''} onClick={()=>setActiveReport(id)}>{name}</button>)}</nav>
  {activeReport==='portfolio'?<section className="ft-report-panel"><div className="ft-report-panel-head ft-report-table-head"><div><span>PRODUCT-LEVEL DETAIL</span><h2>Passport preparation readiness</h2><p>Find missing prerequisites before preparing a passport version.</p></div><label className="ft-report-search"><input value={productSearch} onChange={e=>setProductSearch(e.target.value)} placeholder="Search products or SKU"/></label></div><div className="ft-report-table-wrap"><table className="ft-report-table"><thead><tr><th>PRODUCT</th><th>STATUS</th><th>MATERIALS</th><th>SUPPLIERS</th><th>TRACEABILITY</th><th>READINESS CHECK</th></tr></thead><tbody>{products.map((r,i)=><tr key={label(r.id)||i}><td><b>{label(r.name)}</b><small>{label(r.productCode)}</small></td><td><span className="ft-report-status">{label(r.status).replaceAll('_',' ')}</span></td><td>{fmt(r.materialComponents)}</td><td>{fmt(r.linkedSuppliers)}</td><td>{fmt(r.reviewedLinks)} / {fmt(r.traceabilityLinks)} reviewed</td><td>{r.hasMinimumReviewedCoverage?<span className="ft-report-good"><CheckCircle2 size={14}/> Minimum met</span>:<span className="ft-report-gap"><AlertTriangle size={14}/> {productGap(r)}</span>}</td></tr>)}</tbody></table>{!products.length?<div className="ft-report-empty">No products match this search.</div>:null}</div><div className="ft-report-table-foot">Showing up to 100 active product records from this workspace.</div></section>:null}
  {activeReport==='suppliers'?<section className="ft-report-panel"><div className="ft-report-panel-head ft-report-table-head"><div><span>SUPPLIER CONTRIBUTION</span><h2>Request response performance</h2><p>Current request statuses, accepted requests and overdue follow-ups by supplier.</p></div><label className="ft-report-search"><input value={supplierSearch} onChange={e=>setSupplierSearch(e.target.value)} placeholder="Search suppliers"/></label></div><div className="ft-report-table-wrap"><table className="ft-report-table"><thead><tr><th>SUPPLIER</th><th>RELATIONSHIP</th><th>REQUESTS</th><th>RESPONDED</th><th>ACCEPTED</th><th>OVERDUE</th><th>LAST SUBMISSION</th></tr></thead><tbody>{suppliers.map((r,i)=><tr key={label(r.id)||i}><td><b>{label(r.supplierName)}</b></td><td>{label(r.status).replaceAll('_',' ')}</td><td>{fmt(r.totalRequests)}</td><td>{fmt(r.respondedRequests)} <small>({pct(number(r.respondedRequests),number(r.totalRequests))}%)</small></td><td>{fmt(r.acceptedRequests)}</td><td>{number(r.overdueRequests)>0?<span className="ft-report-gap">{fmt(r.overdueRequests)}</span>:<span className="ft-report-good">0</span>}</td><td>{r.lastSubmissionAt?new Date(String(r.lastSubmissionAt)).toLocaleDateString():'—'}</td></tr>)}</tbody></table>{!suppliers.length?<div className="ft-report-empty">No suppliers match this search.</div>:null}</div><div className="ft-report-table-foot">Response rate is based on current request status, not a historical SLA calculation.</div></section>:null}
  {activeReport==='evidence'?<section className="ft-evidence-analytics">
   <div className="ft-evidence-summary">
    <article className="ft-evidence-stat"><span className="ft-evidence-stat-icon evidence"><FileCheck2 size={18}/></span><div><small>Evidence records</small><strong>{fmt(summary.totalDocuments)}</strong><span>{fmt(summary.reviewedDocuments)} reviewed</span></div></article>
    <article className="ft-evidence-stat"><span className="ft-evidence-stat-icon trace"><GitBranch size={18}/></span><div><small>Traceability links</small><strong>{fmt(summary.traceabilityLinks)}</strong><span>{fmt(summary.reviewedTraceabilityLinks)} reviewed</span></div></article>
    <article className="ft-evidence-stat"><span className="ft-evidence-stat-icon pending"><ClipboardList size={18}/></span><div><small>Awaiting document review</small><strong>{fmt(Math.max(0,number(summary.totalDocuments)-number(summary.reviewedDocuments)))}</strong><span>Based on current workflow totals</span></div></article>
    <article className="ft-evidence-stat"><span className="ft-evidence-stat-icon coverage"><CheckCircle2 size={18}/></span><div><small>Reviewed link coverage</small><strong>{pct(number(summary.reviewedTraceabilityLinks),number(summary.traceabilityLinks))}%</strong><span>Of recorded relationships</span></div></article>
   </div>
   <div className="ft-evidence-chart-grid">
    <article className="ft-report-panel ft-evidence-chart-card"><div className="ft-report-panel-head"><div><span>DOCUMENT INTELLIGENCE</span><h2>Evidence review status</h2><p>How submitted evidence is distributed across its recorded workflow states</p></div><span className="ft-chart-tag">LIVE WORKSPACE DATA</span></div><DonutDistribution rows={data.evidence} total={number(summary.totalDocuments)} tone="evidence"/></article>
    <article className="ft-report-panel ft-evidence-chart-card"><div className="ft-report-panel-head"><div><span>RELATIONSHIP INTELLIGENCE</span><h2>Traceability review status</h2><p>Review-state mix across recorded material and product relationships</p></div><span className="ft-chart-tag">LIVE WORKSPACE DATA</span></div><DonutDistribution rows={data.traceability} total={number(summary.traceabilityLinks)} tone="trace"/></article>
   </div>
   <div className="ft-evidence-lower-grid">
    <article className="ft-report-panel"><div className="ft-report-panel-head"><div><span>STATUS COMPARISON</span><h2>Evidence vs. traceability</h2><p>Compare the share of records in each workflow state</p></div></div><div className="ft-status-comparison"><StackedStatus rows={data.evidence} total={number(summary.totalDocuments)} title="Evidence"/><StackedStatus rows={data.traceability} total={number(summary.traceabilityLinks)} title="Traceability"/></div></article>
    <article className="ft-report-panel"><div className="ft-report-panel-head"><div><span>HOW TO READ THESE METRICS</span><h2>Review is not verification</h2><p>Keep operational status separate from proof of a claim</p></div></div><div className="ft-evidence-guidance"><div><i className="reviewed"/><p><b>Reviewed</b><span>A workflow review has been recorded for the item.</span></p></div><div><i className="reported"/><p><b>Supplier reported</b><span>Information was supplied by a participant and may still need evidence review.</span></p></div><div><i className="clarification"/><p><b>Needs clarification</b><span>Further information is required before the record can progress.</span></p></div></div></article>
   </div>
   <div className="ft-report-note"><Boxes size={17}/><div><b>Interpretation matters</b><p>Supplier-reported, customer-provided, reviewed and evidence-supported records remain distinct. A record's status describes the workflow state captured in FibraTrace; it does not independently prove the underlying claim.</p></div></div>
  </section>:null}
  <footer className="ft-report-definitions"><b>Metric definitions</b><p>{label(data.definitions.productsWithReviewedCoverage)}</p><p>{label(data.definitions.supplierResponse)}</p><p>{label(data.definitions.reviewedDocuments)}</p></footer>
 </div>;
}
function productGap(r:Row){const gaps=[];if(!r.hasProductCode)gaps.push('product code');if(!number(r.materialComponents))gaps.push('materials');if(!number(r.reviewedLinks))gaps.push('reviewed links');return 'Missing '+gaps.join(', ');}
function Kpi({icon:Icon,label,value,detail}:{icon:LucideIcon;label:string;value:string;detail:string}){return <article className="ft-report-kpi"><span><Icon size={17}/></span><div><small>{label}</small><strong>{value}</strong><p>{detail}</p></div></article>}
const chartColors=['var(--c-600)','var(--c-500)','var(--c-warn-mid)','var(--c-500)','var(--c-faint)','var(--c-400)'];
function DonutDistribution({rows,total,tone}:{rows:Row[];total:number;tone:'evidence'|'trace'}) {
 const segments=rows.map((r,i)=>({label:label(r.status).replaceAll('_',' '),count:number(r.count),color:chartColors[i%chartColors.length]}));
 let cursor=0;const stops=segments.map(s=>{const start=cursor;cursor+=total?pct(s.count,total)*3.6:0;return s.color+' '+start+'deg '+cursor+'deg';}).join(', ');
 return <div className="ft-donut-layout"><div className={'ft-donut '+tone} style={{background:segments.length?'conic-gradient('+stops+')':'var(--ft-bg-subtle)'}}><div><strong>{fmt(total)}</strong><span>Total records</span></div></div><div className="ft-donut-legend">{segments.map((s,i)=><div key={s.label+i}><i style={{background:s.color}}/><span>{s.label}</span><b>{fmt(s.count)}</b><small>{pct(s.count,total)}%</small></div>)}{!segments.length?<div className="ft-report-empty">No records available yet.</div>:null}</div></div>;
}
function StackedStatus({rows,total,title}:{rows:Row[];total:number;title:string}) {
 return <div className="ft-stacked-status"><div className="ft-stacked-heading"><b>{title}</b><span>{fmt(total)} records</span></div><div className="ft-stacked-track">{rows.map((r,i)=><i key={label(r.status)+i} title={label(r.status)+': '+fmt(r.count)} style={{width:pct(number(r.count),total)+'%',background:chartColors[i%chartColors.length]}}/> )}</div><div className="ft-stacked-legend">{rows.map((r,i)=><span key={label(r.status)+i}><i style={{background:chartColors[i%chartColors.length]}}/>{label(r.status).replaceAll('_',' ')} <b>{pct(number(r.count),total)}%</b></span>)}</div></div>;
}
