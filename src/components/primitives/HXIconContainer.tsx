import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface HXIconContainerProps {
  children: ReactNode;
  variant?: 'primary' | 'success' | 'warning' | 'error' | 'info' | 'muted';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

const HXIconContainer = React.forwardRef<
  HTMLDivElement,
  HXIconContainerProps
>(({ 
  children, 
  variant = 'muted',
  size = 'md',
  className = '',
  ...props
}, ref) => {
  const sizeConfig = {
    sm: 'w-6 h-6',
    md: 'w-8 h-8',
    lg: 'w-10 h-10',
  }[size];

  const variantConfig = {
    primary: { bg: 'bg-blue-50', color: 'text-blue-600' },
    success: { bg: 'bg-green-50', color: 'text-green-600' },
    warning: { bg: 'bg-amber-50', color: 'text-amber-600' },
    error: { bg: 'bg-red-50', color: 'text-red-600' },
    info: { bg: 'bg-sky-50', color: 'text-sky-600' },
    muted: { bg: 'bg-slate-100', color: 'text-slate-500' },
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
        sizeConfig,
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