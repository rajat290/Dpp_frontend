import type { ReactNode } from 'react';

type StatusBadgeProps = { tone?: 'neutral' | 'info' | 'success' | 'warning' | 'danger'; children: ReactNode };

export function StatusBadge({ tone = 'neutral', children }: StatusBadgeProps) {
  return <span className={`ft-status-badge ft-status-${tone}`}><span className="ft-status-dot" aria-hidden="true" />{children}</span>;
}
