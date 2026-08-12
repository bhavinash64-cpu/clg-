import { motion } from 'framer-motion';
import { C, G, R, riseIn, stagger } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { ATTENDANCE } from '@/lib/data';
import { Bar, Card, Divider, NavSpacer, Pill, SectionHead } from '@/components/ui/Bits';
import Press from '@/components/ui/Press';

const LEGEND = [
  { v: 1, label: 'Present', color: C.good },
  { v: 0, label: 'Absent', color: C.bad },
  { v: 2, label: 'On leave', color: C.warn },
];

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function Attendance() {
  const { state, dispatch, toast } = useApp();

  const present = ATTENDANCE.filter((d) => d === 1).length;
  const absent = ATTENDANCE.filter((d) => d === 0).length;
  const leave = ATTENDANCE.filter((d) => d === 2).length;
  const pct = Math.round((present / ATTENDANCE.length) * 100);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={{ padding: '16px 16px 0' }}>
      {/* ── Hero ── */}
      <motion.div variants={riseIn}>
        <div
          style={{
            borderRadius: R.xl,
            padding: '22px 20px',
            background: pct >= 75 ? G.good : G.bad,
            position: 'relative',
            overflow: 'hidden',
            boxShadow:
              pct >= 75 ? '0 20px 48px rgba(18,161,80,0.36)' : '0 20px 48px rgba(224,51,63,0.34)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              top: -50,
              right: -36,
              width: 160,
              height: 160,
              borderRadius: '50%',
              background: 'rgba(255,255,255,0.08)',
            }}
          />
          <div style={{ position: 'relative' }}>
            <span className="t-over" style={{ color: 'rgba(255,255,255,0.55)' }}>
              This month
            </span>
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: 10, marginTop: 8 }}>
              <p style={{ fontSize: 46, fontWeight: 900, color: '#fff', lineHeight: 1, letterSpacing: '-2.6px' }}>
                {pct}%
              </p>
              <p style={{ fontSize: 13, color: 'rgba(255,255,255,0.7)', fontWeight: 750, marginBottom: 5 }}>
                attendance
              </p>
            </div>
            <p style={{ fontSize: 11.5, color: 'rgba(255,255,255,0.75)', fontWeight: 650, marginTop: 10 }}>
              {pct >= 75
                ? `Comfortably above the 75% requirement.`
                : `Below the 75% requirement — talk to your warden.`}
            </p>

            <div
              style={{
                marginTop: 18,
                paddingTop: 15,
                borderTop: '1px solid rgba(255,255,255,0.16)',
                display: 'grid',
                gridTemplateColumns: 'repeat(3,minmax(0,1fr))',
              }}
            >
              {[
                { l: 'Present', v: present },
                { l: 'Absent', v: absent },
                { l: 'Leave', v: leave },
              ].map((x, i) => (
                <div
                  key={x.l}
                  style={{
                    textAlign: 'center',
                    borderLeft: i > 0 ? '1px solid rgba(255,255,255,0.14)' : 'none',
                  }}
                >
                  <p style={{ fontSize: 19, fontWeight: 900, color: '#fff', letterSpacing: '-0.6px' }}>
                    {x.v}
                  </p>
                  <p className="t-over" style={{ fontSize: 8, color: 'rgba(255,255,255,0.55)', marginTop: 4 }}>
                    {x.l}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* ── Mark today ── */}
      <motion.div variants={riseIn} style={{ marginTop: 12 }}>
        <Card pad={15} radius={R.lg}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 13.5, fontWeight: 850, color: C.ink, letterSpacing: '-0.3px' }}>
                Today's attendance
              </p>
              <p style={{ fontSize: 11, color: C.ink3, fontWeight: 650, marginTop: 3 }}>
                {state.attendanceMarked ? 'Marked at 09:15 AM' : 'Window closes at 10:00 AM'}
              </p>
            </div>
            {state.attendanceMarked ? (
              <Pill tone="good">✓ Present</Pill>
            ) : (
              <Press
                onClick={() => {
                  dispatch({ type: 'markAttendance' });
                  toast({ text: 'Attendance marked', sub: 'You are present today', tone: 'good', emoji: '✅' });
                }}
                scale={0.94}
                haptic="medium"
                style={{
                  padding: '10px 16px',
                  borderRadius: R.sm,
                  background: G.brand,
                  color: '#fff',
                  fontSize: 12.5,
                  fontWeight: 850,
                  flexShrink: 0,
                  boxShadow: '0 6px 18px rgba(47,107,255,0.32)',
                }}
              >
                Mark present
              </Press>
            )}
          </div>
        </Card>
      </motion.div>

      {/* ── Calendar grid ── */}
      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Last 30 days" caption="Tap a day for details" />
        <Card pad={15} radius={R.lg}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(7,minmax(0,1fr))',
              gap: 6,
              marginBottom: 8,
            }}
          >
            {DAYS.map((d, i) => (
              <p
                key={i}
                style={{ fontSize: 9.5, fontWeight: 800, color: C.ink4, textAlign: 'center' }}
              >
                {d}
              </p>
            ))}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7,minmax(0,1fr))', gap: 6 }}>
            {ATTENDANCE.map((v, i) => {
              const meta = LEGEND.find((l) => l.v === v)!;
              return (
                <motion.button
                  key={i}
                  initial={{ opacity: 0, scale: 0.7 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 + i * 0.012, type: 'spring', stiffness: 420, damping: 26 }}
                  whileTap={{ scale: 0.86 }}
                  onClick={() =>
                    toast({
                      text: `Day ${i + 1}`,
                      sub: meta.label,
                      tone: v === 1 ? 'good' : v === 0 ? 'bad' : 'warn',
                      emoji: v === 1 ? '✅' : v === 0 ? '❌' : '🟡',
                    })
                  }
                  style={{
                    aspectRatio: '1',
                    borderRadius: 10,
                    background: v === 1 ? C.goodSoft : v === 0 ? C.badSoft : C.warnSoft,
                    color: meta.color,
                    fontSize: 10.5,
                    fontWeight: 850,
                    border: 'none',
                    cursor: 'pointer',
                  }}
                >
                  {i + 1}
                </motion.button>
              );
            })}
          </div>

          <div style={{ display: 'flex', gap: 14, marginTop: 14, justifyContent: 'center' }}>
            {LEGEND.map((l) => (
              <div key={l.label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                <span
                  style={{ width: 8, height: 8, borderRadius: 3, background: l.color, display: 'inline-block' }}
                />
                <span style={{ fontSize: 10, color: C.ink3, fontWeight: 700 }}>{l.label}</span>
              </div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* ── Monthly trend ── */}
      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Trend" caption="Last four months" />
        <Card pad={15} radius={R.lg}>
          {[
            { m: 'July', v: 96 },
            { m: 'June', v: 91 },
            { m: 'May', v: 88 },
            { m: 'April', v: 79 },
          ].map((x, i, arr) => (
            <div key={x.m} style={{ marginBottom: i < arr.length - 1 ? 14 : 0 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ fontSize: 12, fontWeight: 750, color: C.ink2 }}>{x.m}</span>
                <span style={{ fontSize: 12, fontWeight: 900, color: x.v >= 75 ? C.good : C.bad }}>
                  {x.v}%
                </span>
              </div>
              <Bar pct={x.v} tone={x.v >= 75 ? 'good' : 'bad'} height={6} delay={0.2 + i * 0.08} />
            </div>
          ))}
          <Divider />
          <p style={{ fontSize: 10.5, color: C.ink4, fontWeight: 650, marginTop: 12, lineHeight: 1.5 }}>
            Attendance below 75% for two consecutive months triggers a warden review.
          </p>
        </Card>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}
