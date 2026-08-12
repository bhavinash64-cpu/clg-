import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXIconButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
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
  // Variant definitions
  const variantConfig = {
    primary: {
      bg: 'bg-primary',
      fg: 'text-primary-foreground',
      hover: 'hover:bg-primary/90',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    },
    secondary: {
      bg: 'bg-muted',
      fg: 'text-muted-foreground',
      hover: 'hover:bg-muted/80',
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
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    }
  }[variant];

  // Size definitions
  const sizeConfig = {
    sm: {
      px: 'px-2',
      py: 'py-1',
      text: 'text-xs',
      icon: 'size-4'
    },
    md: {
      px: 'px-3',
      py: 'py-1.5',
      text: 'text-sm',
      icon: 'size-5'
    },
    lg: {
      px: 'px-4',
      py: 'py-2',
      text: 'text-base',
      icon: 'size-6'
    }
  }[size];

  return (
    <motion.button
      ref={ref}
      disabled={disabled}
      onClick={!disabled ? onClick : undefined}
      className={cn(
        'flex items-center justify-center gap-1.5 press transition-all duration-200',
        'rounded-md transition-shadow',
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
      style={{
        '--tw-shadow': '0 0 #0000',
        '--tw-shadow-colored': 0 0 #0000,
        boxShadow: 'var(--tw-ring-offset-shadow, 0 0 #0000), var(--tw-ring-shadow, 0 0 #0000), var(--tw-shadow)',
      }}
    >
      {children}
    </motion.button>
  );
});

HXIconButton.displayName = 'HXIconButton';

export { HXIconButton };