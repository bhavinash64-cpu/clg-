import { motion } from 'framer-motion';
import { LogOut } from 'lucide-react';
import { C, G, R, riseIn, stagger } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { STUDENT } from '@/lib/data';
import Sheet from '@/components/ui/Sheet';
import { Card, Divider, Row } from '@/components/ui/Bits';
import Press from '@/components/ui/Press';
import type { IconKey, RouteId, Tone } from '@/types';

const LINKS: { label: string; sub: string; icon: IconKey; tone: Tone; route?: RouteId }[] = [
  { label: 'My room', sub: `Room ${STUDENT.room} · Block ${STUDENT.block}`, icon: 'bed', tone: 'plum', route: 'my-room' },
  { label: 'Attendance record', sub: '96% this month', icon: 'calendar', tone: 'brand', route: 'attendance' },
  { label: 'Payment history', sub: 'Receipts & invoices', icon: 'wallet', tone: 'good', route: 'transactions' },
  { label: 'Wardens & contacts', sub: 'Direct lines, 24 × 7', icon: 'phone', tone: 'bad', route: 'wardens' },
  { label: 'Help & guidelines', sub: 'Rules, FAQs, safety', icon: 'shield', tone: 'sky', route: 'help' },
  { label: 'Settings', sub: 'Notifications, privacy', icon: 'lock', tone: 'slate', route: 'settings' },
];

export default function ProfileSheet({
  open,
  onClose,
  onGo,
}: {
  open: boolean;
  onClose: () => void;
  onGo: (r: RouteId) => void;
}) {
  const { toast } = useApp();

  return (
    <Sheet open={open} onClose={onClose} title="Profile" caption={STUDENT.course} height="90dvh">
      <motion.div variants={stagger} initial="hidden" animate="show">
        {/* ── Identity card ── */}
        <motion.div variants={riseIn}>
          <div
            style={{
              borderRadius: R.xl,
              padding: '20px 18px',
              background: G.night,
              position: 'relative',
              overflow: 'hidden',
              boxShadow: '0 18px 42px rgba(10,14,26,0.32)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -60,
                right: -40,
                width: 180,
                height: 180,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(91,140,255,0.22) 0%, transparent 66%)',
              }}
            />
            <div style={{ position: 'relative', display: 'flex', alignItems: 'center', gap: 14 }}>
              <div
                style={{
                  width: 62,
                  height: 62,
                  borderRadius: 22,
                  background: 'linear-gradient(140deg,#5B8CFF,#1B4ED8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 21,
                  fontWeight: 900,
                  color: '#fff',
                  flexShrink: 0,
                  boxShadow: '0 8px 22px rgba(27,78,216,0.44)',
                }}
              >
                {STUDENT.initials}
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 18, fontWeight: 900, color: '#fff', letterSpacing: '-0.6px' }}>
                  {STUDENT.full}
                </p>
                <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.6)', fontWeight: 650, marginTop: 3 }}>
                  {STUDENT.roll} · {STUDENT.year}
                </p>
                <div
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 5,
                    marginTop: 8,
                    padding: '4px 9px',
                    borderRadius: 99,
                    background: 'rgba(47,214,124,0.16)',
                    border: '1px solid rgba(47,214,124,0.28)',
                  }}
                >
                  <span
                    className="breathe"
                    style={{ width: 5, height: 5, borderRadius: '50%', background: '#2FD07A', display: 'inline-block' }}
                  />
                  <span style={{ fontSize: 9.5, fontWeight: 800, color: '#7BEFB2' }}>
                    Active resident
                  </span>
                </div>
              </div>
            </div>

            <div
              style={{
                marginTop: 18,
                paddingTop: 15,
                borderTop: '1px solid rgba(255,255,255,0.12)',
                display: 'grid',
                gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
              }}
            >
              {[
                { l: 'Room', v: STUDENT.room },
                { l: 'Block', v: STUDENT.block },
                { l: 'Since', v: STUDENT.since },
              ].map((x, i) => (
                <div
                  key={x.l}
                  style={{
                    textAlign: 'center',
                    borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.1)' : 'none',
                  }}
                >
                  <p className="t-over" style={{ fontSize: 8, color: 'rgba(255,255,255,0.42)' }}>
                    {x.l}
                  </p>
                  <p style={{ fontSize: 13.5, fontWeight: 900, color: '#fff', marginTop: 5 }}>{x.v}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* ── Details ── */}
        <motion.div variants={riseIn} style={{ marginTop: 16 }}>
          <p className="t-over" style={{ color: C.ink4, marginBottom: 10 }}>
            Details
          </p>
          <Card pad={0} radius={R.lg} className="e1">
            {[
              { l: 'Course', v: STUDENT.course },
              { l: 'Phone', v: STUDENT.phone },
              { l: 'Email', v: STUDENT.email },
              { l: 'Guardian', v: STUDENT.guardian },
            ].map((r, i, arr) => (
              <div key={r.l}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    gap: 14,
                    padding: '12px 14px',
                  }}
                >
                  <span style={{ fontSize: 11.5, color: C.ink3, fontWeight: 700, flexShrink: 0 }}>
                    {r.l}
                  </span>
                  <span
                    data-selectable
                    style={{
                      fontSize: 12,
                      color: C.ink,
                      fontWeight: 750,
                      textAlign: 'right',
                      wordBreak: 'break-word',
                    }}
                  >
                    {r.v}
                  </span>
                </div>
                {i < arr.length - 1 && <Divider />}
              </div>
            ))}
          </Card>
        </motion.div>

        {/* ── Links ── */}
        <motion.div variants={riseIn} style={{ marginTop: 16 }}>
          <p className="t-over" style={{ color: C.ink4, marginBottom: 10 }}>
            Shortcuts
          </p>
          <Card pad={0} radius={R.lg} className="e1">
            {LINKS.map((l, i) => (
              <div key={l.label}>
                <Row
                  icon={l.icon}
                  tone={l.tone}
                  title={l.label}
                  sub={l.sub}
                  onClick={() => {
                    if (l.route) {
                      onClose();
                      onGo(l.route);
                    }
                  }}
                />
                {i < LINKS.length - 1 && <Divider inset={68} />}
              </div>
            ))}
          </Card>
        </motion.div>

        {/* ── Sign out ── */}
        <motion.div variants={riseIn} style={{ marginTop: 16, marginBottom: 8 }}>
          <Press
            onClick={() => {
              onClose();
              toast({ text: 'Signed out', sub: 'Demo mode — session kept alive', tone: 'warn', emoji: '👋' });
            }}
            scale={0.97}
            style={{
              width: '100%',
              gap: 8,
              padding: '13px',
              borderRadius: R.sm,
              background: C.badSoft,
              color: C.bad,
              fontSize: 13,
              fontWeight: 850,
            }}
          >
            <LogOut size={15} strokeWidth={2.4} />
            Sign out
          </Press>
          <p style={{ fontSize: 10, color: C.ink4, fontWeight: 650, textAlign: 'center', marginTop: 12 }}>
            HostelX v1.0.0 · Built for student living
          </p>
        </motion.div>
      </motion.div>
    </Sheet>
  );
}
