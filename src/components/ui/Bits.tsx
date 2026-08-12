import { motion, useInView, useReducedMotion } from 'framer-motion';
import { ChevronRight, Check } from 'lucide-react';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { C, R, S, SP, SHADOW, cardHoverProps, staggerContainer, pressInteraction } from '@/lib/tokens';
import { Icon, TONE } from '@/lib/icons';
import type { IconKey, Tone } from '@/types';
import Press from './Press';

/* ═══════════════════════════════════════════════════════════
   REVEAL WRAPPER
   ═══════════════════════════════════════════════════════════ */

export function Reveal({
  children,
  pad = true,
  top = SP.section,
}: {
  children: ReactNode;
  pad?: boolean;
  top?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px 0px -10px 0px' });
  const reduced = useReducedMotion();
  const [forced, setForced] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setForced(true), 1000);
    return () => window.clearTimeout(t);
  }, []);

  const show = reduced || inView || forced;

  return (
    <motion.section
      ref={ref}
      variants={staggerContainer}
      initial={reduced ? 'show' : 'hidden'}
      animate={show ? 'show' : 'hidden'}
      style={{ padding: pad ? `${top}px ${SP.screen}px 0` : `${top}px 0 0` }}
    >
      {children}
    </motion.section>
  );
}

/* ═══════════════════════════════════════════════════════════
   HOSTELX CARD SYSTEM
   Controlled corner radii (12px sm, 16px md, 20px lg, 24px xl)
   Clean neutral surfaces, 1px subtle hairline border, quiet shadows.
   ═══════════════════════════════════════════════════════════ */

