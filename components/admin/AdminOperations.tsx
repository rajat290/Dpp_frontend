'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { FormEvent, useMemo, useState } from 'react';

type Row = Record<string, unknown>;
type Props = { section: string; initialData: Row; assignments: unknown[]; assignmentOptions: unknown[]; canAssign: boolean; userName: string };
const nav = [
  ['overview','Platform overview'],['clients','Client workspaces'],['tasks','Operations queue'],
  ['activity','Activity & audit'],['reports','Operational reports'],['assignments','Internal assignments'],['plans','Plans & packaging'],
];
const metricLabels: Array<[string,string,string]> = [
  ['workspaces','Assigned workspaces','Active client environments in your operations scope.'],
  ['products','Products','Active product records across assigned workspaces.'],
  ['suppliers','Suppliers','Active supplier relationships across assigned workspaces.'],
  ['openRequests','Open requests','Requests still in an operational workflow state.'],
  ['expiringDocuments','Expiring documents','Documents with expiry dates in the next 90 days.'],
  ['traceabilityGaps','Traceability gaps','Active products missing a component or reviewed traceability link.'],
  ['publishedPassports','Published passports','Currently published passport records.'],
  ['draftPassports','Draft passports','Passports waiting for further preparation or approval.'],
];
function str(row: Row, key: string) { const value=row[key]; return value===null||value===undefined?'':String(value); }
function num(row: Row, key: string) { return Number(row[key] ?? 0); }
function date(value: unknown) { if(!value)return '—'; const parsed=new Date(String(value)); return Number.isNaN(parsed.getTime())?'—':parsed.toLocaleString(); }

