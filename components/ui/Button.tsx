import type { ButtonHTMLAttributes, ReactNode } from 'react';

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'danger';
  leadingIcon?: ReactNode;
};

export function Button({ variant = 'primary', leadingIcon, className = '', children, ...props }: ButtonProps) {
  return <button className={`ft-button ft-button-${variant}${className ? ` ${className}` : ''}`} {...props}>
    {leadingIcon ? <span className="ft-button-icon" aria-hidden="true">{leadingIcon}</span> : null}
    {children}
  </button>;
}
