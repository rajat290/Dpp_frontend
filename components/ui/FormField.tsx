import type { InputHTMLAttributes, ReactNode } from 'react';

type FormFieldProps = InputHTMLAttributes<HTMLInputElement> & { label: string; hint?: string; error?: string; trailing?: ReactNode };

export function FormField({ id, label, hint, error, trailing, ...inputProps }: FormFieldProps) {
  const fieldId = id ?? inputProps.name ?? label.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const hintId = hint ? fieldId + '-hint' : undefined;
  const errorId = error ? fieldId + '-error' : undefined;
  return <div className="ft-form-field">
    <label htmlFor={fieldId}>{label}{inputProps.required ? <span aria-hidden="true"> *</span> : null}</label>
    <div className="ft-input-wrap"><input id={fieldId} aria-invalid={Boolean(error)} aria-describedby={[hintId,errorId].filter(Boolean).join(' ') || undefined} {...inputProps}/>{trailing ? <span className="ft-input-trailing">{trailing}</span> : null}</div>
    {hint ? <small id={hintId}>{hint}</small> : null}
    {error ? <small className="ft-field-error" id={errorId} role="alert">{error}</small> : null}
  </div>;
}
