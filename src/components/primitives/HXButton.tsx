import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'destructive';
  size?: 'sm' | 'md' | 'lg';
  asChild?: boolean;
  disabled?: boolean;
  className?: string;
  onClick?: () => void;
  loading?: boolean;
}

const HXButton = React.forwardRef<
  HTMLButtonElement | HTMLElement,
  HXButtonProps
>(({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  asChild = false,
  disabled = false,
  className = '',
  onClick,
  loading = false,
  ...props
}, ref) => {
  // Variant definitions using design tokens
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
      fg: 'text-primary',
      hover: 'hover:bg-primary/5',
      border: 'border border-primary',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed disabled:border-transparent'
    },
    ghost: {
      bg: 'bg-transparent',
      fg: 'text-muted-foreground',
      hover: 'hover:bg-muted/5',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    },
    destructive: {
      bg: 'bg-error',
      fg: 'text-error-foreground',
      hover: 'hover:bg-error/90',
      disabled: 'disabled:opacity-50 disabled:cursor-not-allowed'
    }
  }[variant];

  // Size definitions using design tokens
  const sizeConfig = {
    sm: {
      px: 'px-3',
      py: 'py-1.5',
      text: 'text-sm',
      icon: 'size-4'
    },
    md: {
      px: 'px-4',
      py: 'py-2',
      text: 'text-base',
      icon: 'size-5'
    },
    lg: {
      px: 'px-5',
      py: 'py-2.5',
      text: 'text-lg',
      icon: 'size-6'
    }
  }[size];

  const Component = asChild ? 'span' : 'button';

  return (
    <motion.button
      ref={ref as any}
      as={Component}
      disabled={disabled || loading}
      onClick={!disabled && !loading ? onClick : undefined}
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
      style={{
        // Use the press haptic from index.css
        '--tw-scale-x': '1',
        '--tw-scale-y': '1',
        transform: 'translate(var(--tw-translate-x), var(--tw-translate-y)) rotate(var(--tw-rotate)) skewX(var(--tw-skew-x)) skewY(var(--tw-skew-y)) scaleX(var(--tw-scale-x)) scaleY(var(--tw-scale-y))',
      }}
    >
      {loading ? (
        <div className="animate-spin h-4 w-4 border-2 border-primary-foreground border-t-transparent rounded-full"></div>
      ) : (
        children
      )}
    </motion.button>
  );
});

HXButton.displayName = 'HXButton';

export { HXButton };