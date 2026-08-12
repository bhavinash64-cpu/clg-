import React, { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { motion } from 'framer-motion';

interface HXAvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  name?: string;
  className?: string;
  ring?: boolean;
  ringColor?: string;
}

const sizeMap = {
  xs: 24,
  sm: 32,
  md: 40,
  lg: 48,
  xl: 64,
};

const HXAvatar = React.forwardRef<
  HTMLDivElement,
  HXAvatarProps
>(({ 
  src, 
  alt, 
  size = 'md', 
  name,
  className = '',
  ring = false,
  ringColor = 'primary',
  ...props
}, ref) => {
  const px = sizeMap[size];

  const getInitials = (n: string) =>
    n.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);

  return (
    <motion.div
      ref={ref}
      className={cn(
        'flex items-center justify-center overflow-hidden rounded-full',
        'bg-muted',
        ring && 'ring-2 ring-offset-2 ring-primary/30',
        'transition-all duration-200',
        className,
      )}
      style={{ width: px, height: px }}
      {...props}
    >
      {src ? (
        <img
          src={src}
          alt={alt || name || 'avatar'}
          className="w-full h-full object-cover"
        />
      ) : (
        <span
          className="flex items-center justify-center text-muted-foreground font-semibold"
          style={{ fontSize: px * 0.38 }}
        >
          {name ? getInitials(name) : '?'}
        </span>
      )}
    </motion.div>
  );
});

HXAvatar.displayName = 'HXAvatar';

export { HXAvatar };
