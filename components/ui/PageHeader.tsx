import type { ReactNode } from 'react';

type PageHeaderProps = { eyebrow?: string; title: string; description?: string; actions?: ReactNode };

export function PageHeader({ eyebrow, title, description, actions }: PageHeaderProps) {
  return <header className="ft-page-header">
    <div className="ft-page-heading">{eyebrow ? <span className="ft-page-eyebrow">{eyebrow}</span> : null}<h1>{title}</h1>{description ? <p>{description}</p> : null}</div>
    {actions ? <div className="ft-page-actions">{actions}</div> : null}
  </header>;
}
