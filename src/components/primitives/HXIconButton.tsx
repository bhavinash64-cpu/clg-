import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXIconButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  'aria-label'?: string;
}

const HXIconButton = React.forwardRef<
  HTMLButtonElement,
  HXIconButtonProps
>(({ 
  children, 
  variant = 'outline', 
  size = 'md', 
  className = '',
  onClick,
  disabled = false,
  ...props
}, ref) => {
  const variantConfig = {
    primary: {
      bg: 'bg-primary',
      fg: 'text-primary-foreground',
      hover: 'hover:bg-primary/90',
      border: '',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    },
    secondary: {
      bg: 'bg-muted',
      fg: 'text-muted-foreground',
      hover: 'hover:bg-muted/80',
      border: '',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    },
    outline: {
      bg: 'bg-transparent',
      fg: 'text-muted-foreground',
      hover: 'hover:bg-muted/5',
      border: 'border border-muted/20',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed disabled:border-transparent'
    },
    ghost: {
      bg: 'bg-transparent',
      fg: 'text-muted-foreground',
      hover: 'hover:bg-transparent',
      border: '',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    }
  }[variant];

  const sizeConfig = {
    sm: { px: 'px-2', py: 'py-1', text: 'text-xs' },
    md: { px: 'px-3', py: 'py-1.5', text: 'text-sm' },
    lg: { px: 'px-4', py: 'py-2', text: 'text-base' }
  }[size];

  return (
    <motion.button
      ref={ref}
      disabled={disabled}
      onClick={!disabled ? onClick : undefined}
      whileTap={{ scale: 0.92 }}
      className={cn(
        'flex items-center justify-center gap-1.5 press transition-all duration-200',
        'rounded-md',
        variantConfig.bg,
        variantConfig.fg,
        variantConfig.hover,
        variantConfig.border,
        variantConfig.disabled,
        sizeConfig.px,
        sizeConfig.py,
        sizeConfig.text,
        className
      )}
      {...props}
    >
      {children}
    </motion.button>
  );
});

HXIconButton.displayName = 'HXIconButton';

export { HXIconButton };