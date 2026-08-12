import { motion, type HTMLMotionProps } from 'framer-motion';
import { forwardRef } from 'react';
import { S } from '@/lib/tokens';
import { tap } from '@/lib/native';

type Strength = 'light' | 'medium' | 'heavy' | 'none';

interface PressProps extends Omit<HTMLMotionProps<'button'>, 'onTap'> {
  /** How far the surface sinks on press. Large surfaces need less. */
  scale?: number;
  haptic?: Strength;
}

/**
 * The single tappable primitive. Everything clickable in the app uses it so
 * press feedback and haptics are identical across every screen.
 *
 * Desktop: subtle brightness on hover.
 * Mobile: spring scale on tap.
 */
const Press = forwardRef<HTMLButtonElement, PressProps>(function Press(
  { scale = 0.97, haptic = 'light', onClick, style, children, ...rest },
  ref,
) {
  return (
    <motion.button
      ref={ref}
      type="button"
      whileTap={{ scale }}
      whileHover={{ filter: 'brightness(0.97)' }}
      transition={S.snap}
      onClick={(e) => {
        if (haptic !== 'none') tap(haptic);
        onClick?.(e);
      }}
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        border: 'none',
        background: 'none',
        padding: 0,
        cursor: 'pointer',
        WebkitTapHighlightColor: 'transparent',
        minWidth: 0,
        boxSizing: 'border-box',
        ...style,
      }}
      {...rest}
    >
      {children}
    </motion.button>
  );
});

export default Press;
