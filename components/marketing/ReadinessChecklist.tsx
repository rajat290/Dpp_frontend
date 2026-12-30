'use client';

import Link from 'next/link';
import { useState } from 'react';

const groups = [
  { title: 'Product', items: ['We have a list of styles or SKUs for one product group', 'Each product has a current specification', 'Products have a stable identifier we can reuse'] },
  { title: 'Materials', items: ['We know the composition of the main materials', 'Trims and components are listed per product', 'We can tell which values are supplier-reported'] },
  { title: 'Suppliers', items: ['We have a contact for each supplier in scope', 'We know which supplier provides each material', 'Someone owns supplier follow-up'] },
  { title: 'Evidence', items: ['Declarations and certificates are collected in one place', 'Each file can be matched to a product or material', 'We review documents before relying on them'] },
  { title: 'Sharing', items: ['We know what buyers are asking us for', 'We have decided what must stay internal', 'Someone will keep the information current'] },
];
const total = groups.reduce((sum, group) => sum + group.items.length, 0);

/** Self-assessment that stays in the browser: nothing is stored or sent. */
export function ReadinessChecklist() {
  const [done, setDone] = useState<string[]>([]);
  const toggle = (item: string) => setDone(current => (current.includes(item) ? current.filter(x => x !== item) : [...current, item]));
  const percent = Math.round((done.length / total) * 100);
  const verdict = percent >= 70 ? 'You have a strong base for a passport pilot.' : percent >= 35 ? 'A focused pilot can close your main gaps.' : 'Start by mapping what you have for one product group.';
  const next = groups.find(group => group.items.some(item => !done.includes(item)));

  return (
    <div className="m-split m-flip" style={{ alignItems: 'start' }}>
      <aside className="m-panel m-deep m-sticky" style={{ border: 0 }}>
        <span className="m-label">Your score</span>
        <p style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.1, marginBottom: 14 }}>{done.length}<span style={{ fontSize: 22, color: 'var(--c-300)' }}> / {total}</span></p>
        <div className="m-meter" role="progressbar" aria-label="Readiness" aria-valuenow={percent} aria-valuemin={0} aria-valuemax={100}><div style={{ width: `${percent}%` }} /></div>
        <p style={{ marginTop: 18, fontWeight: 700 }} aria-live="polite">{verdict}</p>
        <p className="m-note" style={{ marginTop: 6 }}>{next ? `Next area to look at: ${next.title.toLowerCase()}.` : 'Every item is ticked. Let’s talk about the passport itself.'}</p>
        <Link href="/contact" className="m-btn m-btn-light" style={{ width: '100%', margin: '24px 0 16px' }}>Discuss your gaps</Link>
        <p className="m-note">A planning aid, not a compliance assessment. Your answers stay in this browser tab and are not sent anywhere.</p>
      </aside>
      <div>
        {groups.map(group => (
          <fieldset key={group.title} style={{ border: 0, padding: 0, margin: '0 0 36px' }}>
            <legend className="m-h3" style={{ marginBottom: 12, fontWeight: 700, fontSize: 20 }}>{group.title} <span className="m-note">{group.items.filter(item => done.includes(item)).length}/{group.items.length}</span></legend>
            {group.items.map(item => (
              <label key={item} className="m-check"><input type="checkbox" checked={done.includes(item)} onChange={() => toggle(item)} />{item}</label>
            ))}
          </fieldset>
        ))}
      </div>
    </div>
  );
}
