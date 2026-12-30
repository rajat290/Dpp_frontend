import { Check, FileCheck2, QrCode } from '@/components/ui/icons';

/*
 * Small illustrations of single product ideas, so each section looks different.
 * Everything in them is made-up sample data with generic names.
 */

type Tone = 'ok' | 'wait' | 'gap';

function Frame({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <figure className="v-card">
      <div className="v-head"><b>{title}</b><span>{note}</span></div>
      {children}
      <figcaption>Illustration · sample data</figcaption>
    </figure>
  );
}

const Status = ({ tone, children }: { tone: Tone; children: React.ReactNode }) => <em className={`v-status v-${tone}`}>{children}</em>;

export function RequestsVisual() {
  const rows: [string, string, string, Tone][] = [
    ['Fibre composition', 'Yarn spinner · due 12 May', 'Accepted', 'ok'],
    ['Dyeing process details', 'Processor · due 18 May', 'In review', 'wait'],
    ['Origin declaration', 'Fabric mill · due 9 May', 'Overdue', 'gap'],
    ['Trim specification', 'Trim supplier · due 24 May', 'Requested', 'wait'],
  ];
  return (
    <Frame title="Supplier requests" note="4 open items">
      <ul className="v-list">
        {rows.map(([item, meta, state, tone]) => <li key={item}><div><b>{item}</b><span>{meta}</span></div><Status tone={tone}>{state}</Status></li>)}
      </ul>
    </Frame>
  );
}

export function ChainVisual() {
  const stages: [string, string, string, Tone][] = [
    ['Fibre', 'Organic cotton', 'Evidence accepted', 'ok'],
    ['Yarn', 'Combed cotton yarn', 'Document missing', 'gap'],
    ['Fabric', 'Single jersey knit', 'Evidence received', 'ok'],
    ['Garment', 'Crew neck T-shirt', 'Production recorded', 'ok'],
  ];
  return (
    <Frame title="Fibre to garment" note="Order PO-1042">
      <ol className="v-chain">
        {stages.map(([stage, what, state, tone]) => (
          <li key={stage} className={`v-${tone}`}><i>{tone === 'gap' ? '!' : <Check size={16} />}</i><div><span>{stage}</span><b>{what}</b></div><Status tone={tone}>{state}</Status></li>
        ))}
      </ol>
    </Frame>
  );
}

export function EvidenceVisual() {
  const files: [string, string, string, Tone][] = [
    ['Material declaration.pdf', 'Fabric · Single jersey knit', 'Reviewed', 'ok'],
    ['Test report.pdf', 'Product · Crew neck T-shirt', 'Reviewed', 'ok'],
    ['Scope certificate.pdf', 'Supplier · Yarn spinner', 'Expires soon', 'wait'],
  ];
  return (
    <Frame title="Documents & evidence" note="Linked to records">
      <ul className="v-list">
        {files.map(([file, link, state, tone]) => <li key={file}><FileCheck2 size={28} /><div><b>{file}</b><span>{link}</span></div><Status tone={tone}>{state}</Status></li>)}
      </ul>
    </Frame>
  );
}

export function PassportVisual() {
  return (
    <figure className="v-phone">
      <div>
        <div className="v-product">
          <svg viewBox="0 0 120 100" aria-hidden="true"><path d="M42 8 18 20 6 42l18 8 6-9v51h60V41l6 9 18-8-12-22L78 8c-3 8-10 12-18 12S45 16 42 8Z" fill="currentColor" /></svg>
        </div>
        <span>Product passport</span>
        <b>Crew neck T-shirt</b>
        <dl>
          <div><dt>Composition</dt><dd>100% organic cotton</dd></div>
          <div><dt>Made in</dt><dd>India</dd></div>
          <div><dt>Care</dt><dd>Wash at 30°C</dd></div>
        </dl>
        <p><QrCode size={40} /> Scan the label to open this page</p>
      </div>
      <figcaption>Illustration · sample data</figcaption>
    </figure>
  );
}
