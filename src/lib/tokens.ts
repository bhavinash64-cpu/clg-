/**
 * HostelX 2.0 — Apple & Linear Level Design System & Motion Tokens
 *
 * Inspired by Apple iOS 18 (Glassmorphism, Restraint, Spring Physics),
 * Linear (Precision, Spacing, Micro-interactions), and Notion (Calm Arch).
 */

/* ═══════════════════════════════════════════════════════════
   COLORS — Harmonized Apple / Linear Palette
   ═══════════════════════════════════════════════════════════ */

export const C = {
  /* Surfaces */
  canvas: '#F4F6FB',
  surface: '#FFFFFF',
  surface2: '#F8FAFC',
  surface3: '#F1F5F9',
  surfaceRaised: '#FFFFFF',
  hairline: '#E2E8F0',
  hairlineSubtle: '#EDF2F7',

  /* Ink — Crisp iOS Text Hierarchy */
  ink: '#0F172A',
  ink2: '#334155',
  ink3: '#64748B',
  ink4: '#94A3B8',

  /* Brand — Apple/Linear Deep Blue */
  brand: '#2563EB',
  brandDark: '#1D4ED8',
  brandLight: '#3B82F6',
  brandSoft: '#EFF6FF',
  brandMuted: '#DBEAFE',
  brandGlow: 'rgba(37, 99, 235, 0.15)',

  /* Semantic Tones */
  good: '#10B981',
  goodDark: '#059669',
  goodSoft: '#ECFDF5',
  goodMuted: '#D1FAE5',

  warn: '#F59E0B',
  warnDark: '#D97706',
  warnSoft: '#FFFBEB',
  warnMuted: '#FEF3C7',

  bad: '#EF4444',
  badDark: '#DC2626',
  badSoft: '#FEF2F2',
  badMuted: '#FEE2E2',

  /* Accents */
  plum: '#8B5CF6',
  plumSoft: '#F5F3FF',
  plumMuted: '#DDD6FE',

  teal: '#14B8A6',
  tealSoft: '#F0FDFA',

  sky: '#0EA5E9',
  skySoft: '#F0F9FF',

  amber: '#F59E0B',
  amberSoft: '#FFFBEB',

  pink: '#EC4899',
  pinkSoft: '#FDF2F8',

  /* Glassmorphism overlays */
  glassBgLight: 'rgba(255, 255, 255, 0.78)',
  glassBorderLight: 'rgba(255, 255, 255, 0.6)',
  glassShadowLight: '0 12px 32px -4px rgba(15, 23, 42, 0.08), 0 4px 12px -2px rgba(15, 23, 42, 0.04)',
  
  glassBgDark: 'rgba(15, 23, 42, 0.82)',
  glassBorderDark: 'rgba(255, 255, 255, 0.12)',
  glassShadowDark: '0 20px 48px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.15)',
} as const;

/* ═══════════════════════════════════════════════════════════
   SPACING — Strict 4px Scale
   ═══════════════════════════════════════════════════════════ */

export const SP = {
  s1: 4,
  s2: 8,
  s3: 12,
  s4: 16,
  s5: 20,
  s6: 24,
  s7: 28,
  s8: 32,
  s9: 40,
  s10: 48,
  screen: 18,
  card: 16,
  section: 24,
  cardGap: 10,
} as const;

/* ═══════════════════════════════════════════════════════════
   CORNER RADII — iOS HIG Standards
   ═══════════════════════════════════════════════════════════ */

export const R = {
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 28,
  pill: 999,
} as const;

/* ═══════════════════════════════════════════════════════════
   SPRINGS & MOTION (Apple Fluid Motion Standards)
   ═══════════════════════════════════════════════════════════ */

export const S = {
  /** Ultra responsive tap feedback */
  tap: { type: 'spring' as const, stiffness: 600, damping: 32, mass: 0.5 },
  /** Crisp snap for toggle switches and tab selection */
  snap: { type: 'spring' as const, stiffness: 450, damping: 30, mass: 0.65 },
  /** Smooth layout morphing & shared element transitions */
  fluid: { type: 'spring' as const, stiffness: 350, damping: 28, mass: 0.8 },
  /** Alias for backward compatibility */
  flow: { type: 'spring' as const, stiffness: 350, damping: 28, mass: 0.8 },
  /** Sheet slide and bottom navigation entrance */
  sheet: { type: 'spring' as const, stiffness: 280, damping: 26, mass: 0.9 },
  /** Gentle floating & ambient spring */
  soft: { type: 'spring' as const, stiffness: 200, damping: 22, mass: 1 },
  /** Heavy bounce for success pops & drag release */
  bounce: { type: 'spring' as const, stiffness: 400, damping: 18, mass: 0.8 },
  nav: { type: 'spring' as const, stiffness: 420, damping: 32, mass: 0.65 },
} as const;

