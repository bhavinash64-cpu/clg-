import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HXIconContainerProps {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'muted';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const HXIconContainer = React.forwardRef<
  HTMLElement,
  HXIconContainerProps
>(({ 
  children, 
  variant = 'muted',
  size = 'md',
  className = '',
  ...props
}, ref) => {
  // Size definitions
  const sizeConfig = {
    sm: {
      size: 'size-6', // 1.5rem = 24px
    },
    md: {
      size: 'size-8', // 2rem = 32px
    },
    lg: {
      size: 'size-10', // 2.5rem = 40px
    }
  }[size];

  // Variant definitions - background colors for icon containers
  const variantConfig = {
    primary: {
      bg: 'bg-primary/10',
      color: 'text-primary',
    },
    success: {
      bg: 'bg-success/10',
      color: 'text-success',
    },
    warning: {
      bg: 'bg-warning/10',
      color: 'text-warning',
    },
    error: {
      bg: 'bg-error/10',
      color: 'text-error',
    },
    info: {
      bg: 'bg-info/10',
      color: 'text-info',
    },
    muted: {
      bg: 'bg-muted/5',
      color: 'text-muted-foreground',
    }
  }[variant];

  return (
    <div
      ref={ref}
      className={cn(
        'flex items-center justify-center',
        'rounded-xl',
        'transition-colors duration-200',
        variantConfig.bg,
        variantConfig.color,
        sizeConfig.size,
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
});

HXIconContainer.displayName = 'HXIconContainer';

export { HXIconContainer };