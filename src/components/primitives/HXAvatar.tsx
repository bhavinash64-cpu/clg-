import { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { Image } from 'next/image';
import { motion } from 'framer-motion';

interface HXAvatarProps {
  src?: string;
  alt?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  name?: string; // For fallback initials
  className?: string;
  ring?: boolean; // Whether to show a ring around the avatar (for online status)
  ringColor?: string; // Color of the ring (e.g., 'success', 'warning', 'error')
}

const HXAvatar = React.forwardRef<
  HTMLElement,
  HXAvatarProps
>(({ 
  src, 
  alt, 
  size = 'md', 
  name,
  className = '',
  ring = false,
  ringColor,
  ...props
}, ref) => {
  // Size configuration
  const sizeConfig = {
    xs: { width: 16, height: 16, fontSize: 0 },
    sm: { width: 20, height: 20, fontSize: 0 },
    md: { width: 24, height: 24, fontSize: 0 },
    lg: { width: 32, height: 32, fontSize: 0 },
    xl: { width: 40, height: 40, fontSize: 0 }
  }[size];

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map((part) => part[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <motion.div
      ref={ref as any}
      className={cn(
        'flex items-center justify-center overflow-hidden',
        'border-border/20 bg-muted',
        'ring ring-offset-2',
        ring && `ring-${ringColor || 'primary'}/20`,
        'transition-all duration-200',
        'hover:scale-105',
        className,
        `size-${sizeConfig.width}`
      )}
      {...props}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          width={sizeConfig.width}
          height={sizeConfig.height}
          className="object-cover"
          priority
        />
      ) : (
        <motion.div
          className={cn(
            'flex items-center justify-center',
            'bg-muted-foreground/10',
            'text-muted-foreground',
            `text-[${sizeConfig.fontSize || 0}px]`,
            'font-semibold'
          )}
        >
          {name ? getInitials(name) : '?'}
        </motion.div>
      )}
    </motion.div>
  );
});

HXAvatar.displayName = 'HXAvatar';

export { HXAvatar };
