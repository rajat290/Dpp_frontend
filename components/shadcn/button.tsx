import type { ComponentProps } from 'react';
import { Slot } from '@radix-ui/react-slot';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

/* shadcn Button, restyled: 8px corners, flat sage fills, 44px targets, no shadow.
   The `button` class is only a hook for page-level width and spacing rules. */
export const buttonVariants = cva(
  'button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border text-sm font-bold transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-55 [&_svg]:shrink-0',
  {
    variants: {
      variant: {
        default: 'border-primary bg-primary text-primary-foreground hover:border-primary-hover hover:bg-primary-hover',
        outline: 'border-input bg-transparent text-foreground hover:border-primary hover:bg-card',
        secondary: 'border-secondary bg-secondary text-secondary-foreground hover:border-input hover:bg-input',
        inverse: 'border-background bg-background text-foreground hover:border-card hover:bg-card',
        link: 'border-transparent px-0 text-primary underline-offset-4 hover:underline',
      },
      size: { default: 'min-h-11 px-5', sm: 'min-h-10 px-4 text-[13px]', lg: 'min-h-12 px-6', full: 'min-h-12 w-full px-5' },
    },
    defaultVariants: { variant: 'default', size: 'default' },
  },
);

type ButtonProps = ComponentProps<'button'> & VariantProps<typeof buttonVariants> & { asChild?: boolean };

export function Button({ className, variant, size, asChild = false, ...props }: ButtonProps) {
  const Comp = asChild ? Slot : 'button';
  return <Comp className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
