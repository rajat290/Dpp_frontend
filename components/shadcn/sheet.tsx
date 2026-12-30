'use client';

import type { ComponentProps } from 'react';
import * as SheetPrimitive from '@radix-ui/react-dialog';
import { X } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

/* shadcn Sheet, restyled: right-hand paper drawer with a slate wash. */
export const Sheet = SheetPrimitive.Root;
export const SheetTrigger = SheetPrimitive.Trigger;
export const SheetClose = SheetPrimitive.Close;

export function SheetContent({ className, children, title, ...props }: ComponentProps<typeof SheetPrimitive.Content> & { title: string }) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Overlay className="fixed inset-0 z-[110] bg-foreground/35" />
      <SheetPrimitive.Content
        aria-describedby={undefined}
        className={cn('fixed inset-y-0 right-0 z-[120] flex w-[min(360px,88vw)] flex-col gap-1 overflow-y-auto border-l border-border bg-background p-5', className)}
        {...props}
      >
        <div className="mb-3 flex items-center justify-between">
          <SheetPrimitive.Title className="m-0 text-sm font-bold text-muted-foreground">{title}</SheetPrimitive.Title>
          <SheetPrimitive.Close className="grid size-11 cursor-pointer place-items-center rounded-lg border border-input bg-card" aria-label="Close navigation menu">
            <X size={20} />
          </SheetPrimitive.Close>
        </div>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  );
}
