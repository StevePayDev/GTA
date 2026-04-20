import * as React from 'react';
import { cn } from '@/lib/utils';

export const Input = React.forwardRef<HTMLInputElement, React.InputHTMLAttributes<HTMLInputElement>>(
  ({ className, ...props }, ref) => (
    <input
      ref={ref}
      className={cn(
        'flex h-10 w-full rounded-md bg-white/[0.04] border border-white/10 px-3 py-2 text-sm',
        'placeholder:text-white/40 text-white',
        'focus:outline-none focus:border-neon-pink/50 focus:bg-white/[0.06] focus:ring-2 focus:ring-neon-pink/20',
        'transition-colors duration-200',
        'disabled:opacity-50 disabled:pointer-events-none',
        className,
      )}
      {...props}
    />
  ),
);
Input.displayName = 'Input';
