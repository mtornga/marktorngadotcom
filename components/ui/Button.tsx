import { ButtonHTMLAttributes, forwardRef } from 'react';
import { cn } from '@/lib/utils';

export type ButtonVariant = 'primary' | 'secondary' | 'accent';
export type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  asChild?: boolean;
  href?: string;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', children, href, ...props }, ref) => {
    const variantClasses = {
      primary: 'neo-button-primary',
      secondary: 'neo-button-secondary',
      accent: 'neo-button-accent',
    };

    const sizeClasses = {
      sm: 'text-[11px] px-3 py-1.5',
      md: 'text-xs px-4 py-2.5',
      lg: 'text-xs px-5 py-3',
    };

    const classes = cn(
      variantClasses[variant],
      sizeClasses[size],
      className
    );

    if (href) {
      const isExternal = href.startsWith('http');
      return (
        <a
          href={href}
          className={classes}
          {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          {...(props as React.AnchorHTMLAttributes<HTMLAnchorElement>)}
        >
          {children}
        </a>
      );
    }

    return (
      <button ref={ref} className={classes} {...props}>
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;
