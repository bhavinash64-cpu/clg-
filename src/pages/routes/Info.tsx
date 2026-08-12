import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowDownLeft, ChevronDown, Download, Phone, Shield, AlertTriangle } from 'lucide-react';
import { C, R, S, riseIn, stagger } from '@/lib/tokens';
import { TONE } from '@/lib/icons';
import { useApp } from '@/lib/store';
import { STUDENT, WARDENS, rupees } from '@/lib/data';
import {
  Card,
  Divider,
  Empty,
  HXIconContainer,
  NavSpacer,
  Pill,
  Row,
  SectionHead,
} from '@/components/ui/Bits';
import Press from '@/components/ui/Press';
import type { IconKey, Tone } from '@/types';

const wrap = { padding: '16px 16px 0' } as const;

/* ═══════════════════════════════════════════════════════════
   NOTICES
   ═══════════════════════════════════════════════════════════ */

const BADGE_TONE: Record<string, { tone: Tone; icon: IconKey }> = {
  New: { tone: 'brand', icon: 'megaphone' },
  Urgent: { tone: 'bad', icon: 'alert' },
  Info: { tone: 'slate', icon: 'shield' },
  Event: { tone: 'plum', icon: 'calendar' },
};

export function Notices() {
  const { state, dispatch, unread } = useApp();

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <SectionHead
          title="Notice board"
          caption={unread > 0 ? `${unread} unread` : 'All caught up'}
          actionLabel={unread > 0 ? 'Mark all read' : undefined}
          onAction={unread > 0 ? () => dispatch({ type: 'readAllNotices' }) : undefined}
        />
      </motion.div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {state.notices.map((n) => {
          const meta = BADGE_TONE[n.badge] ?? { tone: 'brand', icon: 'megaphone' };
          return (
            <motion.div key={n.id} variants={riseIn}>
              <Press
                onClick={() => dispatch({ type: 'readNotice', id: n.id })}
                scale={0.985}
                style={{
                  width: '100%',
                  flexDirection: 'column',
                  alignItems: 'stretch',
                  padding: '14px 14px',
                  borderRadius: R.lg,
                  background: C.surface,
                  textAlign: 'left',
                  border: n.read ? `1px solid ${C.hairline}` : `1.5px solid ${TONE[meta.tone].bg}`,
                  boxShadow: n.read ? 'none' : '0 4px 14px -2px rgba(37,99,235,0.1)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'flex-start', gap: 12 }}>
                  <HXIconContainer name={meta.icon} tone={meta.tone} size={40} icon={17} radius={12} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        justifyContent: 'space-between',
                        gap: 8,
                      }}
                    >
                      <p
                        style={{
                          fontSize: 13,
                          fontWeight: n.read ? 700 : 850,
                          color: C.ink,
                          lineHeight: 1.4,
                          letterSpacing: '-0.25px',
                        }}
                      >
                        {n.title}
                      </p>
                      <Pill tone={meta.tone} solid size="sm">
                        {n.badge}
                      </Pill>
                    </div>
                    <p
                      style={{
                        fontSize: 11.5,
                        color: C.ink2,
                        fontWeight: 500,
                        marginTop: 6,
                        lineHeight: 1.55,
                      }}
                    >
                      {n.body}
                    </p>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        marginTop: 10,
                      }}
                    >
                      <p style={{ fontSize: 10, color: C.ink4, fontWeight: 700 }}>{n.at}</p>
                      {!n.read && (
                        <span
                          style={{
                            fontSize: 9.5,
                            fontWeight: 800,
                            color: C.brand,
                          }}
                        >
                          ● Unread
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              </Press>
            </motion.div>
          );
        })}
      </div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   WARDENS & CONTACTS
   ═══════════════════════════════════════════════════════════ */

export function Wardens() {
  const { toast } = useApp();

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <div
          style={{
            borderRadius: R.lg,
            padding: '14px 16px',
            background: C.surface,
            border: `1.5px solid ${C.badMuted}`,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <HXIconContainer name="phone" tone="bad" size={38} icon={17} radius={10} filled />
          <div style={{ flex: 1, minWidth: 0 }}>
            <p style={{ fontSize: 13, fontWeight: 800, color: C.ink, letterSpacing: '-0.3px' }}>
              In an emergency
            </p>
            <p style={{ fontSize: 11, color: C.ink3, fontWeight: 500, marginTop: 2, lineHeight: 1.45 }}>
              Call the security desk first — they reach any block within two minutes.
            </p>
          </div>
        </div>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Contacts" caption="Tap to call" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {WARDENS.map((w) => (
            <Card key={w.id} pad={14} radius={R.lg}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <HXIconContainer name="phone" tone="brand" size={42} icon={18} radius={12} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <p style={{ fontSize: 13, fontWeight: 800, color: C.ink, letterSpacing: '-0.3px' }}>
                    {w.name}
                  </p>
                  <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 600, marginTop: 3 }}>
                    {w.role} · {w.block}
                  </p>
                  <p style={{ fontSize: 10, color: C.ink4, fontWeight: 500, marginTop: 2 }}>
                    Available {w.hours}
                  </p>
                </div>
                <Press
                  onClick={() => {
                    try {
                      window.location.href = `tel:${w.phone.replace(/\s/g, '')}`;
                    } catch {
                      /* ignore */
                    }
                    toast({ text: `Calling ${w.name}`, sub: w.phone, tone: 'good', emoji: '📞' });
                  }}
                  scale={0.9}
                  haptic="medium"
                  aria-label={`Call ${w.name}`}
                  style={{
                    width: 38,
                    height: 38,
                    borderRadius: R.sm,
                    background: C.good,
                    flexShrink: 0,
                  }}
                >
                  <Phone size={16} strokeWidth={2.4} style={{ color: '#fff' }} />
                </Press>
              </div>
              <Divider />
              <p
                data-selectable
                style={{ fontSize: 11.5, color: C.ink2, fontWeight: 700, marginTop: 10, letterSpacing: '0.2px' }}
              >
                {w.phone}
              </p>
            </Card>
          ))}
        </div>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   TRANSACTIONS
   ═══════════════════════════════════════════════════════════ */