export function Card({
  children,
  pad = SP.card,
  radius = R.lg,
  className,
  style,
}: {
  children: ReactNode;
  pad?: number | string;
  radius?: number;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <div
      className={className}
      style={{
        background: C.surface,
        borderRadius: radius,
        padding: pad,
        border: `1px solid ${C.hairline}`,
        boxShadow: SHADOW.xs,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function HXCard({
  children,
  pad = SP.card,
  radius = R.lg,
  style,
}: {
  children: ReactNode;
  pad?: number | string;
  radius?: number;
  style?: React.CSSProperties;
}) {
  return (
    <div
      style={{
        background: C.surface,
        borderRadius: radius,
        padding: pad,
        border: `1px solid ${C.hairline}`,
        boxShadow: SHADOW.xs,
        ...style,
      }}
    >
      {children}
    </div>
  );
}

export function HXCardInteractive({
  children,
  onClick,
  pad = SP.card,
  radius = R.lg,
  style,
}: {
  children: ReactNode;
  onClick?: () => void;
  pad?: number | string;
  radius?: number;
  style?: React.CSSProperties;
}) {
  return (
    <Press
      onClick={onClick}
      scale={0.985}
      haptic="light"
      style={{
        width: '100%',
        display: 'block',
        textAlign: 'left',
        background: C.surface,
        borderRadius: radius,
        padding: pad,
        border: `1px solid ${C.hairline}`,
        boxShadow: SHADOW.xs,
        ...style,
      }}
    >
      {children}
    </Press>
  );
}

export function HXCardMetric({
  icon,
  tone = 'brand',
  value,
  label,
  sub,
  onClick,
}: {
  icon: IconKey;
  tone?: Tone;
  value: string;
  label: string;
  sub?: string;
  onClick?: () => void;
}) {
  return (
    <Press
      onClick={onClick}
      scale={0.98}
      haptic="light"
      style={{
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        height: 106,
        borderRadius: R.md,
        padding: '12px 10px',
        background: C.surface,
        border: `1px solid ${C.hairline}`,
        boxShadow: SHADOW.xs,
        textAlign: 'left',
        width: '100%',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', width: '100%' }}>
        <HXIconContainer name={icon} tone={tone} size={28} icon={13} radius={8} />
        {onClick && <ChevronRight size={13} strokeWidth={2.2} style={{ color: C.ink4 }} />}
      </div>
      <div>
        <p
          style={{
            fontSize: 16,
            fontWeight: 850,
            color: C.ink,
            letterSpacing: '-0.5px',
            lineHeight: 1.1,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {value}
        </p>
        <p style={{ fontSize: 10.5, fontWeight: 700, color: C.ink2, marginTop: 2, lineHeight: 1.1 }}>
          {label}
        </p>
        {sub && <p style={{ fontSize: 9.5, color: C.ink3, fontWeight: 500, marginTop: 2 }}>{sub}</p>}
      </div>
    </Press>
  );
}

export function HXHeroCard({
  over,
  title,
  sub,
  onClick,
  badge,
  icon,
  grad = 'linear-gradient(135deg, #4F46E5 0%, #3730A3 100%)',
  children,
  style,
}: {
  over?: string;
  title: string;
  sub?: string;
  onClick?: () => void;
  badge?: ReactNode;
  icon?: ReactNode;
  grad?: string;
  children?: ReactNode;
  style?: React.CSSProperties;
}) {
  const content = (
    <div
      style={{
        borderRadius: R.xl,
        padding: '20px 20px',
        position: 'relative',
        overflow: 'hidden',
        background: grad,
        boxShadow: SHADOW.brand,
        ...style,
      }}
    >
      <div
        style={{
          position: 'absolute',
          top: -40,
          right: -30,
          width: 160,
          height: 160,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: SP.s3 }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            {over && (
              <span className="t-over" style={{ color: 'rgba(255,255,255,0.7)' }}>
                {over}
              </span>
            )}
            <h2
              style={{
                fontSize: 22,
                fontWeight: 800,
                color: '#fff',
                letterSpacing: '-0.7px',
                lineHeight: 1.15,
                marginTop: over ? 4 : 0,
              }}
            >
              {title}
            </h2>
            {sub && (
              <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.82)', fontWeight: 500, marginTop: 4 }}>
                {sub}
              </p>
            )}
          </div>
          {badge}
          {icon && (
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: R.md,
                background: 'rgba(255,255,255,0.2)',
                border: '1px solid rgba(255,255,255,0.3)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {icon}
            </div>
          )}
        </div>
        {children}
      </div>
    </div>
  );

  if (onClick) {
    return (
      <Press onClick={onClick} scale={0.985} haptic="medium" style={{ width: '100%', display: 'block', textAlign: 'left' }}>
        {content}
      </Press>
    );
  }

  return content;
}

export function HXCardAction({
  over,
  title,
  sub,
  onClick,
  icon,
  buttonText = 'Action',
}: {
  over: string;
  title: string;
  sub: string;
  onClick: () => void;
  icon?: ReactNode;
  buttonText?: string;
}) {
  return (
    <Press
      onClick={onClick}
      scale={0.98}
      haptic="medium"
      style={{
        width: '100%',
        display: 'block',
        textAlign: 'left',
        borderRadius: R.xl,
        padding: '18px 20px',
        position: 'relative',
        overflow: 'hidden',
        background: C.brand,
        boxShadow: SHADOW.brand,
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: SP.s3 }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <span className="t-over" style={{ color: 'rgba(255,255,255,0.75)' }}>
            {over}
          </span>
          <p style={{ fontSize: 18, fontWeight: 800, color: '#fff', letterSpacing: '-0.5px', marginTop: 3 }}>
            {title}
          </p>
          <p style={{ fontSize: 11, color: 'rgba(255,255,255,0.85)', fontWeight: 500, marginTop: 3 }}>
            {sub}
          </p>
        </div>
        <div
          style={{
            width: 42,
            height: 42,
            borderRadius: R.md,
            background: 'rgba(255,255,255,0.2)',
            border: '1px solid rgba(255,255,255,0.3)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {icon ?? <ChevronRight size={20} strokeWidth={2.4} style={{ color: '#fff' }} />}
        </div>
      </div>
    </Press>
  );
}

export function HXCardCritical({
  title,
  sub,
  onClick,
}: {
  title: string;
  sub: string;
  onClick: () => void;
}) {
  return (
    <Press
      onClick={onClick}
      scale={0.98}
      haptic="heavy"
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: SP.s3,
        padding: '14px 16px',
        borderRadius: R.lg,
        background: C.surface,
        border: `1.5px solid ${C.badMuted}`,
        boxShadow: SHADOW.xs,
        textAlign: 'left',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: SP.s3, minWidth: 0 }}>
        <HXIconContainer name="phone" tone="bad" size={38} icon={17} radius={10} filled />
        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ fontSize: 14, fontWeight: 700, color: C.ink }}>{title}</p>
          <p style={{ fontSize: 11, color: C.ink3, fontWeight: 500, marginTop: 2 }}>{sub}</p>
        </div>
      </div>
      <span className="breathe" style={{ width: 8, height: 8, borderRadius: '50%', background: C.bad, flexShrink: 0 }} />
    </Press>
  );
}

/* ═══════════════════════════════════════════════════════════
   ICON CONTAINERS — Soft Tinted Backgrounds
   ═══════════════════════════════════════════════════════════ */

export function HXIconContainer({
  name,
  tone,
  size = 40,
  icon = 18,
  radius,
  filled = false,
}: {
  name: IconKey;
  tone: Tone;
  size?: number;
  icon?: number;
  radius?: number;
  filled?: boolean;
}) {
  const t = TONE[tone];
  return (
    <div
      style={{
        width: size,
        height: size,
        borderRadius: radius ?? Math.round(size * 0.28),
        background: filled ? t.fg : t.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
      }}
    >
      <Icon name={name} size={icon} strokeWidth={1.9} color={filled ? '#fff' : t.fg} />
    </div>
  );
}

export const IconTile = HXIconContainer;

/* ═══════════════════════════════════════════════════════════
   STATUS BADGES — Unified Dot & Soft Pill System
   ═══════════════════════════════════════════════════════════ */

export function HXBadgeStatus({
  children,
  tone = 'slate',
  solid = false,
  size = 'md',
}: {
  children: ReactNode;
  tone?: Tone;
  solid?: boolean;
  size?: 'sm' | 'md';
}) {
  const t = TONE[tone];
  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 4,
        background: solid ? t.fg : t.bg,
        color: solid ? '#fff' : t.fg,
        fontSize: size === 'sm' ? 10 : 11,
        fontWeight: 700,
        letterSpacing: '-0.1px',
        padding: size === 'sm' ? '3px 8px' : '4px 10px',
        borderRadius: R.pill,
        whiteSpace: 'nowrap',
        lineHeight: 1.3,
      }}
    >
      {children}
    </span>
  );
}

export const Pill = HXBadgeStatus;

/* ═══════════════════════════════════════════════════════════
   SECTION HEADER
   ═══════════════════════════════════════════════════════════ */

export function SectionHead({
  title,
  caption,
  actionLabel,
  onAction,
}: {
  title: string;
  caption?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: SP.s3,
        marginBottom: SP.s3,
      }}
    >
      <div style={{ minWidth: 0 }}>
        <h2
          style={{
            fontSize: 16.5,
            fontWeight: 750,
            letterSpacing: '-0.3px',
            color: C.ink,
            lineHeight: 1.25,
          }}
        >
          {title}
        </h2>
        {caption && (
          <p style={{ fontSize: 12, color: C.ink3, fontWeight: 500, marginTop: 2 }}>{caption}</p>
        )}
      </div>
      {actionLabel && onAction && (
        <Press
          onClick={onAction}
          scale={0.95}
          style={{ gap: 2, flexShrink: 0, padding: '4px 2px' }}
        >
          <span style={{ fontSize: 12.5, color: C.brand, fontWeight: 650 }}>{actionLabel}</span>
          <ChevronRight size={14} strokeWidth={2.2} style={{ color: C.brand }} />
        </Press>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   BUTTON SYSTEM — Unified Geometry & Press Dynamics
   ═══════════════════════════════════════════════════════════ */

export function Button({
  children,
  onClick,
  variant = 'primary',
  full = false,
  size = 'md',
  disabled = false,
  loading = false,
  icon,
  style,
}: {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'soft' | 'ghost' | 'dark' | 'danger';
  full?: boolean;
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  icon?: ReactNode;
  style?: React.CSSProperties;
}) {
  const pad = size === 'lg' ? '14px 24px' : size === 'sm' ? '8px 16px' : '11px 20px';
  const fs = size === 'lg' ? 15 : size === 'sm' ? 12.5 : 14;
  const isInactive = disabled || loading;

  const skin: Record<string, React.CSSProperties> = {
    primary: {
      background: C.brand,
      color: '#fff',
      boxShadow: isInactive ? 'none' : SHADOW.brand,
    },
    dark: {
      background: C.ink,
      color: '#fff',
      boxShadow: isInactive ? 'none' : '0 6px 18px rgba(15,23,42,0.25)',
    },
    danger: {
      background: C.bad,
      color: '#fff',
      boxShadow: isInactive ? 'none' : SHADOW.bad,
    },
    soft: { background: C.brandSoft, color: C.brand },
    ghost: { background: C.surface2, color: C.ink2, border: `1px solid ${C.hairline}` },
  };

  return (
    <Press
      onClick={isInactive ? undefined : onClick}
      scale={isInactive ? 1 : 0.985}
      haptic={isInactive ? 'none' : 'medium'}
      aria-disabled={isInactive}
      style={{
        width: full ? '100%' : undefined,
        padding: pad,
        borderRadius: R.sm,
        fontSize: fs,
        fontWeight: 700,
        letterSpacing: '-0.2px',
        gap: 8,
        opacity: isInactive ? 0.45 : 1,
        cursor: isInactive ? 'not-allowed' : 'pointer',
        transition: 'opacity 180ms ease',
        ...skin[variant],
        ...style,
      }}
    >
      {loading ? (
        <span
          className="breathe"
          style={{
            width: 16,
            height: 16,
            borderRadius: '50%',
            border: '2px solid rgba(255,255,255,0.3)',
            borderTopColor: '#fff',
          }}
        />
      ) : (
        icon
      )}
      {children}
    </Press>
  );
}

/* ═══════════════════════════════════════════════════════════
   SEGMENTED CONTROL — iOS Spring Slider
   ═══════════════════════════════════════════════════════════ */

export function Segmented<T extends string>({
  options,
  value,
  onChange,
  id,
}: {
  options: { id: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
  id: string;
}) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 2,
        padding: 3,
        background: '#E2E8F0',
        borderRadius: R.md,
        position: 'relative',
      }}
    >
      {options.map((o) => {
        const on = o.id === value;
        return (
          <Press
            key={o.id}
            onClick={() => onChange(o.id)}
            scale={0.985}
            haptic="light"
            style={{
              flex: 1,
              position: 'relative',
              padding: '8px 4px',
              borderRadius: 12,
              minWidth: 0,
            }}
          >
            {on && (
              <motion.div
                layoutId={`seg-${id}`}
                transition={S.fluid}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: 12,
                  background: C.surface,
                  boxShadow: '0 2px 8px rgba(15,23,42,0.1), 0 0 0 1px rgba(15,23,42,0.02)',
                }}
              />
            )}
            <span
              style={{
                position: 'relative',
                zIndex: 1,
                fontSize: 12.5,
                fontWeight: on ? 750 : 600,
                letterSpacing: '-0.1px',
                color: on ? C.ink : C.ink3,
                transition: 'color 180ms ease',
                whiteSpace: 'nowrap',
              }}
            >
              {o.label}
            </span>
          </Press>
        );
      })}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   LIST ROW
   ═══════════════════════════════════════════════════════════ */

export function Row({
  icon,
  tone = 'slate',
  emoji,
  title,
  sub,
  right,
  onClick,
  chevron = true,
}: {
  icon?: IconKey;
  tone?: Tone;
  emoji?: string;
  title: ReactNode;
  sub?: ReactNode;
  right?: ReactNode;
  onClick?: () => void;
  chevron?: boolean;
}) {
  return (
    <Press
      onClick={onClick}
      scale={0.99}
      haptic={onClick ? 'light' : 'none'}
      style={{
        width: '100%',
        justifyContent: 'flex-start',
        gap: SP.s3,
        padding: `${SP.s3}px ${SP.s4}px`,
        textAlign: 'left',
      }}
    >
      {emoji ? (
        <div
          style={{
            width: 40,
            height: 40,
            borderRadius: R.sm,
            background: TONE[tone].bg,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: 18,
            flexShrink: 0,
          }}
        >
          {emoji}
        </div>
      ) : icon ? (
        <HXIconContainer name={icon} tone={tone} size={40} icon={17} />
      ) : null}

      <div style={{ flex: 1, minWidth: 0 }}>
        <div
          style={{
            fontSize: 14,
            fontWeight: 650,
            color: C.ink,
            letterSpacing: '-0.15px',
            lineHeight: 1.35,
          }}
        >
          {title}
        </div>
        {sub && (
          <div style={{ fontSize: 12, color: C.ink3, fontWeight: 500, marginTop: 2 }}>{sub}</div>
        )}
      </div>

      {right}
      {chevron && onClick && !right && (
        <ChevronRight size={16} strokeWidth={2} style={{ color: C.ink4, flexShrink: 0 }} />
      )}
    </Press>
  );
}

export function Divider({ inset = 0 }: { inset?: number }) {
  return <div style={{ height: 1, marginLeft: inset, background: C.hairline }} />;
}

/* ═══════════════════════════════════════════════════════════
   PROGRESS BAR
   ═══════════════════════════════════════════════════════════ */

export function Bar({
  pct,
  tone = 'brand',
  height = 6,
  delay = 0.15,
}: {
  pct: number;
  tone?: Tone;
  height?: number;
  delay?: number;
}) {
  const t = TONE[tone];
  const clamped = Math.max(0, Math.min(100, pct));
  return (
    <div
      style={{
        height,
        background: '#E2E8F0',
        borderRadius: R.pill,
        overflow: 'hidden',
      }}
    >
      <motion.div
        initial={{ width: 0 }}
        animate={{ width: `${clamped}%` }}
        transition={{ delay, duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        style={{
          height: '100%',
          borderRadius: R.pill,
          background: t.fg,
        }}
      />
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   EMPTY STATE
   ═══════════════════════════════════════════════════════════ */

export function Empty({
  emoji = '🗂️',
  title,
  sub,
  action,
}: {
  emoji?: string;
  title: string;
  sub?: string;
  action?: ReactNode;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={S.fluid}
      style={{
        padding: '48px 24px',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
      }}
    >
      <div
        style={{
          width: 64,
          height: 64,
          borderRadius: R.lg,
          background: C.surface2,
          border: `1px solid ${C.hairline}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontSize: 26,
          marginBottom: SP.s4,
        }}
      >
        {emoji}
      </div>
      <p style={{ fontSize: 15.5, fontWeight: 750, color: C.ink, letterSpacing: '-0.3px' }}>{title}</p>
      {sub && (
        <p
          style={{
            fontSize: 12.5,
            color: C.ink3,
            marginTop: 6,
            fontWeight: 500,
            maxWidth: 260,
            lineHeight: 1.5,
          }}
        >
          {sub}
        </p>
      )}
      {action && <div style={{ marginTop: SP.s5 }}>{action}</div>}
    </motion.div>
  );
}

export function NavSpacer() {
  return <div style={{ height: 120 }} />;
}
