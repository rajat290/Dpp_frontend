'use client';
import { buttonVariants } from '@/components/shadcn/button';

import Link from 'next/link';
import { useMemo, useState } from 'react';
import {
  Activity, AlertCircle, ArrowDownRight, ArrowRight, ArrowUpRight, Bell, Boxes, Building2,
  Check, CheckCircle2, ChevronDown, ChevronLeft, ChevronRight, CircleHelp, ClipboardList,
  Clock3, Download, ExternalLink, FileCheck2, FileText, Filter, Fingerprint, FlaskConical,
  Globe2, LayoutDashboard, Layers3, LifeBuoy, ListChecks, LockKeyhole, Menu, MoreHorizontal,
  Network, Package, Plus, QrCode, Search, Settings2, ShieldCheck, Sparkles, Upload, Users,
  X,
} from '@/components/ui/icons';

type Row = { title: string; cells: string[]; status: string; initials?: string };
type Bucket = { title: string; subtitle: string; columns: string[]; rows: Row[] };

const demoData: Record<string, Bucket> = {
  clients: { title: 'Client workspaces', subtitle: 'Customer organisations using the platform.', columns: ['Organisation', 'Workspace owner', 'Products', 'Suppliers', 'Status'], rows: [
    { title: 'Aarav Textiles Export', cells: ['Ananya Kapoor', '24', '18', 'Active'], status: 'Active', initials: 'AT' },
    { title: 'Northloom Buying House', cells: ['Rohan Mehta', '12', '9', 'Onboarding'], status: 'Onboarding', initials: 'NB' },
    { title: 'Mira Apparel Works', cells: ['Priya Nair', '8', '14', 'Active'], status: 'Active', initials: 'MA' },
  ] },
  suppliers: { title: 'Suppliers', subtitle: 'Supplier relationships for Aarav Textiles Export.', columns: ['Supplier', 'Category', 'Country', 'Products', 'Completeness', 'Status'], rows: [
    { title: 'Kaveri Spinning Mills', cells: ['Yarn & fibre', 'India', '8 products', '92%', 'Approved'], status: 'Approved', initials: 'KS' },
    { title: 'Indigo Weaves Pvt Ltd', cells: ['Fabric mill', 'India', '6 products', '76%', 'In review'], status: 'In review', initials: 'IW' },
    { title: 'Greenloop Fibres', cells: ['Recycled fibre', 'India', '4 products', '58%', 'Needs info'], status: 'Needs info', initials: 'GF' },
    { title: 'Sunrise Dye House', cells: ['Dyeing & finishing', 'India', '5 products', '100%', 'Approved'], status: 'Approved', initials: 'SD' },
    { title: 'Meridian Stitchworks', cells: ['Garment unit', 'India', '3 products', '34%', 'Invited'], status: 'Invited', initials: 'MS' },
  ] },
  products: { title: 'Products', subtitle: 'Product records and their passport readiness.', columns: ['Product', 'Style code', 'Materials', 'Suppliers', 'Passport'], rows: [
    { title: 'Field overshirt', cells: ['AT-2048', '3 components', '4 linked', 'Draft'], status: 'Draft', initials: 'FO' },
    { title: 'Everyday jersey tee', cells: ['AT-1102', '2 components', '3 linked', 'Published'], status: 'Published', initials: 'JT' },
    { title: 'Loom cotton trouser', cells: ['AT-3307', '4 components', '5 linked', 'Needs review'], status: 'Needs review', initials: 'CT' },
    { title: 'Relaxed poplin shirt', cells: ['AT-2701', '2 components', '3 linked', 'Draft'], status: 'Draft', initials: 'PS' },
  ] },
  materials: { title: 'Materials', subtitle: 'Structured components linked to products and suppliers.', columns: ['Material', 'Type', 'Composition', 'Supplier', 'Review'], rows: [
    { title: 'Organic cotton jersey', cells: ['Fabric', '100% cotton', 'Indigo Weaves', 'Reviewed'], status: 'Reviewed', initials: 'OC' },
    { title: 'Recycled cotton yarn', cells: ['Yarn', '70% recycled · 30% virgin', 'Kaveri Spinning', 'Evidence needed'], status: 'Evidence needed', initials: 'RC' },
    { title: 'Recycled polyester thread', cells: ['Trim', '100% recycled polyester', 'Greenloop Fibres', 'Supplier reported'], status: 'Supplier reported', initials: 'RP' },
  ] },
  documents: { title: 'Documents', subtitle: 'Evidence and certificates linked to workspace records.', columns: ['Document', 'Type', 'Linked record', 'Expires', 'Review status'], rows: [
    { title: 'GOTS Scope Certificate', cells: ['Material certificate', 'Organic cotton jersey', '18 Nov 2027', 'Accepted for stated purpose'], status: 'Accepted', initials: 'GC' },
    { title: 'Recycled Content Declaration', cells: ['Supplier declaration', 'Recycled cotton yarn', '—', 'Under review'], status: 'Under review', initials: 'RD' },
    { title: 'OEKO-TEX Standard 100', cells: ['Product certificate', 'Indigo Weaves', '03 Mar 2027', 'Expiring soon'], status: 'Expiring soon', initials: 'OT' },
    { title: 'Fabric Test Report 24-117', cells: ['Test report', 'Field overshirt', '—', 'Received'], status: 'Received', initials: 'FT' },
  ] },
  requests: { title: 'Data requests', subtitle: 'Supplier requests, submissions and review actions.', columns: ['Request', 'Supplier', 'Due date', 'Progress', 'Status'], rows: [
    { title: 'Material composition · SS27', cells: ['Indigo Weaves', '12 Dec 2026', '8 of 10 fields', 'In progress'], status: 'In progress', initials: 'MC' },
    { title: 'Facility and process details', cells: ['Greenloop Fibres', '08 Dec 2026', 'Submitted today', 'Under review'], status: 'Under review', initials: 'FP' },
    { title: 'Certificate renewal', cells: ['Sunrise Dye House', '18 Dec 2026', '2 documents', 'Needs clarification'], status: 'Needs clarification', initials: 'CR' },
  ] },
  traceability: { title: 'Traceability', subtitle: 'Review product-to-material-to-supplier relationships and gaps.', columns: ['Product', 'Connected path', 'Evidence links', 'Data state'], rows: [
    { title: 'Field overshirt · AT-2048', cells: ['Cotton yarn → Fabric mill → Garment unit', '6 linked', 'Evidence-supported'], status: 'Evidence-supported', initials: 'FO' },
    { title: 'Everyday jersey tee · AT-1102', cells: ['Cotton fibre → Spinning → Knitting', '4 linked', 'Reviewed'], status: 'Reviewed', initials: 'JT' },
    { title: 'Loom cotton trouser · AT-3307', cells: ['Fabric mill → Garment unit · 1 stage unknown', '2 linked', 'Incomplete'], status: 'Incomplete', initials: 'CT' },
  ] },
  passports: { title: 'Digital passports', subtitle: 'Prepare and publish customer-approved product information.', columns: ['Passport', 'Product', 'Version', 'Updated', 'Status'], rows: [
    { title: 'Field overshirt', cells: ['AT-2048', 'Draft 03', 'Yesterday', 'Draft'], status: 'Draft', initials: 'FO' },
    { title: 'Everyday jersey tee', cells: ['AT-1102', 'v1.2', '25 Nov 2026', 'Published'], status: 'Published', initials: 'JT' },
    { title: 'Loom cotton trouser', cells: ['AT-3307', 'Draft 01', '22 Nov 2026', 'Awaiting approval'], status: 'Awaiting approval', initials: 'CT' },
  ] },
  identifiers: { title: 'Identifiers & QR codes', subtitle: 'Persistent product and batch identifiers linked to passports.', columns: ['Identifier', 'Scope', 'Target', 'Scans · 30 days', 'Status'], rows: [
    { title: 'dpp.example/01/AT1102', cells: ['Style-level', 'Everyday jersey tee', '148', 'Active'], status: 'Active', initials: 'QR' },
    { title: 'dpp.example/01/AT2048-B03', cells: ['Batch-level', 'Field overshirt · lot B03', '—', 'Draft'], status: 'Draft', initials: 'QR' },
    { title: 'dpp.example/01/AT3307', cells: ['Style-level', 'Loom cotton trouser', '0', 'Inactive'], status: 'Inactive', initials: 'QR' },
  ] },
  users: { title: 'Workspace users', subtitle: 'Manage access for people in this customer workspace.', columns: ['Name', 'Email', 'Role', 'Last active', 'Status'], rows: [
    { title: 'Ananya Kapoor', cells: ['ananya@aaravtextiles.example', 'Client administrator', 'Today', 'Active'], status: 'Active', initials: 'AK' },
    { title: 'Dev Shah', cells: ['dev@aaravtextiles.example', 'Client contributor', 'Yesterday', 'Active'], status: 'Active', initials: 'DS' },
    { title: 'Meera Joshi', cells: ['meera@aaravtextiles.example', 'Client contributor', 'Invite sent', 'Invited'], status: 'Invited', initials: 'MJ' },
  ] },
  tasks: { title: 'Operations queue', subtitle: 'Assigned implementation work across client workspaces.', columns: ['Task', 'Client', 'Owner', 'Due', 'Priority'], rows: [
    { title: 'Review recycled content declaration', cells: ['Aarav Textiles Export', 'N. Verma', 'Today', 'High'], status: 'High', initials: 'RD' },
    { title: 'Complete supplier onboarding', cells: ['Northloom Buying House', 'S. Rao', 'Tomorrow', 'Normal'], status: 'Normal', initials: 'SO' },
    { title: 'Approve passport v1.2', cells: ['Mira Apparel Works', 'A. Khan', '06 Dec 2026', 'Normal'], status: 'Normal', initials: 'PA' },
  ] },
  activity: { title: 'Activity history', subtitle: 'Recent changes across the workspace.', columns: ['Event', 'Actor', 'Record', 'Time', 'Details'], rows: [
    { title: 'Document submitted', cells: ['Indigo Weaves', 'Recycled Content Declaration', 'Today · 10:42', 'Supplier reported'], status: 'Submitted', initials: 'DC' },
    { title: 'Passport field updated', cells: ['Ananya Kapoor', 'Field overshirt · Draft 03', 'Yesterday · 16:18', 'Material origin'], status: 'Updated', initials: 'PF' },
    { title: 'Supplier invited', cells: ['Dev Shah', 'Meridian Stitchworks', '28 Nov 2026', 'Email invitation'], status: 'Invitation', initials: 'SI' },
  ] },
};