export function AdminOperations({section,initialData,assignments,assignmentOptions,canAssign,userName}:Props) {
  const router=useRouter();
  const [busy,setBusy]=useState(false);
  const [error,setError]=useState('');
  const [notice,setNotice]=useState('');
  const [search,setSearch]=useState('');
  const totals=(initialData.totals||{}) as Row;
  const workspaces=Array.isArray(initialData.workspaces)?initialData.workspaces as Row[]:[];
  const activity=Array.isArray(initialData.recentActivity)?initialData.recentActivity as Row[]:[];
  const assignmentRows=assignments as Row[];
  const options=assignmentOptions as Row[];
  const filtered=useMemo(()=>workspaces.filter((item)=>`${str(item,'displayName')} ${str(item,'legalName')} ${str(item,'industry')}`.toLowerCase().includes(search.toLowerCase())),[workspaces,search]);

  async function mutate(url:string,method:'POST'|'PATCH'|'DELETE',payload?:Row): Promise<boolean> {
    setBusy(true);setError('');setNotice('');
    try {
      const response=await fetch(url,{method,headers:payload?{'Content-Type':'application/json'}:undefined,body:payload?JSON.stringify(payload):undefined});
      const result=await response.json().catch(()=>({}));
      if(!response.ok)throw new Error(result?.error?.message||'The operation could not be completed.');
      setNotice(method==='DELETE'?'Workspace assignment revoked and audited.':method==='PATCH'?'Workspace plan updated and audited.':'Workspace assignment saved and audited.');
      router.refresh();
      return true;
    } catch(cause) { setError(cause instanceof Error?cause.message:'Something went wrong.'); return false; }
    finally {setBusy(false);}
  }

  async function submitPlan(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form=new FormData(event.currentTarget);
    const workspaceId=String(form.get('workspaceId')||'');
    const planKey=String(form.get('planKey')||'');
    if(!workspaceId||!planKey)return;
    await mutate('/api/platform/admin/workspaces/'+encodeURIComponent(workspaceId)+'/plan','PATCH',{planKey});
  }

  async function submitAssignment(event:FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formElement=event.currentTarget;
    const form=new FormData(formElement);
    const saved=await mutate('/api/platform/admin/assignments','POST',{workspaceId:String(form.get('workspaceId')||''),email:String(form.get('email')||'').trim()});
    if(saved) formElement.reset();
  }

  return <main className="admin-ops">
    <aside className="admin-sidebar">
      <div className="admin-brand"><img className="admin-brand-mark" src="/brand-mark.svg" alt="" width="38" height="38"/><div><b>FibraTrace</b><small>Internal operations</small></div></div>
      <p className="admin-nav-label">OPERATIONS</p>
      {nav.filter(([key])=>(key!=='assignments'&&key!=='plans')||canAssign).map(([key,label])=><Link key={key} href={key==='overview'?'/admin':`/admin/${key}`} className={section===key?'active':''}>{label}</Link>)}
      <div className="admin-sidebar-foot"><small>Signed in as</small><b>{userName}</b><span>{canAssign?'Platform super administrator':'Operations administrator'}</span><Link href="/workspace">Customer workspace ↗</Link></div>
    </aside>
    <section className="admin-main">
      <header className="admin-topbar"><div><span>PLATFORM OPERATIONS</span><h1>{nav.find(([key])=>key===section)?.[1]||'Platform overview'}</h1></div><span className="admin-scope">Assigned-workspace scope</span></header>
      {error?<p className="admin-error" role="alert">{error}</p>:null}{notice?<p className="admin-notice" role="status">{notice}</p>:null}
      {section==='overview'?<>
        <p className="admin-intro">Live operational data from workspaces explicitly assigned to your internal account. No global customer access is implied.</p>
        <div className="admin-metrics">{metricLabels.map(([key,label,description])=><article key={key}><span>{label}</span><strong>{num(totals,key).toLocaleString()}</strong><small>{description}</small></article>)}</div>
        <div className="admin-columns"><section className="admin-panel"><div className="admin-panel-head"><div><h2>Assigned client workspaces</h2><p>Only active assignments for your account are shown.</p></div><Link href="/admin/clients">View all</Link></div><WorkspaceTable rows={workspaces.slice(0,8)}/></section>
        <section className="admin-panel"><div className="admin-panel-head"><div><h2>Recent operational activity</h2><p>Audit events from assigned workspaces.</p></div><Link href="/admin/activity">View log</Link></div><ActivityList rows={activity.slice(0,8)}/></section></div>
        <p className="admin-definition">Operational counts are descriptive workflow indicators. They are not compliance, certification, safety or sustainability scores.</p>
      </>:null}
      {section==='clients'?<section className="admin-panel"><div className="admin-panel-head"><div><h2>Client workspaces</h2><p>Search and inspect the workspaces assigned to your account.</p></div></div><input className="admin-search" placeholder="Search organisation or industry…" value={search} onChange={e=>setSearch(e.target.value)}/><WorkspaceTable rows={filtered}/></section>:null}
      {section==='tasks'?<section className="admin-panel"><div className="admin-panel-head"><div><h2>Assigned-work queue</h2><p>Prioritised from real request, expiry, traceability and passport states. No fabricated tasks.</p></div></div><div className="admin-queue">{workspaces.flatMap((item)=>[
        num(item,'openRequests')?{name:'Supplier requests need attention',count:num(item,'openRequests'),workspace:item}:null,
        num(item,'expiringDocuments')?{name:'Documents approaching expiry',count:num(item,'expiringDocuments'),workspace:item}:null,
        num(item,'traceabilityGaps')?{name:'Products with traceability gaps',count:num(item,'traceabilityGaps'),workspace:item}:null,
        num(item,'draftPassports')?{name:'Passports awaiting preparation or approval',count:num(item,'draftPassports'),workspace:item}:null,
      ].filter(Boolean) as Array<{name:string;count:number;workspace:Row}>).map((task,index)=><article key={`${str(task.workspace,'workspaceId')}-${index}`}><div><b>{task.name}</b><small>{str(task.workspace,'displayName')} · {str(task.workspace,'industry')||'Industry not specified'}</small></div><strong>{task.count}</strong></article>)}
        {!workspaces.some(item=>num(item,'openRequests')||num(item,'expiringDocuments')||num(item,'traceabilityGaps')||num(item,'draftPassports'))?<p className="admin-empty">No open operational indicators across your assigned workspaces.</p>:null}</div></section>:null}
      {section==='activity'?<section className="admin-panel"><div className="admin-panel-head"><div><h2>Activity & audit</h2><p>Latest 40 audit events across assigned workspaces.</p></div></div><ActivityList rows={activity}/></section>:null}
      {section==='reports'?<section className="admin-panel"><div className="admin-panel-head"><div><h2>Operational summary</h2><p>Export a dated snapshot of your assigned-workspace metrics.</p></div><a className="admin-primary" href="/api/platform/admin/reports/export.csv">Export CSV</a></div><WorkspaceTable rows={workspaces}/><p className="admin-definition">Definitions: open requests include draft, sent, in-progress, submitted, under-review and clarification states. Expiring documents include expiry dates within 90 days. Traceability gaps count active products without a material component or reviewed/evidence-supported product link.</p></section>:null}
      {section==='plans'&&canAssign?<section className="admin-panel"><div className="admin-panel-head"><div><h2>Configure workspace subscription</h2><p>Assign a commercial plan to an existing workspace. Changes are enforced by the API and recorded in its audit log.</p></div></div><form className="admin-assignment-form" onSubmit={submitPlan}><label>Client workspace<select name="workspaceId" required defaultValue=""><option value="" disabled>Select workspace…</option>{options.map(item=><option key={str(item,'workspaceId')} value={str(item,'workspaceId')}>{str(item,'displayName')} · {str(item,'status')}</option>)}</select></label><label>Subscription plan<select name="planKey" required defaultValue="foundation"><option value="foundation">Foundation — core records and evidence</option><option value="operations">Operations — supplier workflows, traceability and reporting</option><option value="enterprise">Enterprise — Operations plus passports and integrations</option></select></label><button disabled={busy}>{busy?'Saving…':'Save workspace plan'}</button></form></section>:null}
      {section==='plans'&&!canAssign?<section className="admin-panel"><h2>Super administrator permission required</h2><p>Only a platform super administrator can change customer plans.</p></section>:null}
      {section==='assignments'&&canAssign?<><section className="admin-panel"><div className="admin-panel-head"><div><h2>Assign an internal operator</h2><p>Only existing active operations_admin or super_admin accounts can be assigned.</p></div></div><form className="admin-assignment-form" onSubmit={submitAssignment}><label>Client workspace<select name="workspaceId" required defaultValue=""><option value="" disabled>Select workspace…</option>{options.map(item=><option key={str(item,'workspaceId')} value={str(item,'workspaceId')}>{str(item,'displayName')} · {str(item,'status')}</option>)}</select></label><label>Internal operator email<input name="email" type="email" required placeholder="operator@company.com"/></label><button disabled={busy}>{busy?'Saving…':'Assign workspace'}</button></form></section><section className="admin-panel"><div className="admin-panel-head"><div><h2>Active internal assignments</h2><p>Assignment creation and revocation are written to the customer workspace audit log.</p></div></div><div className="admin-table-wrap"><table><thead><tr><th>Workspace</th><th>Operator</th><th>Role</th><th>Assigned</th><th></th></tr></thead><tbody>{assignmentRows.map(item=><tr key={str(item,'assignmentId')}><td>{str(item,'workspaceName')}</td><td>{str(item,'displayName')}<small>{str(item,'email')}</small></td><td>{str(item,'platformRole')}</td><td>{date(item.assignedAt)}</td><td><button className="admin-danger" disabled={busy} onClick={()=>mutate('/api/platform/admin/assignments/'+str(item,'assignmentId'),'DELETE')}>Revoke</button></td></tr>)}</tbody></table>{!assignmentRows.length?<p className="admin-empty">No active internal assignments found.</p>:null}</div></section></>:null}
      {section==='assignments'&&!canAssign?<section className="admin-panel"><h2>Super administrator permission required</h2><p>Operations administrators can only view their assigned workspaces.</p></section>:null}
      {!nav.some(([key])=>key===section)?<section className="admin-panel"><h2>Section not found</h2><Link href="/admin">Return to overview</Link></section>:null}
    </section>
  </main>;
}

