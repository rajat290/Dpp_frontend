import { PageHeader } from '@/components/ui/PageHeader';
import { Button } from '@/components/ui/Button';
import { StatusBadge } from '@/components/ui/StatusBadge';
import { Panel } from '@/components/ui/Panel';
import { FormField } from '@/components/ui/FormField';
import { Plus, Search } from '@/components/ui/icons';

export default function DesignSystemPreviewPage() {
  return <div className="ft-design-preview">
    <PageHeader eyebrow="Platform foundations" title="Design system" description="A living reference for FibraTrace interface components, interaction states and visual standards." actions={<Button disabled leadingIcon={<Plus size={15}/>}>Primary button</Button>}/>
    <div className="ft-preview-grid">
      <Panel title="Status and workflow" description="Status always includes a readable label, not color alone.">
        <div className="ft-preview-row"><StatusBadge tone="success">Evidence accepted</StatusBadge><StatusBadge tone="warning">Under review</StatusBadge><StatusBadge tone="info">Submitted</StatusBadge><StatusBadge tone="danger">Changes required</StatusBadge><StatusBadge>Draft</StatusBadge></div>
      </Panel>
      <Panel title="Button hierarchy" description="Visual examples of the available action hierarchy. These specimen buttons are disabled.">
        <div className="ft-preview-row"><Button disabled>Primary</Button><Button disabled variant="secondary">Secondary</Button><Button disabled variant="tertiary">Tertiary</Button><Button disabled variant="danger">Destructive</Button></div>
      </Panel>
      <Panel title="Form controls" description="Persistent labels, clear hints and validation-ready structure.">
        <div className="ft-preview-form"><FormField label="Supplier name" placeholder="Enter organization name" hint="Use the registered organization name."/><FormField label="Contact email" type="email" placeholder="name@company.com" required/><FormField label="Reference ID" defaultValue="FT-2048" readOnly trailing={<Search size={15}/>} /></div>
      </Panel>
      <Panel title="Operational record" description="A compact example of information hierarchy for a supplier record.">
        <div className="ft-preview-record"><div><span className="ft-preview-label">SUPPLIER ID · SUP-0018</span><strong>Kaveri Spinning Mills</strong><small>Yarn supplier · Coimbatore, India</small></div><StatusBadge tone="success">Connected</StatusBadge></div>
        <div className="ft-preview-meta"><span>Products linked<strong>12</strong></span><span>Evidence records<strong>08</strong></span><span>Last updated<strong>06 Dec 2026</strong></span></div>
      </Panel>
    </div>
    <p className="ft-preview-footnote">Illustrative component specimen. Example records are fictional and do not represent live customer data.</p>
  </div>;
}
