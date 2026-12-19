import { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  hover?: boolean;
  shadowOffset?: number;
  padding?: 'sm' | 'md' | 'lg';
}

export default function Card({
  children,
  className,
  hover = true,
  padding = 'md',
  ...props
}: CardProps) {
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-5 md:p-6',
    lg: 'p-6 md:p-8',
  };

  return (
    <div
      className={cn(
        'sheet-card',
        paddingClasses[padding],
        !hover && 'hover:border-rule hover:shadow-none',
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
