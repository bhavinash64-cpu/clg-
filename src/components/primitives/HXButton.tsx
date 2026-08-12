import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  loading?: boolean;
  style?: React.CSSProperties;
}

const HXButton = React.forwardRef<
  HTMLButtonElement,
  HXButtonProps
>(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  className = '',
  onClick,
  loading = false,
  style,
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
      fg: 'text-primary',
      hover: 'hover:bg-primary/5',
      border: 'border border-primary',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed disabled:border-transparent'
    },
    ghost: {
      bg: 'bg-transparent',
      fg: 'text-muted-foreground',
      hover: 'hover:bg-muted/5',
      border: '',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    },
    destructive: {
      bg: 'bg-red-600',
      fg: 'text-white',
      hover: 'hover:bg-red-700',
      border: '',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    }
  }[variant];

  const sizeConfig = {
    sm: { px: 'px-3', py: 'py-1.5', text: 'text-sm' },
    md: { px: 'px-4', py: 'py-2', text: 'text-base' },
    lg: { px: 'px-5', py: 'py-2.5', text: 'text-lg' }
  }[size];

  return (
    <motion.button
      ref={ref}
      disabled={disabled || loading}
      onClick={!disabled && !loading ? onClick : undefined}
      whileTap={{ scale: 0.96 }}
      className={cn(
        'flex items-center justify-center gap-2',
        'rounded-xl font-medium transition-all duration-200',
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
      style={style}
      {...props}
    >
      {loading ? (
        <div className="animate-spin h-4 w-4 border-2 border-current border-t-transparent rounded-full" />
      ) : (
        children
      )}
    </motion.button>
  );
});

HXButton.displayName = 'HXButton';

export { HXButton };