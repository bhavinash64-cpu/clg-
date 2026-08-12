import {
  BedDouble,
  BookOpen,
  Bus,
  CalendarCheck2,
  CreditCard,
  Clock,
  Droplets,
  House,
  LogOut,
  Lock,
  Megaphone,
  MoreHorizontal,
  Phone,
  Shield,
  ShirtIcon,
  Sparkles,
  SprayCan,
  TriangleAlert,
  User,
  UtensilsCrossed,
  Wallet,
  Wifi,
  Wrench,
  Zap,
  ZapOff,
} from 'lucide-react';
import type { ComponentType } from 'react';
import type { IconKey, Tone } from '@/types';
import { C } from './tokens';

type LucideLike = ComponentType<{
  size?: number | string;
  strokeWidth?: number;
  color?: string;
  style?: React.CSSProperties;
  className?: string;
}>;

/**
 * One registry so screens reference icons by a stable key instead of importing
 * from lucide everywhere. Swapping an icon is a one-line change here.
 */
export const ICONS: Record<IconKey, LucideLike> = {
  home: House,
  bed: BedDouble,
  food: UtensilsCrossed,
  wallet: Wallet,
  alert: TriangleAlert,
  exit: LogOut,
  megaphone: Megaphone,
  book: BookOpen,
  bus: Bus,
  zap: Zap,
  calendar: CalendarCheck2,
  shirt: ShirtIcon,
  wifi: Wifi,
  droplet: Droplets,
  bolt: ZapOff,
  wrench: Wrench,
  shield: Shield,
  card: CreditCard,
  clock: Clock,
  user: User,
  phone: Phone,
  dots: MoreHorizontal,
  sparkle: Sparkles,
  broom: SprayCan,
  lock: Lock,
};

/** Standard icon sizes for consistency */
export const ICON_SIZE = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
  xl: 24,
} as const;

/** Standard stroke weights */
export const ICON_STROKE = {
  light: 1.5,
  regular: 1.8,
  medium: 2,
  bold: 2.4,
} as const;

export function Icon({
  name,
  size = ICON_SIZE.md,
  strokeWidth = ICON_STROKE.regular,
  color,
  style,
}: {
  name: IconKey;
  size?: number;
  strokeWidth?: number;
  color?: string;
  style?: React.CSSProperties;
}) {
  const Cmp = ICONS[name] ?? MoreHorizontal;
  return <Cmp size={size} strokeWidth={strokeWidth} style={{ color, ...style }} />;
}

/** Resolves a semantic tone to its foreground / background pair. */
export const TONE: Record<Tone, { fg: string; bg: string }> = {
  brand: { fg: C.brand, bg: C.brandSoft },
  good: { fg: C.good, bg: C.goodSoft },
  warn: { fg: C.warn, bg: C.warnSoft },
  bad: { fg: C.bad, bg: C.badSoft },
  plum: { fg: C.plum, bg: C.plumSoft },
  teal: { fg: C.teal, bg: C.tealSoft },
  amber: { fg: C.amber, bg: C.amberSoft },
  pink: { fg: C.pink, bg: C.pinkSoft },
  sky: { fg: C.sky, bg: C.skySoft },
  slate: { fg: C.ink3, bg: '#F1F4F9' },
};