export const E = {
  apple: [0.16, 1, 0.3, 1] as [number, number, number, number],
  linear: [0.25, 1, 0.5, 1] as [number, number, number, number],
  out: [0.22, 1, 0.36, 1] as [number, number, number, number],
};

/* ═══════════════════════════════════════════════════════════
   MOTION VARIANTS PRESETS
   ═══════════════════════════════════════════════════════════ */

export const staggerContainer = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.04,
      delayChildren: 0.02,
    },
  },
};

/** Alias for backward compatibility */
export const stagger = staggerContainer;

export const fadeUp = {
  hidden: { opacity: 0, y: 16, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: S.fluid },
};

/** Alias for backward compatibility */
export const riseIn = fadeUp;

export const fadeIn = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.2, ease: E.apple } },
};

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: S.snap },
};

export const slideInRight = {
  hidden: { opacity: 0, x: 20 },
  show: { opacity: 1, x: 0, transition: S.fluid },
};

export const pressInteraction = {
  whileTap: { scale: 0.96 },
  whileHover: { scale: 1.01, y: -1 },
  transition: S.tap,
};

export const cardHoverProps = {
  whileTap: { scale: 0.97 },
  whileHover: { y: -2, boxShadow: '0 12px 28px -4px rgba(15, 23, 42, 0.1)' },
  transition: S.snap,
};

/* ═══════════════════════════════════════════════════════════
   SHADOWS & ELEVATION
   ═══════════════════════════════════════════════════════════ */

export const SHADOW = {
  xs: '0 1px 2px 0 rgba(15, 23, 42, 0.05)',
  sm: '0 2px 4px -1px rgba(15, 23, 42, 0.06), 0 1px 2px -1px rgba(15, 23, 42, 0.04)',
  md: '0 6px 16px -2px rgba(15, 23, 42, 0.08), 0 2px 6px -1px rgba(15, 23, 42, 0.04)',
  lg: '0 16px 32px -4px rgba(15, 23, 42, 0.1), 0 4px 12px -2px rgba(15, 23, 42, 0.05)',
  xl: '0 24px 48px -8px rgba(15, 23, 42, 0.16), 0 8px 20px -4px rgba(15, 23, 42, 0.08)',
  glass: '0 20px 40px -8px rgba(15, 23, 42, 0.12), inset 0 1px 0 0 rgba(255, 255, 255, 0.8)',
  nav: '0 -4px 20px rgba(15, 23, 41, 0.06), 0 -1px 6px rgba(15, 23, 41, 0.03)',
  brand: '0 8px 24px -2px rgba(37, 99, 235, 0.32), 0 2px 8px -1px rgba(37, 99, 235, 0.2)',
  good: '0 8px 24px -2px rgba(16, 185, 129, 0.3), 0 2px 8px -1px rgba(16, 185, 129, 0.2)',
  warn: '0 8px 24px -2px rgba(245, 158, 11, 0.3), 0 2px 8px -1px rgba(245, 158, 11, 0.2)',
  amber: '0 8px 24px -2px rgba(245, 158, 11, 0.3), 0 2px 8px -1px rgba(245, 158, 11, 0.2)',
  bad: '0 8px 24px -2px rgba(239, 68, 68, 0.3), 0 2px 8px -1px rgba(239, 68, 68, 0.2)',
} as const;

export const G = {
  brand: 'linear-gradient(135deg, #1D4ED8 0%, #2563EB 50%, #3B82F6 100%)',
  night: 'linear-gradient(145deg, #0F172A 0%, #1E293B 60%, #0F172A 100%)',
  good: 'linear-gradient(135deg, #047857 0%, #10B981 50%, #34D399 100%)',
  bad: 'linear-gradient(135deg, #B91C1C 0%, #EF4444 50%, #F87171 100%)',
  plum: 'linear-gradient(135deg, #6D28D9 0%, #8B5CF6 50%, #A78BFA 100%)',
  amber: 'linear-gradient(135deg, #B45309 0%, #F59E0B 50%, #FBBF24 100%)',
  teal: 'linear-gradient(135deg, #0F766E 0%, #14B8A6 50%, #2DD4BF 100%)',
  glass: 'linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 100%)',
} as const;
