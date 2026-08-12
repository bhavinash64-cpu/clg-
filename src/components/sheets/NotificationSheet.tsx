import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, Bell, Shield, Wallet, AlertTriangle, Calendar } from 'lucide-react';
import { C, R, S, SP, SHADOW } from '@/lib/tokens';
import { TONE } from '@/lib/icons';
import { useApp } from '@/lib/store';
import Sheet from '@/components/ui/Sheet';
import Press from '@/components/ui/Press';
import { Empty, HXIconContainer } from '@/components/ui/Bits';
import type { IconKey, Tone } from '@/types';

const BADGE_TONE: Record<string, { tone: Tone; icon: IconKey }> = {
  New: { tone: 'brand', icon: 'megaphone' },
  Urgent: { tone: 'bad', icon: 'alert' },
  Info: { tone: 'slate', icon: 'shield' },
  Event: { tone: 'plum', icon: 'calendar' },
};

type FilterCategory = 'all' | 'unread' | 'urgent';

export default function NotificationSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { state, dispatch, unread } = useApp();
  const [filter, setFilter] = useState<FilterCategory>('all');

  const filteredNotices = state.notices.filter((n) => {
    if (filter === 'unread') return !n.read;
    if (filter === 'urgent') return n.badge === 'Urgent';
    return true;
  });

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title="Notifications"
      caption={unread > 0 ? `${unread} unread notifications` : 'You are all caught up'}
      height="85dvh"
    >
      {/* ── Filter Tabs & Mark Read Control ── */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: SP.s4, gap: SP.s2 }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {[
            { id: 'all' as FilterCategory, label: 'All' },
            { id: 'unread' as FilterCategory, label: unread > 0 ? `Unread (${unread})` : 'Unread' },
            { id: 'urgent' as FilterCategory, label: 'Urgent' },
          ].map((tab) => {
            const active = filter === tab.id;
            return (
              <Press
                key={tab.id}
                onClick={() => setFilter(tab.id)}
                scale={0.96}
                haptic="light"
                style={{
                  padding: '6px 12px',
                  borderRadius: R.pill,
                  background: active ? C.brand : C.surface2,
                  color: active ? '#fff' : C.ink3,
                  fontSize: 12,
                  fontWeight: active ? 700 : 600,
                  transition: 'background 180ms ease, color 180ms ease',
                }}
              >
                {tab.label}
              </Press>
            );
          })}
        </div>

        {unread > 0 && (
          <Press
            onClick={() => dispatch({ type: 'readAllNotices' })}
            scale={0.96}
            haptic="medium"
            style={{
              padding: '6px 10px',
              borderRadius: R.sm,
              background: C.brandSoft,
              color: C.brand,
              fontSize: 11.5,
              fontWeight: 700,
            }}
          >
            Mark all read
          </Press>
        )}
      </div>

      {/* ── Notification List ── */}
      {filteredNotices.length === 0 ? (
        <Empty emoji="🔔" title="You're all caught up" sub="Official notices from campus administration and hostel wardens land here." />
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filteredNotices.map((n, i) => {
            const meta = BADGE_TONE[n.badge] ?? { tone: 'brand', icon: 'megaphone' };
            return (
              <motion.div
                key={n.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04, ...S.fluid }}
              >
                <Press
                  onClick={() => dispatch({ type: 'readNotice', id: n.id })}
                  scale={0.985}
                  haptic="light"
                  style={{
                    width: '100%',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    gap: SP.s3,
                    padding: '14px 14px',
                    borderRadius: R.md,
                    background: n.read ? C.surface : '#F8FAFF',
                    border: `1px solid ${n.read ? C.hairline : 'rgba(37, 99, 235, 0.25)'}`,
                    boxShadow: n.read ? SHADOW.xs : '0 4px 14px -2px rgba(37, 99, 235, 0.12)',
                    textAlign: 'left',
                    position: 'relative',
                  }}
                >
                  <HXIconContainer name={meta.icon} tone={meta.tone} size={40} icon={17} radius={12} />

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
                      <p
                        style={{
                          fontSize: 13.5,
                          fontWeight: n.read ? 700 : 850,
                          color: C.ink,
                          letterSpacing: '-0.2px',
                          lineHeight: 1.3,
                        }}
                      >
                        {n.title}
                      </p>
                      {!n.read && (
                        <span
                          style={{
                            width: 7,
                            height: 7,
                            borderRadius: '50%',
                            background: C.brand,
                            flexShrink: 0,
                            boxShadow: '0 0 8px rgba(37,99,235,0.6)',
                          }}
                        />
                      )}
                    </div>
                    <p style={{ fontSize: 11.5, color: C.ink3, fontWeight: 500, marginTop: 4, lineHeight: 1.45 }}>
                      {n.body}
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 8 }}>
                      <span style={{ fontSize: 10, color: C.ink4, fontWeight: 650 }}>{n.at}</span>
                      <span
                        style={{
                          fontSize: 9.5,
                          fontWeight: 700,
                          padding: '2px 7px',
                          borderRadius: R.pill,
                          background: TONE[meta.tone].bg,
                          color: TONE[meta.tone].fg,
                        }}
                      >
                        {n.badge}
                      </span>
                    </div>
                  </div>
                </Press>
              </motion.div>
            );
          })}
        </div>
      )}
    </Sheet>
  );
}