export function Transactions() {
  const { state, toast } = useApp();
  const [open, setOpen] = useState<string | null>(null);
  const totalPaid = state.txns.reduce((n, t) => n + t.amount, 0);

  if (state.txns.length === 0) {
    return <Empty emoji="🧾" title="No transactions" sub="Your payment history will appear here." />;
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <Card pad={16} radius={R.lg}>
          <p className="t-over" style={{ color: C.ink4 }}>
            Lifetime paid
          </p>
          <p
            style={{
              fontSize: 28,
              fontWeight: 850,
              color: C.ink,
              letterSpacing: '-1.2px',
              marginTop: 4,
              lineHeight: 1,
            }}
          >
            {rupees(totalPaid)}
          </p>
          <p style={{ fontSize: 11, color: C.ink3, fontWeight: 500, marginTop: 6 }}>
            Across {state.txns.length} payments since {STUDENT.since}
          </p>
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="All transactions" caption="Newest first" />
        <Card pad={0} radius={R.lg}>
          {state.txns.map((t, i) => {
            const expanded = open === t.id;
            return (
              <div key={t.id}>
                <Press
                  onClick={() => setOpen(expanded ? null : t.id)}
                  scale={0.99}
                  style={{
                    width: '100%',
                    justifyContent: 'space-between',
                    padding: '12px 14px',
                    gap: 10,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12, minWidth: 0 }}>
                    <HXIconContainer name="wallet" tone="brand" size={38} icon={16} radius={11} />
                    <div style={{ textAlign: 'left', minWidth: 0 }}>
                      <p
                        style={{
                          fontSize: 12.5,
                          fontWeight: 700,
                          color: C.ink,
                          letterSpacing: '-0.2px',
                          overflow: 'hidden',
                          textOverflow: 'ellipsis',
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {t.title}
                      </p>
                      <p style={{ fontSize: 10, color: C.ink4, fontWeight: 500, marginTop: 2 }}>
                        {t.date} · {t.time}
                      </p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexShrink: 0 }}>
                    <div style={{ textAlign: 'right' }}>
                      <p style={{ fontSize: 13.5, fontWeight: 800, color: C.ink, letterSpacing: '-0.3px' }}>
                        {rupees(t.amount)}
                      </p>
                      <div style={{ marginTop: 2 }}>
                        <Pill tone="good" size="sm">
                          Success
                        </Pill>
                      </div>
                    </div>
                    <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={S.snap} style={{ display: 'flex' }}>
                      <ChevronDown size={14} strokeWidth={2.4} style={{ color: C.ink4 }} />
                    </motion.span>
                  </div>
                </Press>

                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <div
                        style={{
                          padding: '11px 14px 14px',
                          background: C.surface2,
                          borderTop: `1px solid ${C.hairline}`,
                        }}
                      >
                        {[
                          { l: 'Reference', v: t.ref },
                          { l: 'Method', v: t.method },
                          { l: 'Paid on', v: `${t.date} at ${t.time}` },
                        ].map((r) => (
                          <div
                            key={r.l}
                            style={{
                              display: 'flex',
                              justifyContent: 'space-between',
                              padding: '5px 0',
                              gap: 12,
                            }}
                          >
                            <span style={{ fontSize: 11, color: C.ink3, fontWeight: 500 }}>{r.l}</span>
                            <span
                              data-selectable
                              style={{ fontSize: 11.5, color: C.ink, fontWeight: 700, textAlign: 'right' }}
                            >
                              {r.v}
                            </span>
                          </div>
                        ))}
                        <Press
                          onClick={() =>
                            toast({
                              text: 'Receipt downloaded',
                              sub: `${t.ref} saved to your device`,
                              tone: 'good',
                              emoji: '🧾',
                            })
                          }
                          scale={0.96}
                          style={{
                            width: '100%',
                            gap: 7,
                            marginTop: 10,
                            padding: 10,
                            borderRadius: R.xs,
                            background: C.brandSoft,
                            color: C.brand,
                            fontSize: 12,
                            fontWeight: 700,
                          }}
                        >
                          <Download size={13} strokeWidth={2.5} />
                          Download receipt
                        </Press>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {i < state.txns.length - 1 && <Divider inset={64} />}
              </div>
            );
          })}
        </Card>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   INVOICES
   ═══════════════════════════════════════════════════════════ */

export function Invoices() {
  const { state, toast } = useApp();

  if (state.txns.length === 0) {
    return <Empty emoji="🧾" title="No invoices" sub="Receipts appear after your first payment." />;
  }

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <SectionHead title="Invoices" caption="Download or share any receipt" />
        <Card pad={0} radius={R.lg}>
          {state.txns.map((t, i) => (
            <div key={t.id}>
              <Row
                icon="shield"
                tone="sky"
                title={t.title}
                sub={`${t.ref} · ${t.date} · ${rupees(t.amount)}`}
                chevron={false}
                onClick={() =>
                  toast({
                    text: 'Receipt downloaded',
                    sub: `${t.ref} saved to your device`,
                    tone: 'good',
                    emoji: '🧾',
                  })
                }
                right={
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: R.xs,
                      background: C.surface2,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <Download size={14} strokeWidth={2.3} style={{ color: C.ink2 }} />
                  </div>
                }
              />
              {i < state.txns.length - 1 && <Divider inset={68} />}
            </div>
          ))}
        </Card>
      </motion.div>
      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   HELP
   ═══════════════════════════════════════════════════════════ */

const FAQS = [
  {
    q: 'How do I pay my hostel fees?',
    a: 'Open the Pay tab, pick the items you want to clear, choose UPI / card / net banking and confirm. Receipts land in Invoices immediately.',
  },
  {
    q: 'What are the gate timings?',
    a: 'The main gate is open 5:00 AM to 10:30 PM. Anything outside that window needs an approved gate pass with a guardian confirmation.',
  },
  {
    q: 'How long do complaints take?',
    a: 'Electrical and plumbing issues are picked up within 24 hours. Internet and furniture requests can take up to three working days.',
  },
  {
    q: 'What is the attendance requirement?',
    a: 'You need 75% hostel attendance each month. Two consecutive months below that triggers a warden review.',
  },
  {
    q: 'Can I change my room?',
    a: 'Room change requests open at the start of each semester and are granted based on availability and seniority.',
  },
  {
    q: 'What if I lose my ID card?',
    a: 'Report it at the security desk the same day. A replacement costs ₹200 and takes two working days.',
  },
];

export function Help() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <SectionHead title="Frequently asked" caption="The short answers" />
        <Card pad={0} radius={R.lg}>
          {FAQS.map((f, i) => {
            const expanded = open === i;
            return (
              <div key={f.q}>
                <Press
                  onClick={() => setOpen(expanded ? null : i)}
                  scale={0.99}
                  style={{
                    width: '100%',
                    justifyContent: 'space-between',
                    gap: 12,
                    padding: '14px 15px',
                    textAlign: 'left',
                  }}
                >
                  <p
                    style={{
                      fontSize: 12.5,
                      fontWeight: 750,
                      color: C.ink,
                      letterSpacing: '-0.25px',
                      lineHeight: 1.4,
                      flex: 1,
                    }}
                  >
                    {f.q}
                  </p>
                  <motion.span animate={{ rotate: expanded ? 180 : 0 }} transition={S.snap} style={{ display: 'flex' }}>
                    <ChevronDown size={15} strokeWidth={2.4} style={{ color: C.ink4 }} />
                  </motion.span>
                </Press>
                <AnimatePresence initial={false}>
                  {expanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      style={{ overflow: 'hidden' }}
                    >
                      <p
                        style={{
                          fontSize: 11.5,
                          color: C.ink2,
                          fontWeight: 500,
                          lineHeight: 1.65,
                          padding: '0 15px 14px',
                        }}
                      >
                        {f.a}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
                {i < FAQS.length - 1 && <Divider inset={15} />}
              </div>
            );
          })}
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Hostel rules" caption="The essentials" />
        <Card pad={16} radius={R.lg}>
          {[
            'Gate closes at 10:30 PM — later entry needs an approved pass.',
            'Quiet hours run from 11 PM to 6 AM across all blocks.',
            'Cooking appliances are not allowed in rooms.',
            'Guests must be signed in at the front desk before 8 PM.',
            'Keep your ID card on you inside the campus at all times.',
          ].map((r, i) => (
            <div key={r} style={{ display: 'flex', gap: 11, marginBottom: i < 4 ? 12 : 0 }}>
              <div
                style={{
                  width: 20,
                  height: 20,
                  borderRadius: 7,
                  background: C.brandSoft,
                  color: C.brand,
                  fontSize: 10,
                  fontWeight: 800,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                {i + 1}
              </div>
              <p style={{ fontSize: 11.5, color: C.ink2, fontWeight: 500, lineHeight: 1.55 }}>{r}</p>
            </div>
          ))}
        </Card>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════
   SETTINGS
   ═══════════════════════════════════════════════════════════ */

const TOGGLES = [
  { id: 'push', label: 'Push notifications', sub: 'Notices, approvals, reminders', on: true },
  { id: 'fees', label: 'Fee reminders', sub: 'Three days before each due date', on: true },
  { id: 'meals', label: 'Meal alerts', sub: 'When the menu changes', on: false },
  { id: 'haptics', label: 'Haptic feedback', sub: 'Vibrate on taps and confirmations', on: true },
];

export function Settings() {
  const { toast, hideNavOnScroll, setHideNavOnScroll } = useApp();
  const [state, setState] = useState<Record<string, boolean>>(
    Object.fromEntries(TOGGLES.map((t) => [t.id, t.on])),
  );

  return (
    <motion.div variants={stagger} initial="hidden" animate="show" style={wrap}>
      <motion.div variants={riseIn}>
        <SectionHead title="Appearance & Navigation" caption="Interface preferences" />
        <Card pad={0} radius={R.lg}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: 14,
              padding: '13px 15px',
            }}
          >
            <div style={{ minWidth: 0 }}>
              <p style={{ fontSize: 12.5, fontWeight: 750, color: C.ink, letterSpacing: '-0.25px' }}>
                Hide nav bar on scroll
              </p>
              <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 500, marginTop: 3 }}>
                Automatically collapse dock when scrolling down
              </p>
            </div>

            <Press
              onClick={() => {
                const nxt = !hideNavOnScroll;
                setHideNavOnScroll(nxt);
                toast({
                  text: `Scroll hide ${nxt ? 'enabled' : 'disabled'}`,
                  sub: nxt ? 'Nav bar will hide on downward scroll' : 'Nav bar stays fixed',
                  tone: nxt ? 'good' : 'warn',
                  emoji: nxt ? '👁️' : '📌',
                });
              }}
              scale={0.94}
              role="switch"
              aria-checked={hideNavOnScroll}
              aria-label="Hide nav bar on scroll"
              style={{
                width: 44,
                height: 26,
                borderRadius: 99,
                background: hideNavOnScroll ? C.brand : '#D6DEEC',
                padding: 2,
                justifyContent: 'flex-start',
                flexShrink: 0,
                transition: 'background 200ms ease',
              }}
            >
              <motion.span
                animate={{ x: hideNavOnScroll ? 18 : 0 }}
                transition={S.snap}
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: '50%',
                  background: '#fff',
                  display: 'block',
                  boxShadow: '0 2px 5px rgba(10,14,26,0.2)',
                }}
              />
            </Press>
          </div>
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="Notifications" caption="What reaches you" />
        <Card pad={0} radius={R.lg}>
          {TOGGLES.map((t, i) => {
            const on = state[t.id];
            return (
              <div key={t.id}>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: 14,
                    padding: '13px 15px',
                  }}
                >
                  <div style={{ minWidth: 0 }}>
                    <p style={{ fontSize: 12.5, fontWeight: 750, color: C.ink, letterSpacing: '-0.25px' }}>
                      {t.label}
                    </p>
                    <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 500, marginTop: 3 }}>{t.sub}</p>
                  </div>

                  <Press
                    onClick={() => {
                      setState((s) => ({ ...s, [t.id]: !s[t.id] }));
                      toast({
                        text: `${t.label} ${on ? 'off' : 'on'}`,
                        tone: on ? 'warn' : 'good',
                        emoji: on ? '🔕' : '🔔',
                      });
                    }}
                    scale={0.94}
                    role="switch"
                    aria-checked={on}
                    aria-label={t.label}
                    style={{
                      width: 44,
                      height: 26,
                      borderRadius: 99,
                      background: on ? C.brand : '#D6DEEC',
                      padding: 2,
                      justifyContent: 'flex-start',
                      flexShrink: 0,
                      transition: 'background 200ms ease',
                    }}
                  >
                    <motion.span
                      animate={{ x: on ? 18 : 0 }}
                      transition={S.snap}
                      style={{
                        width: 22,
                        height: 22,
                        borderRadius: '50%',
                        background: '#fff',
                        display: 'block',
                        boxShadow: '0 2px 5px rgba(10,14,26,0.2)',
                      }}
                    />
                  </Press>
                </div>
                {i < TOGGLES.length - 1 && <Divider inset={15} />}
              </div>
            );
          })}
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 20 }}>
        <SectionHead title="About" />
        <Card pad={0} radius={R.lg}>
          {[
            { l: 'Version', v: '1.0.0' },
            { l: 'Build', v: 'android-debug' },
            { l: 'Campus', v: 'Main Campus · Block A' },
          ].map((r, i, arr) => (
            <div key={r.l}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  padding: '12px 15px',
                  gap: 12,
                }}
              >
                <span style={{ fontSize: 11.5, color: C.ink3, fontWeight: 500 }}>{r.l}</span>
                <span style={{ fontSize: 12, color: C.ink, fontWeight: 700 }}>{r.v}</span>
              </div>
              {i < arr.length - 1 && <Divider inset={15} />}
            </div>
          ))}
        </Card>
      </motion.div>

      <motion.div variants={riseIn} style={{ marginTop: 16 }}>
        <p style={{ fontSize: 10.5, color: C.ink4, fontWeight: 500, textAlign: 'center', lineHeight: 1.6 }}>
          HostelX runs entirely on-device in this build. No data leaves your phone.
        </p>
      </motion.div>

      <NavSpacer />
    </motion.div>
  );
}