const workspaceNav = [
  { label: 'Overview', key: 'overview', icon: LayoutDashboard, group: 'Workspace' },
  { label: 'Products', key: 'products', icon: Package, group: 'Workspace' },
  { label: 'Suppliers', key: 'suppliers', icon: Users, group: 'Workspace' },
  { label: 'Materials', key: 'materials', icon: FlaskConical, group: 'Workspace' },
  { label: 'Documents', key: 'documents', icon: FileText, group: 'Workspace' },
  { label: 'Data requests', key: 'requests', icon: ClipboardList, group: 'Collect & review', badge: '3' },
  { label: 'Traceability', key: 'traceability', icon: Network, group: 'Collect & review' },
  { label: 'Passports', key: 'passports', icon: Fingerprint, group: 'Publish' },
  { label: 'Identifiers & QR', key: 'identifiers', icon: QrCode, group: 'Publish' },
  { label: 'Reports', key: 'reports', icon: Activity, group: 'Manage' },
  { label: 'Users & access', key: 'users', icon: LockKeyhole, group: 'Manage' },
  { label: 'Settings', key: 'settings', icon: Settings2, group: 'Manage' },
];
const adminNav = [
  { label: 'Platform overview', key: 'overview', icon: LayoutDashboard, group: 'Platform' },
  { label: 'Client workspaces', key: 'clients', icon: Building2, group: 'Platform' },
  { label: 'Operations queue', key: 'tasks', icon: ListChecks, group: 'Operations', badge: '8' },
  { label: 'Suppliers', key: 'suppliers', icon: Users, group: 'Operations' },
  { label: 'Products', key: 'products', icon: Package, group: 'Operations' },
  { label: 'Documents', key: 'documents', icon: FileText, group: 'Operations' },
  { label: 'Data requests', key: 'requests', icon: ClipboardList, group: 'Operations', badge: '12' },
  { label: 'Traceability', key: 'traceability', icon: Network, group: 'Operations' },
  { label: 'Passports', key: 'passports', icon: Fingerprint, group: 'Operations' },
  { label: 'Activity & audit', key: 'activity', icon: ShieldCheck, group: 'Manage' },
  { label: 'Platform settings', key: 'settings', icon: Settings2, group: 'Manage' },
];

