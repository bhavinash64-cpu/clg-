import { AnimatePresence, motion } from 'framer-motion';
import { C, R, S, SHADOW } from '@/lib/tokens';
import { useApp } from '@/lib/store';

const TONE_BAR: Record<string, string> = {
  good: C.good,
  bad: C.bad,
  brand: C.brand,
  warn: C.warn,
};

/** Stacked, auto-dismissing toasts pinned above the nav bar. */
export default function Toasts() {
  const { toasts, dismissToast } = useApp();

  return (
    <div
      style={{
        position: 'absolute',
        left: 0,
        right: 0,
        bottom: 'calc(var(--sa-bottom) + 90px)',
        zIndex: 400,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 8,
        pointerEvents: 'none',
        padding: '0 16px',
      }}
    >
      <AnimatePresence initial={false}>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            layout
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.96, transition: { duration: 0.16 } }}
            transition={S.fluid}
            onClick={() => dismissToast(t.id)}
            style={{
              pointerEvents: 'auto',
              cursor: 'pointer',
              width: '100%',
              maxWidth: 380,
              display: 'flex',
              alignItems: 'center',
              gap: 11,
              padding: '12px 16px',
              borderRadius: R.md,
              background: C.ink,
              color: '#fff',
              boxShadow: SHADOW.xl,
              border: '1px solid rgba(255,255,255,0.12)',
            }}
          >
            <span
              style={{
                width: 3,
                alignSelf: 'stretch',
                borderRadius: R.pill,
                background: TONE_BAR[t.tone] ?? C.brand,
                flexShrink: 0,
              }}
            />
            {t.emoji && <span style={{ fontSize: 17, flexShrink: 0 }}>{t.emoji}</span>}
            <div style={{ flex: 1, minWidth: 0 }}>
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 750,
                  color: '#fff',
                  letterSpacing: '-0.2px',
                  lineHeight: 1.35,
                }}
              >
                {t.text}
              </p>
              {t.sub && (
                <p
                  style={{
                    fontSize: 11,
                    color: 'rgba(255,255,255,0.65)',
                    fontWeight: 500,
                    marginTop: 2,
                  }}
                >
                  {t.sub}
                </p>
              )}
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
