'use client';

import { useState, type KeyboardEvent, type ReactNode } from 'react';

/** Underlined tabs. All panels are rendered so their text stays in the server HTML. */
export function Tabs({ label, items }: { label: string; items: { id: string; tab: string; panel: ReactNode }[] }) {
  const [active, setActive] = useState(0);

  function onKey(event: KeyboardEvent) {
    const step = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    const next = (active + step + items.length) % items.length;
    setActive(next);
    document.getElementById(`tab-${items[next].id}`)?.focus();
  }

  return (
    <div>
      <div className="m-tabs" role="tablist" aria-label={label} onKeyDown={onKey}>
        {items.map((item, i) => (
          <button key={item.id} id={`tab-${item.id}`} type="button" role="tab" aria-selected={i === active} aria-controls={`panel-${item.id}`} tabIndex={i === active ? 0 : -1} onClick={() => setActive(i)}>{item.tab}</button>
        ))}
      </div>
      {items.map((item, i) => <div key={item.id} id={`panel-${item.id}`} role="tabpanel" aria-labelledby={`tab-${item.id}`} hidden={i !== active} className="m-panel-in">{item.panel}</div>)}
    </div>
  );
}