const stats = [
  { label: 'Products', value: '24', change: '+3 this month', icon: Package, tone: 'green' },
  { label: 'Suppliers', value: '18', change: '14 onboarded', icon: Users, tone: 'blue' },
  { label: 'Data requests', value: '7', change: '3 need attention', icon: ClipboardList, tone: 'amber' },
  { label: 'Published passports', value: '6', change: '2 drafts ready', icon: Fingerprint, tone: 'violet' },
];

export function PortalApp({ area = 'workspace', section = 'overview' }: { area?: 'workspace' | 'admin'; section: string }) {
  const admin = area === 'admin';
  const nav = admin ? adminNav : workspaceNav;
  const activeItem = nav.find(item => item.key === section);
  const active = activeItem?.key ?? section;
  const [mobileNav, setMobileNav] = useState(false);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('All statuses');
  const [rowsByBucket, setRowsByBucket] = useState(demoData);
  const [modal, setModal] = useState(false);
  const [toast, setToast] = useState('');
  const [selected, setSelected] = useState<Row | null>(null);
  const bucket = rowsByBucket[active];
  const visibleRows = useMemo(() => (bucket?.rows ?? []).filter(row => {
    const matchesSearch = `${row.title} ${row.cells.join(' ')}`.toLowerCase().includes(search.toLowerCase());
    return matchesSearch && (filter === 'All statuses' || row.status === filter);
  }), [bucket, search, filter]);
  const notify = (message: string) => { setToast(message); window.setTimeout(() => setToast(''), 3200); };
  const title = active === 'overview' ? (admin ? 'Platform overview' : 'Good morning, Ananya') : active === 'reports' ? 'Reports & insights' : active === 'settings' ? (admin ? 'Platform settings' : 'Workspace settings') : bucket?.title ?? 'Workspace';

  return <main className="portal-shell">
    <aside className={`portal-sidebar ${mobileNav ? 'is-open' : ''}`}>
      <div className="portal-brand"><Link href="/" className="portal-mark">S</Link><div><b>Supply / Product</b><small>{admin ? 'PLATFORM OPERATIONS' : 'DATA WORKSPACE'}</small></div><button className="portal-close" onClick={() => setMobileNav(false)} aria-label="Close navigation"><X size={17}/></button></div>
      <div className="portal-demo-chip"><span/> DEMO WORKSPACE</div>
      <button className="workspace-picker" onClick={() => notify('Workspace switcher is a frontend demo control.')}><span className="workspace-avatar">{admin ? 'S' : 'AT'}</span><span><b>{admin ? 'Platform operations' : 'Aarav Textiles Export'}</b><small>{admin ? 'Internal workspace' : 'Customer workspace'}</small></span><ChevronDown size={15}/></button>
      <nav className="portal-nav" aria-label="Product navigation">
        {Array.from(new Set(nav.map(item => item.group))).map(group => <div className="portal-nav-group" key={group}><span className="portal-nav-label">{group}</span>{nav.filter(item => item.group === group).map(item => {
          const Icon = item.icon;
          return <Link key={item.key} href={`/${admin ? 'admin' : 'workspace'}/${item.key}`} onClick={() => setMobileNav(false)} className={`portal-nav-link ${active === item.key ? 'active' : ''}`}><Icon size={16}/><span>{item.label}</span>{'badge' in item && <small>{item.badge}</small>}</Link>;
        })}</div>)}
      </nav>
      <div className="portal-sidebar-bottom"><div className="help-card"><span className="help-icon"><LifeBuoy size={16}/></span><div><b>Need a hand?</b><small>Visit the resource centre</small></div><ArrowUpRight size={14}/></div><button className="profile-button" onClick={() => notify('Profile controls are preview-only in this frontend prototype.')}><span className="profile-avatar">{admin ? 'NV' : 'AK'}</span><span><b>{admin ? 'Nisha Verma' : 'Ananya Kapoor'}</b><small>{admin ? 'Operations admin' : 'Client administrator'}</small></span><MoreHorizontal size={17}/></button></div>
    </aside>
    {mobileNav && <button className="portal-scrim" onClick={() => setMobileNav(false)} aria-label="Close navigation"/>}
    <section className="portal-main">
      <header className="portal-topbar"><button className="mobile-menu" onClick={() => setMobileNav(true)} aria-label="Open navigation"><Menu size={20}/></button><div className="top-crumb"><span>{admin ? 'Platform' : 'Workspace'}</span><ChevronRight size={14}/><b>{activeItem?.label ?? 'Overview'}</b></div><div className="topbar-actions"><label className="portal-search"><Search size={15}/><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search this view…"/><kbd>⌘ K</kbd></label><button className="icon-button" aria-label="Notifications" onClick={() => notify('You’re all caught up in this demo workspace.')}><Bell size={17}/><i/></button><span className="topbar-divider"/><Link className="persona-link" href={admin ? '/workspace/overview' : '/admin/overview'} title="Switch persona preview"><span className="persona-dot"/>{admin ? 'Customer preview' : 'Internal preview'}<ArrowUpRight size={13}/></Link></div></header>
      <div className="demo-ribbon"><Sparkles size={14}/><span><b>Demo mode</b> · Example records and actions are local UI previews. No customer data is connected.</span><button onClick={() => notify('Use the persona links to preview the internal and customer experiences.')}>About this demo <ArrowRight size={13}/></button></div>
      <div className="portal-content">
        <div className="page-title-row"><div><div className="portal-eyebrow">{admin ? 'INTERNAL OPERATIONS' : 'AARAV TEXTILES EXPORT'} <span className="eyebrow-dot"/> {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })}</div><h1>{title}</h1><p>{active === 'overview' ? admin ? 'A clear view of client workspaces and the work that needs attention.' : 'Here’s what is happening across your product and supplier data.' : active === 'reports' ? 'Operational reporting with transparent definitions and no compliance scoring.' : active === 'settings' ? 'Manage workspace profile and information-sharing preferences.' : bucket?.subtitle}</p></div><div className="title-actions">{active !== 'overview' && <button className="button secondary" onClick={() => notify(`Export prepared for ${title.toLowerCase()} (demo only).`)}><Download size={15}/> Export</button>}<button className={buttonVariants({ className: 'primary' })} onClick={() => active === 'overview' ? setModal(true) : setModal(true)}><Plus size={16}/>{createLabel(active, admin)}</button></div></div>
        {active === 'overview' ? <Overview admin={admin} onAction={notify} onCreate={() => setModal(true)}/> : active === 'reports' ? <Reports onAction={notify}/> : active === 'settings' ? <SettingsPanel admin={admin} onAction={notify}/> : <>
          {active === 'traceability' && <TraceabilityBanner onAction={notify}/>}
          {active === 'passports' && <PassportBanner onAction={notify}/>}
          {active === 'identifiers' && <IdentifierBanner onAction={notify}/>}
          <div className="table-toolbar"><div className="table-hint"><span className="table-count">{visibleRows.length}</span> records <span className="hint-divider"/> Updated just now</div><div className="table-controls"><label className="filter-select"><Filter size={14}/><select value={filter} onChange={e => setFilter(e.target.value)}><option>All statuses</option>{Array.from(new Set((bucket?.rows ?? []).map(row => row.status))).map(status => <option key={status}>{status}</option>)}</select><ChevronDown size={13}/></label><button className="button primary small" onClick={() => setModal(true)}><Plus size={15}/>{createLabel(active, admin)}</button><button className="icon-button bordered" aria-label="More table actions" onClick={() => notify('Additional table options are coming in the connected application.')}><MoreHorizontal size={17}/></button></div></div>
          <div className="data-table-wrap"><table className="data-table"><thead><tr><th className="check-col"><input type="checkbox" aria-label="Select all rows"/></th><th>{bucket?.columns[0] ?? 'Record'} <ArrowDownRight size={12}/></th>{(bucket?.columns.slice(1) ?? []).map(column => <th key={column}>{column}</th>)}<th aria-label="Row actions"/></tr></thead><tbody>{visibleRows.map((row, i) => <tr key={`${row.title}-${i}`} onClick={() => setSelected(row)}><td className="check-col"><input type="checkbox" aria-label={`Select ${row.title}`} onClick={event => event.stopPropagation()}/></td><td><div className="record-name"><span className={`record-avatar avatar-${i % 5}`}>{row.initials ?? row.title.slice(0, 2).toUpperCase()}</span><div><b>{row.title}</b><small>{recordSubline(active, row)}</small></div></div></td>{row.cells.map((cell, ci) => <td key={`${row.title}-${ci}`}>{isStatusCell(active, ci, row.cells.length) ? <Status value={cell}/> : cell.includes('%') ? <span className="completion-cell"><span className="mini-progress"><i style={{ width: cell }}/></span>{cell}</span> : cell}</td>)}<td><button className="row-more" aria-label={`Open ${row.title}`} onClick={event => { event.stopPropagation(); setSelected(row); }}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{visibleRows.length === 0 && <div className="empty-state"><Search size={20}/><b>No records found</b><span>Adjust the search or status filter and try again.</span><button className="text-action" onClick={() => { setSearch(''); setFilter('All statuses'); }}>Clear filters</button></div>}</div>
          <div className="table-footer"><span>Showing {visibleRows.length ? 1 : 0}–{visibleRows.length} of {visibleRows.length} records <i>·</i> Demo data</span><div><button disabled><ChevronLeft size={15}/></button><b>1</b><button disabled><ChevronRight size={15}/></button></div></div>
          <div className="below-table-note"><ShieldCheck size={15}/><span>Example workflow state only. Uploaded evidence and review labels in this demo do not represent independent verification.</span><button onClick={() => notify('See the architecture review document for data provenance definitions.')}>Learn about data states <ArrowUpRight size={13}/></button></div>
        </>}
      </div>
      <footer className="portal-footer"><span>© 2026 Supply / Product <i/> Secure supply-chain data workspace</span><span><CircleHelp size={14}/> Help centre <i/> Privacy</span></footer>
    </section>
    {modal && <CreateModal section={active} admin={admin} onClose={() => setModal(false)} onSave={values => {
      const target = active === 'overview' ? (admin ? 'clients' : 'products') : active;
      if (rowsByBucket[target]) setRowsByBucket(current => ({ ...current, [target]: { ...current[target], rows: [{ title: values.name || values.primary || 'New demo record', cells: (current[target]?.columns.slice(1) ?? []).map((_, i) => values[`field${i + 1}`] || 'Needs review'), status: 'Draft', initials: (values.name || values.primary || 'ND').slice(0, 2).toUpperCase() }, ...(current[target]?.rows ?? [])] } }));
      setModal(false); notify(`${values.name || values.primary || 'Record'} added to this local demo view.`);
    }} />}
    {selected && <RecordDrawer row={selected} section={active} onClose={() => setSelected(null)} onAction={notify}/>}
    {toast && <div className="portal-toast"><CheckCircle2 size={17}/>{toast}<button onClick={() => setToast('')} aria-label="Dismiss"><X size={14}/></button></div>}
  </main>;
}

function createLabel(section: string, admin: boolean) {
  const labels: Record<string, string> = { overview: admin ? 'New client' : 'Add product', clients: 'New client', suppliers: 'Add supplier', products: 'Add product', materials: 'Add material', documents: 'Upload document', requests: 'New request', traceability: 'Add relationship', passports: 'New passport', identifiers: 'Create identifier', users: 'Invite user', tasks: 'Create task' };
  return labels[section] ?? 'Create new';
}
function recordSubline(section: string, row: Row) {
  if (section === 'products') return `Product record · ${row.cells[0]}`;
  if (section === 'suppliers') return `Supplier profile · ${row.cells[0]}`;
  if (section === 'documents') return `Evidence record · ${row.cells[0]}`;
  if (section === 'requests') return `Supplier request · ${row.cells[0]}`;
  if (section === 'passports') return `Passport record · ${row.cells[0]}`;
  if (section === 'identifiers') return `Persistent identifier · ${row.cells[0]}`;
  return 'Open record details';
}
function isStatusCell(section: string, index: number, length: number) {
  return index === length - 1 && !['traceability', 'tasks', 'activity'].includes(section);
}
function Status({ value }: { value: string }) {
  const normalized = value.toLowerCase();
  const tone = ['active', 'approved', 'published', 'reviewed', 'evidence-supported', 'received'].some(word => normalized.includes(word)) ? 'success' : ['draft', 'invited', 'in progress', 'onboarding', 'supplier reported'].some(word => normalized.includes(word)) ? 'neutral' : ['incomplete', 'needs', 'expiring', 'clarification'].some(word => normalized.includes(word)) ? 'warning' : 'info';
  return <span className={`status-pill ${tone}`}><i/>{value}</span>;
}

function Overview({ admin, onAction, onCreate }: { admin: boolean; onAction: (message: string) => void; onCreate: () => void }) {
  const cards = admin ? [
    { label: 'Client workspaces', value: '12', change: '+2 this quarter', icon: Building2, tone: 'green' },
    { label: 'Active suppliers', value: '186', change: 'Across all workspaces', icon: Users, tone: 'blue' },
    { label: 'Items needing review', value: '23', change: '8 due this week', icon: AlertCircle, tone: 'amber' },
    { label: 'Published passports', value: '47', change: 'Across 9 clients', icon: Fingerprint, tone: 'violet' },
  ] : stats;
  const attention = admin ? [
    { title: 'Review supplier evidence', meta: 'Aarav Textiles Export · Recycled content declaration', due: 'Due today', tone: 'amber', initials: 'RD' },
    { title: 'Complete client setup', meta: 'Northloom Buying House · 3 products awaiting setup', due: 'Due tomorrow', tone: 'blue', initials: 'NC' },
    { title: 'Approve passport changes', meta: 'Mira Apparel Works · Everyday jersey tee v1.2', due: '06 Dec', tone: 'green', initials: 'PA' },
  ] : [
    { title: 'Review a supplier submission', meta: 'Greenloop Fibres · Facility and process details', due: 'Submitted today', tone: 'amber', initials: 'GF' },
    { title: 'Add a missing material source', meta: 'Loom cotton trouser · 1 relationship incomplete', due: 'Needs attention', tone: 'blue', initials: 'LM' },
    { title: 'Passport ready for approval', meta: 'Everyday jersey tee · Draft v1.2', due: 'Ready to review', tone: 'green', initials: 'JT' },
  ];
  return <>
    <div className="metric-grid">{cards.map(card => { const Icon = card.icon; return <div className="metric-card" key={card.label}><div className={`metric-icon ${card.tone}`}><Icon size={17}/></div><span className="metric-label">{card.label}</span><div className="metric-bottom"><b>{card.value}</b><span><ArrowUpRight size={12}/>{card.change}</span></div></div>; })}</div>
    <div className="overview-columns"><section className="surface-card attention-card"><div className="card-heading"><div><h2>Needs your attention</h2><p>{admin ? 'Prioritized tasks across assigned workspaces.' : 'A few next steps to keep your data moving.'}</p></div><button className="text-action" onClick={() => onAction('Opening the full work queue (demo preview).')}>View all <ArrowRight size={14}/></button></div><div className="attention-list">{attention.map((item, index) => <button className="attention-row" key={item.title} onClick={() => onAction(`${item.title}: local demo preview opened.`)}><span className={`attention-icon ${item.tone}`}>{index === 0 ? <FileCheck2 size={16}/> : index === 1 ? <Network size={16}/> : <Fingerprint size={16}/>}</span><span className="attention-copy"><b>{item.title}</b><small>{item.meta}</small></span><span className={`attention-due ${item.tone}`}>{item.due}</span><ChevronRight size={15}/></button>)}</div><button className="queue-link" onClick={() => onAction('All tasks shown in this frontend are illustrative demo records.')}>Open {admin ? 'operations queue' : 'review queue'} <ArrowRight size={14}/></button></section>
      <section className="surface-card completeness-card"><div className="card-heading"><div><h2>Data readiness</h2><p>Defined required fields across active products</p></div><button className="icon-button bordered" onClick={() => onAction('Readiness definition: 8 required product fields + required material and supplier links.')} aria-label="Readiness calculation details"><CircleHelp size={16}/></button></div><div className="readiness-figure"><div className="donut"><div><b>{admin ? '74' : '82'}%</b><small>complete</small></div></div><div className="readiness-legend"><span><i className="legend-green"/>Complete <b>{admin ? '146' : '20'}</b></span><span><i className="legend-amber"/>In progress <b>{admin ? '34' : '3'}</b></span><span><i className="legend-gray"/>Not started <b>{admin ? '18' : '1'}</b></span></div></div><div className="definition-note"><InfoDot/> Readiness is operational completeness, not a compliance score.</div></section></div>
    <div className="overview-columns lower"><section className="surface-card"><div className="card-heading"><div><h2>Recent activity</h2><p>Latest changes in your workspace</p></div><button className="text-action" onClick={() => onAction('Recent activity history is a demo view.')}>Activity log <ArrowRight size={14}/></button></div><div className="activity-list"><ActivityItem initials="IW" name="Indigo Weaves" action="submitted material composition details" time="Today, 10:42" tone="sage"/><ActivityItem initials="AK" name="Ananya Kapoor" action="updated Field overshirt passport draft" time="Yesterday, 16:18" tone="lavender"/><ActivityItem initials="GF" name="Greenloop Fibres" action="uploaded facility process declaration" time="Yesterday, 11:05" tone="peach"/></div></section><section className="surface-card quick-actions"><div className="card-heading"><div><h2>Quick actions</h2><p>Common tasks to keep work moving</p></div></div><div className="quick-grid"><button onClick={onCreate}><span className="quick-icon green"><Package size={16}/></span><b>Add a product</b><small>Create a product record</small><ArrowUpRight size={14}/></button><button onClick={() => onAction('Supplier invitation flow opened in demo mode.')}><span className="quick-icon blue"><Users size={16}/></span><b>Invite a supplier</b><small>Start a data request</small><ArrowUpRight size={14}/></button><button onClick={() => onAction('Passport builder preview opened.')}><span className="quick-icon violet"><Fingerprint size={16}/></span><b>Build a passport</b><small>Choose public fields</small><ArrowUpRight size={14}/></button><button onClick={() => onAction('Upload panel preview opened.')}><span className="quick-icon amber"><Upload size={16}/></span><b>Upload evidence</b><small>Link a supporting file</small><ArrowUpRight size={14}/></button></div></section></div>
    <div className="workspace-footer-card"><div><span className="small-shield"><ShieldCheck size={17}/></span><div><b>Keep information clear and useful</b><p>Every relationship can show where information came from and whether it has been reviewed.</p></div></div><button onClick={() => onAction('Opening provenance guide (demo action).')}>How data states work <ArrowUpRight size={14}/></button></div>
  </>;
}
function InfoDot() { return <span className="info-dot">i</span>; }
function ActivityItem({ initials, name, action, time, tone }: { initials: string; name: string; action: string; time: string; tone: string }) { return <div className="activity-item"><span className={`activity-avatar ${tone}`}>{initials}</span><div><p><b>{name}</b> {action}</p><small>{time}</small></div><MoreHorizontal size={16}/></div>; }

function TraceabilityBanner({ onAction }: { onAction: (message: string) => void }) { return <section className="feature-banner trace-banner"><div className="banner-copy"><span className="banner-kicker"><Network size={14}/> RELATIONSHIP MAP</span><h2>Trace products through the information you have.</h2><p>Follow each product through material, supplier and production relationships. Gaps stay visible until supported.</p><div className="trace-legend"><span><i className="line-solid"/> Evidence-supported</span><span><i className="line-dashed"/> Reported</span><span><i className="line-missing"/> Missing link</span></div></div><div className="trace-visual"><div className="trace-node product-node"><Package size={16}/><span><b>Field overshirt</b><small>AT-2048 · product</small></span><span className="node-state">Product</span></div><div className="trace-connect"><i/><small>component</small></div><div className="trace-node material-node"><Boxes size={16}/><span><b>Organic cotton jersey</b><small>Fabric · 100% cotton</small></span><span className="node-state verified">Reviewed</span></div><div className="trace-branch"><i/><span/></div><div className="trace-node supplier-node"><Building2 size={16}/><span><b>Indigo Weaves Pvt Ltd</b><small>Supplier · India</small></span><span className="node-state evidence">Evidence-linked</span></div><button className="trace-link-button" onClick={() => onAction('Traceability canvas is an illustrative preview; records are not connected to backend data.')}>Open relationship map <ArrowUpRight size={13}/></button></div></section>; }
function PassportBanner({ onAction }: { onAction: (message: string) => void }) { return <section className="feature-banner passport-banner"><div><span className="banner-kicker"><Fingerprint size={14}/> PASSPORT WORKFLOW</span><h2>Turn reviewed product data into an approved public view.</h2><p>Choose fields, preview the public page, record customer approval and publish a versioned snapshot.</p><div className="passport-steps"><span className="done"><Check size={12}/> Select fields</span><i/><span className="done"><Check size={12}/> Preview</span><i/><span className="current">3 Approve</span><i/><span>4 Publish</span></div></div><div className="passport-preview-card"><div className="preview-bar"><span/><span/><span/><small>PUBLIC PREVIEW</small></div><div className="mini-product-art"><span>ATELIER / TEXTILES</span><div className="shirt-shape"/></div><div className="mini-passport-content"><span className="mini-product-tag">APPAREL · SHIRT</span><b>Field overshirt</b><small>Style AT-2048</small><div><span>Material composition</span><b>2 approved components</b></div><div><span>Product information</span><b>Updated 01 Dec 2026</b></div></div><Link href="/p/demo-field-overshirt" className="passport-preview-link">Open public preview <ExternalLink size={12}/></Link></div></section>; }
function IdentifierBanner({ onAction }: { onAction: (message: string) => void }) { return <section className="identifier-banner"><div className="identifier-copy"><span className="banner-kicker"><QrCode size={14}/> PRODUCT IDENTITY</span><h2>One persistent destination. Choose the right level.</h2><p>Start with style or batch identifiers; item-level serialisation can be introduced when needed.</p><div className="scope-chips"><span><Package size={13}/> Style-level</span><span><Boxes size={13}/> Batch / lot</span><span className="disabled-chip">Individual item · later</span></div></div><div className="qr-preview"><div className="fake-qr"><div/><div/><div/></div><div><b>AT-2048-B03</b><small>Batch-level · Active in demo</small><button onClick={() => onAction('QR download preview. No persistent identifier is issued in this frontend demo.')}>Download QR <Download size={12}/></button></div></div></section>; }

function Reports({ onAction }: { onAction: (message: string) => void }) { const reports = [
  ['Product data completeness', 'Required fields and material/supplier links for active products.', '20 of 24 products complete', 'View report', Package],
  ['Supplier onboarding', 'Invitation, submission and review status by supplier.', '14 approved · 3 in progress', 'View suppliers', Users],
  ['Missing information', 'Records with required values or relationships still missing.', '9 open data gaps', 'Review gaps', Network],
  ['Document expiry', 'Accepted evidence with an expiry date in the selected period.', '2 expiring in 90 days', 'Open documents', FileCheck2],
  ['Passport publication', 'Draft, approval and publication state by product.', '6 published · 2 drafts', 'View passports', Fingerprint],
  ['Recent activity', 'Workspace changes with actor and timestamp.', '18 events this month', 'Open activity', Activity],
]; return <><div className="report-note"><InfoDot/><span>Completeness measures configured data fields and links only. It is not a compliance, safety, sustainability or certification score.</span><button onClick={() => onAction('Definition version 1 counts 8 required product fields, declared materials, supplier links, and review state.')}>View calculation definition <ArrowUpRight size={12}/></button></div><div className="report-grid">{reports.map(([name, description, metric, action, Icon]) => { const ReportIcon = Icon as typeof Package; return <button className="report-card" key={String(name)} onClick={() => onAction(`${String(name)} opened in demo preview.`)}><div className="report-card-top"><span><ReportIcon size={18}/></span><MoreHorizontal size={16}/></div><h2>{String(name)}</h2><p>{String(description)}</p><div className="report-metric">{String(metric)}</div><div className="report-action">{String(action)} <ArrowRight size={14}/></div></button>; })}</div><div className="report-export"><div><h3>Need a customer-ready snapshot?</h3><p>Export a dated view of these operational records for your team.</p></div><button className={buttonVariants({ className: 'primary' })} onClick={() => onAction('Report export queued in demo mode.')}><Download size={15}/> Export report</button></div></>; }

function SettingsPanel({ admin, onAction }: { admin: boolean; onAction: (message: string) => void }) { return <div className="settings-layout"><aside className="settings-menu">{['Company profile', 'Workspace preferences', 'Passport defaults', 'Data visibility', 'Notifications'].map((item, i) => <button key={item} className={i === 0 ? 'selected' : ''} onClick={() => onAction(`${item} settings preview selected.`)}>{item}{i === 0 && <ChevronRight size={14}/>}</button>)}</aside><section className="settings-form surface-card"><div className="settings-heading"><div><h2>{admin ? 'Platform profile' : 'Company profile'}</h2><p>Keep the organisation details used across this workspace up to date.</p></div><span className="read-only-badge">Demo preview</span></div><div className="org-logo-row"><span className="org-logo">AT</span><div><b>{admin ? 'Supply / Product' : 'Aarav Textiles Export'}</b><small>{admin ? 'Platform operator' : 'Textile manufacturing & export'}</small></div><button className="button secondary small" onClick={() => onAction('Logo upload is a preview action.')}>Change logo</button></div><div className="settings-fields"><Field label="Company name" value={admin ? 'Supply / Product' : 'Aarav Textiles Export'}/><Field label="Business email" value={admin ? 'operations@example.com' : 'ananya@aaravtextiles.example'}/><Field label="Country" value="India"/><Field label="Website" value="www.aaravtextiles.example"/><Field label="Industry" value="Textiles & apparel"/><Field label="Primary contact" value="Ananya Kapoor"/></div><div className="settings-divider"/><div className="settings-heading"><div><h2>Information sharing</h2><p>Control which fields can be included in public passport drafts.</p></div></div><div className="toggle-row"><span><b>Require customer approval before publication</b><small>Every passport version requires an authorized customer review.</small></span><button className="toggle on" aria-label="Approval required enabled" onClick={() => onAction('Approval setting is enabled in this demo.')}/></div><div className="toggle-row"><span><b>Show supplier names publicly</b><small>Individual supplier names remain hidden by default.</small></span><button className="toggle" aria-label="Supplier names publicly disabled" onClick={() => onAction('Supplier name visibility is disabled in this demo.')}/></div><div className="settings-actions"><span>Last updated 28 Nov 2026</span><button className={buttonVariants({ className: 'primary' })} onClick={() => onAction('Settings saved in this local preview only.')}>Save changes</button></div></section></div>; }
function Field({ label, value }: { label: string; value: string }) { return <label className="settings-field"><span>{label}</span><input defaultValue={value} /></label>; }

function CreateModal({ section, admin, onClose, onSave }: { section: string; admin: boolean; onClose: () => void; onSave: (values: Record<string, string>) => void }) {
  const [values, setValues] = useState<Record<string, string>>({});
  const labels: Record<string, [string, string]> = { products: ['Product name', 'Style code'], suppliers: ['Supplier name', 'Supplier category'], materials: ['Material name', 'Material type'], documents: ['Document name', 'Document type'], requests: ['Request title', 'Supplier'], clients: ['Company name', 'Primary contact'], clients2: ['Company name', 'Primary contact'], users: ['User name', 'Work email'], passports: ['Product name', 'Passport schema'], identifiers: ['Identifier target', 'Identification level'], traceability: ['Product or material', 'Relationship type'], tasks: ['Task title', 'Client workspace'], overview: admin ? ['Company name', 'Primary contact'] : ['Product name', 'Style code'] };
  const fieldLabels = labels[section] ?? ['Record name', 'Details'];
  const title = ({ products: 'Add a product', suppliers: 'Add a supplier', materials: 'Add a material', documents: 'Upload a document', requests: 'Create data request', clients: 'Create client workspace', users: 'Invite a workspace user', passports: 'Start a passport draft', identifiers: 'Create product identifier', traceability: 'Add a relationship', tasks: 'Create an operations task' } as Record<string, string>)[section] ?? (admin ? 'Create client workspace' : 'Create a record');
  return <div className="modal-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><form className="create-modal" onSubmit={event => { event.preventDefault(); onSave(values); }}><div className="modal-header"><div><span className="modal-icon"><Plus size={18}/></span><div><h2>{title}</h2><p>Demo only · Changes stay in this browser session.</p></div></div><button type="button" className="icon-button" onClick={onClose} aria-label="Close dialog"><X size={18}/></button></div><div className="modal-body"><label className="modal-field"><span>{fieldLabels[0]} <i>*</i></span><input autoFocus required placeholder={`Enter ${fieldLabels[0].toLowerCase()}`} value={values.name ?? ''} onChange={event => setValues({ ...values, name: event.target.value })}/></label><label className="modal-field"><span>{fieldLabels[1]}</span>{section === 'identifiers' ? <select value={values.primary ?? 'Style-level'} onChange={event => setValues({ ...values, primary: event.target.value })}><option>Style-level</option><option>Batch / lot</option></select> : <input placeholder={`Enter ${fieldLabels[1].toLowerCase()}`} value={values.primary ?? ''} onChange={event => setValues({ ...values, primary: event.target.value })}/>}</label>{['products', 'materials', 'suppliers', 'documents', 'requests'].includes(section) && <label className="modal-field"><span>{section === 'products' ? 'Product description' : section === 'documents' ? 'Link to record' : section === 'requests' ? 'Due date' : 'Notes'}</span><textarea placeholder="Optional details" value={values.extra ?? ''} onChange={event => setValues({ ...values, extra: event.target.value })}/></label>}<div className="modal-demo-note"><AlertCircle size={15}/><span>This is a frontend prototype. Data is not saved to a server or shared with other users.</span></div></div><div className="modal-actions"><button type="button" className="button secondary" onClick={onClose}>Cancel</button><button className={buttonVariants({ className: 'primary' })} type="submit"><Check size={15}/>{section === 'documents' ? 'Add document preview' : section === 'users' ? 'Preview invitation' : 'Create draft'}</button></div></form></div>;
}
function RecordDrawer({ row, section, onClose, onAction }: { row: Row; section: string; onClose: () => void; onAction: (message: string) => void }) { return <div className="drawer-backdrop" onMouseDown={event => { if (event.target === event.currentTarget) onClose(); }}><aside className="record-drawer"><div className="drawer-top"><span className="drawer-kicker">{section.replace('-', ' ').toUpperCase()} RECORD</span><button className="icon-button bordered" onClick={onClose} aria-label="Close record details"><X size={17}/></button></div><div className="drawer-identity"><span className="drawer-avatar">{row.initials ?? row.title.slice(0, 2).toUpperCase()}</span><div><h2>{row.title}</h2><p>Demo record · Aarav Textiles Export</p></div></div><Status value={row.status}/><div className="drawer-section"><h3>Record details</h3>{row.cells.map((value, i) => <div className="drawer-detail" key={i}><span>{demoData[section]?.columns[i + 1] ?? `Detail ${i + 1}`}</span><b>{value}</b></div>)}</div><div className="drawer-section"><h3>Information provenance</h3><div className="provenance-card"><ShieldCheck size={16}/><span><b>Demo record state</b><small>Example values only; no evidence has been validated.</small></span></div></div><div className="drawer-section"><h3>Recent activity</h3><div className="drawer-activity"><Clock3 size={15}/><span>Example record opened<small>Today · Local preview</small></span></div></div><div className="drawer-actions"><button className="button secondary" onClick={() => onAction('Edit view is a preview interaction.')}>Edit record</button><button className={buttonVariants({ className: 'primary' })} onClick={() => onAction('Record action completed in preview only.')}>More actions <ChevronDown size={14}/></button></div></aside></div>; }
