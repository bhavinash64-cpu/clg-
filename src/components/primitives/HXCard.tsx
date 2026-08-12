import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXCardProps {
  children: ReactNode;
  variant?: 'base' | 'interactive' | 'selected' | 'status' | 'featured' | 'critical' | 'metric' | 'list' | 'action' | 'hero';
  className?: string;
  pressEffect?: boolean;
  onClick?: () => void;
  style?: React.CSSProperties;
}

const HXCard = React.forwardRef<
  HTMLDivElement,
  HXCardProps
>(({ 
  children, 
  variant = 'base', 
  className = '',
  pressEffect = true,
  onClick,
  style,
  ...props
}, ref) => {
  const baseStyles = cn(
    'flex flex-col rounded-xl border border-border bg-card',
    'shadow-sm transition-all duration-200',
    'p-6',
    variant === 'interactive' && pressEffect && 'hover:shadow-md hover:shadow-black/5 press',
    variant === 'selected' && 'border-primary border-primary/20',
    variant === 'status' && 'border-l-4',
    variant === 'featured' && 'shadow-lg',
    variant === 'critical' && 'border-error border-error/20',
    variant === 'metric' && 'items-center text-center',
    variant === 'list' && 'flex-row items-center justify-between px-6 py-4',
    variant === 'action' && 'flex items-center justify-between px-6 py-4',
    variant === 'hero' && 'shadow-lg bg-card/95',
    onClick && 'cursor-pointer press',
    className
  );

  return (
    <motion.div
      ref={ref}
      className={baseStyles}
      onClick={onClick}
      whileTap={onClick ? { scale: 0.97 } : undefined}
      style={style}
      {...props}
    >
      {children}
    </motion.div>
  );
});

HXCard.displayName = 'HXCard';

export { HXCard };