import type { HTMLAttributes, ReactNode } from 'react';

type PanelProps = HTMLAttributes<HTMLElement> & { title?: string; description?: string; actions?: ReactNode };

export function Panel({ title, description, actions, children, className = '', ...props }: PanelProps) {
  return <section className={`ft-panel${className ? ` ${className}` : ''}`} {...props}>
    {(title || description || actions) ? <header className="ft-panel-header">
      <div>{title ? <h2>{title}</h2> : null}{description ? <p>{description}</p> : null}</div>
      {actions ? <div className="ft-panel-actions">{actions}</div> : null}
    </header> : null}
    <div className="ft-panel-body">{children}</div>
  </section>;
}
