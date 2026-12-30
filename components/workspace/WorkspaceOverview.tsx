'use client';

import Link from 'next/link';
import { Activity, ArrowRight, Boxes, Building2, ClipboardList, FileCheck2, GitBranch, Package, QrCode, ShieldCheck } from '@/components/ui/icons';

type Row = Record<string, unknown>;
type Props = { metrics: Row; definitions: Row; recentActivity: Row[] };

const metricItems = [
  { label: 'Products', key: 'products', detail: 'Product records', href: '/workspace/products', icon: Package },
  { label: 'Suppliers', key: 'suppliers', detail: 'Supplier relationships', href: '/workspace/suppliers', icon: Building2 },
  { label: 'Materials', key: 'materials', detail: 'Material records', href: '/workspace/materials', icon: Boxes },
  { label: 'Documents', key: 'documents', detail: 'Evidence records', href: '/workspace/documents', icon: FileCheck2 },
  { label: 'Open requests', key: 'openRequests', detail: 'Awaiting supplier action', href: '/workspace/requests', icon: ClipboardList },
  { label: 'Traceability gaps', key: 'traceabilityGaps', detail: 'Relationships to review', href: '/workspace/traceability', icon: GitBranch },
];

function display(value: unknown) {
  if (value === null || value === undefined || value === '') return '0';
  return typeof value === 'number' ? value.toLocaleString() : String(value);
}
function activityDate(value: unknown) {
  if (typeof value !== 'string' || !value) return 'Date unavailable';
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? value : new Intl.DateTimeFormat(undefined, { dateStyle: 'medium', timeStyle: 'short' }).format(date);
}

export function WorkspaceOverview({ metrics, definitions, recentActivity }: Props) {
  const hasActivity = recentActivity.length > 0;
  return <div className="ft-overview">
    <header className="ft-overview-heading">
      <div>
        <span className="ft-overview-kicker">YOUR OPERATIONS AT A GLANCE</span>
        <h1>Workspace overview</h1>
        <p>A live view of your product records, supplier network and data collection activity.</p>
      </div>
      <div className="ft-overview-actions">
        <Link className="ft-overview-button ft-overview-button-primary" href="/workspace/products"><Package size={16}/> Add a product</Link>
        <Link className="ft-overview-button" href="/workspace/requests"><ClipboardList size={16}/> New data request</Link>
      </div>
    </header>

    <section className="ft-overview-intro" aria-label="Workspace operating principle">
      <div className="ft-overview-intro-icon"><ShieldCheck size={21}/></div>
      <div><strong>Build a reliable product record, one evidence-backed step at a time.</strong><p>Connect products to materials, suppliers and supporting documents. Review submitted information before using it in a product passport.</p></div>
      <Link href="/workspace/traceability">Explore traceability <ArrowRight size={15}/></Link>
    </section>

    <section className="ft-overview-section">
      <div className="ft-overview-section-heading"><div><span>WORKSPACE DATA</span><h2>Portfolio snapshot</h2></div><small>Live counts from your workspace</small></div>
      <div className="ft-overview-metrics">
        {metricItems.map((item) => {
          const Icon = item.icon;
          return <Link className="ft-overview-metric" href={item.href} key={item.key}>
            <span className="ft-overview-metric-icon"><Icon size={18}/></span>
            <span className="ft-overview-metric-copy"><span>{item.label}</span><strong>{display(metrics[item.key])}</strong><small>{String(definitions[item.key] || item.detail)}</small></span>
            <ArrowRight className="ft-overview-metric-arrow" size={16}/>
          </Link>;
        })}
      </div>
      <p className="ft-overview-footnote">These figures describe operational records and workflow activity. They are not compliance, certification, environmental or sustainability scores.</p>
    </section>

    <section className="ft-overview-lower">
      <article className="ft-overview-panel ft-overview-journey">
        <div className="ft-overview-panel-heading"><div><span>HOW YOUR DATA CONNECTS</span><h2>From product to passport</h2></div><span className="ft-overview-panel-mark"><GitBranch size={17}/></span></div>
        <p className="ft-overview-panel-description">Build the connected record behind each product. Each step can be reviewed independently before information is shared.</p>
        <ol className="ft-overview-steps">
          <li><span className="ft-overview-step-icon"><Package size={17}/></span><span><strong>Product</strong><small>Identity, SKU and product details</small></span><Link href="/workspace/products" aria-label="Open products"><ArrowRight size={15}/></Link></li>
          <li><span className="ft-overview-step-icon"><Boxes size={17}/></span><span><strong>Materials</strong><small>Composition, origin and components</small></span><Link href="/workspace/materials" aria-label="Open materials"><ArrowRight size={15}/></Link></li>
          <li><span className="ft-overview-step-icon"><Building2 size={17}/></span><span><strong>Suppliers</strong><small>Facilities and supplier relationships</small></span><Link href="/workspace/suppliers" aria-label="Open suppliers"><ArrowRight size={15}/></Link></li>
          <li><span className="ft-overview-step-icon"><FileCheck2 size={17}/></span><span><strong>Evidence review</strong><small>Documents, source and review history</small></span><Link href="/workspace/documents" aria-label="Open documents"><ArrowRight size={15}/></Link></li>
          <li><span className="ft-overview-step-icon"><QrCode size={17}/></span><span><strong>Product passport</strong><small>Prepare, approve and publish a version</small></span><Link href="/workspace/passports" aria-label="Open product passports"><ArrowRight size={15}/></Link></li>
        </ol>
      </article>

      <article className="ft-overview-panel ft-overview-activity">
        <div className="ft-overview-panel-heading"><div><span>RECENT CHANGES</span><h2>Workspace activity</h2></div><span className="ft-overview-panel-mark"><Activity size={17}/></span></div>
        {hasActivity ? <ol className="ft-overview-activity-list">{recentActivity.slice(0, 7).map((item, index) => {
          const action = String(item.action || 'Workspace event');
          const target = [item.targetType, item.targetName].filter(Boolean).map(String).join(' · ');
          return <li key={String(item.id || item.occurredAt || index)}><span className="ft-overview-activity-dot"/><div><strong>{action.replaceAll('_', ' ')}</strong>{target ? <small>{target}</small> : null}<time>{activityDate(item.occurredAt)}</time></div></li>;
        })}</ol> : <div className="ft-overview-empty"><span><Activity size={20}/></span><strong>No activity to show yet</strong><p>As your team adds products, suppliers and evidence, recent changes will appear here.</p><Link href="/workspace/products">Start with a product <ArrowRight size={14}/></Link></div>}
      </article>
    </section>
  </div>;
}