function WorkspaceTable({rows}:{rows:Row[]}) {
  if(!rows.length)return <p className="admin-empty">No assigned workspaces found.</p>;
  return <div className="admin-table-wrap"><table><thead><tr><th>Organisation</th><th>Status</th><th>Products</th><th>Suppliers</th><th>Open requests</th><th>Data gaps</th></tr></thead><tbody>{rows.map(item=><tr key={str(item,'workspaceId')}><td><b>{str(item,'displayName')}</b><small>{str(item,'legalName')} · {str(item,'industry')||'Industry not specified'}</small></td><td><span className="admin-status">{str(item,'status')}</span></td><td>{num(item,'products')}</td><td>{num(item,'suppliers')}</td><td>{num(item,'openRequests')}</td><td>{num(item,'traceabilityGaps')}</td></tr>)}</tbody></table></div>;
}
function ActivityList({rows}:{rows:Row[]}) {
  if(!rows.length)return <p className="admin-empty">No activity is available in your assigned scope.</p>;
  return <div className="admin-activity">{rows.map(item=><article key={str(item,'id')}><span className="admin-activity-dot"/><div><b>{str(item,'action')}</b><small>{str(item,'workspaceName')||'Assigned workspace'} · {str(item,'targetType')} · {date(item.occurredAt)}</small></div></article>)}</div>;
}
