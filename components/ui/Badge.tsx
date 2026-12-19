import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

type BadgeVariant = 'default' | 'primary' | 'secondary' | 'accent';

interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
  variant?: BadgeVariant;
}

export default function Badge({
  children,
  variant = 'default',
  className,
  ...props
}: BadgeProps) {
  const variantClasses = {
    default: 'bg-paper-subtle text-ink border-rule',
    primary: 'bg-ai-950 text-paper border-ai-950',
    secondary: 'bg-[#F4E6D3] text-[#7A3512] border-[#E0B387]',
    accent: 'bg-[#E9EFE8] text-deer-800 border-[#B7C7B4]',
  };

  return (
    <span
      className={cn(
        'neo-badge',
        variantClasses[variant],
        className
      )}
      {...props}
    >
      {children}
    </span>
  );
}
