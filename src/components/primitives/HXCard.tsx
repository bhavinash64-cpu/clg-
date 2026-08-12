import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXCardProps {
  children: ReactNode;
  variant?: 'base' | 'interactive' | 'selected' | 'status' | 'featured' | 'critical' | 'metric' | 'list' | 'action' | 'hero';
  asChild?: boolean;
  className?: string;
  pressEffect?: boolean;
}

const HXCard = React.forwardRef<
  HTMLElement,
  HXCardProps
>(({ 
  children, 
  variant = 'base', 
  asChild = false,
  className = '',
  pressEffect = true,
  ...props
}, ref) => {
  // Base card styles - now following the design system
  const baseStyles = cn(
    // Default card: white/light surface, subtle border, soft shadow
    'flex flex-col rounded-xl border border-border bg-card',
    // Shadow system - using the new utility
    'shadow-sm transition-all duration-200',
    // Consistent padding
    'p-6',
    // Hover and press effects for interactive cards
    variant === 'interactive' && pressEffect && 'hover:shadow-md hover:shadow-black/5 press',
    // Selected variant - uses border color for indication
    variant === 'selected' && 'border-primary border-primary/20',
    // Status variant - uses semantic colors via left border
    variant === 'status' && 'border-l-4',
    // Featured variant - hero treatment
    variant === 'featured' && 'shadow-lg',
    // Critical variant - error state
    variant === 'critical' && 'border-error border-error/20',
    // Metric variant - centered text
    variant === 'metric' && 'items-center text-center',
    // List variant - horizontal layout
    variant === 'list' && 'flex-row items-center justify-between px-6 py-4',
    // Action variant - action card layout
    variant === 'action' && 'flex items-center justify-between px-6 py-4',
    // Hero variant - prominent featured card
    variant === 'hero' && 'shadow-lg bg-card/95'
  );

  const Component = asChild ? 'div' : 'div';

  return (
    <motion.{
      asChild ? 'div' : 'div'
    }
      ref={ref as any}
      className={baseStyles}
      {...props}
    >
      {children}
    </motion.{
      asChild ? 'div' : 'div'
    }>
  );
});

HXCard.displayName = 'HXCard';

export { HXCard };