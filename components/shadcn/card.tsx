import type { ComponentProps } from 'react';
import { cn } from '@/lib/utils';

/* shadcn Card, restyled: hairline border, 16px radius, no shadow. */
export function Card({ className, ...props }: ComponentProps<'div'>) {
  return <div className={cn('rounded-2xl border border-border bg-card p-7 text-foreground max-sm:p-5', className)} {...props} />;
}
