import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Lock, ShieldCheck } from 'lucide-react';
import { C, G, R, S } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { PAY_METHODS, rupees } from '@/lib/data';
import { notify } from '@/lib/native';
import Sheet from '@/components/ui/Sheet';
import Press from '@/components/ui/Press';
import { Button, Divider, IconTile } from '@/components/ui/Bits';

type Stage = 'select' | 'processing' | 'done';

export default function PaySheet({
  open,
  onClose,
  preselect,
}: {
  open: boolean;
  onClose: () => void;
  /** Fee ids to pre-tick; empty means "everything due". */
  preselect?: string[];
}) {
  const { state, dispatch, toast } = useApp();
  const due = useMemo(() => state.fees.filter((f) => f.status === 'due'), [state.fees]);

  const [picked, setPicked] = useState<string[]>([]);
  const [method, setMethod] = useState('upi');
  const [stage, setStage] = useState<Stage>('select');
  /** Frozen at confirm time — the live total drops to zero once the fees
      flip to `paid`, which would otherwise show "₹0 paid successfully". */
  const [charged, setCharged] = useState(0);

  // Reset whenever the sheet opens so a second visit never shows stale state.
  useEffect(() => {
    if (!open) return;
    setStage('select');
    setMethod('upi');
    setPicked(preselect?.length ? preselect : due.map((f) => f.id));
    // `due` intentionally omitted: we want the snapshot at open time.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, preselect]);

  const amount = state.fees
    .filter((f) => picked.includes(f.id) && f.status === 'due')
    .reduce((n, f) => n + f.amount, 0);

  function toggle(id: string) {
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  function confirm() {
    if (amount <= 0) return;
    setCharged(amount);
    setStage('processing');
    const label = PAY_METHODS.find((m) => m.id === method)?.label ?? 'UPI';
    window.setTimeout(() => {
      dispatch({ type: 'pay', ids: picked, method: `${label} · HDFC` });
      notify('success');
      setStage('done');
    }, 1500);
  }

  function finish() {
    toast({
      text: 'Payment successful',
      sub: `${rupees(charged)} paid via ${PAY_METHODS.find((m) => m.id === method)?.label}`,
      tone: 'good',
      emoji: '🎉',
    });
    onClose();
  }

  return (
    <Sheet
      open={open}
      onClose={stage === 'processing' ? () => {} : onClose}
      title={stage === 'done' ? 'Payment complete' : 'Pay fees'}
      caption={stage === 'done' ? 'Receipt saved to your history' : `${due.length} items pending`}
      height="88dvh"
      footer={
        stage === 'select' ? (
          <>
            <Button
              full
              size="lg"
              onClick={confirm}
              disabled={amount <= 0}
              icon={<Lock size={14} strokeWidth={2.6} />}
            >
              {amount > 0 ? `Pay ${rupees(amount)}` : 'Select an item'}
            </Button>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 6,
                marginTop: 10,
              }}
            >
              <ShieldCheck size={12} strokeWidth={2.3} style={{ color: C.ink4 }} />
              <span style={{ fontSize: 10, color: C.ink4, fontWeight: 700 }}>
                256-bit encrypted · powered by campus pay
              </span>
            </div>
          </>
        ) : stage === 'done' ? (
          <Button full size="lg" onClick={finish}>
            Done
          </Button>
        ) : undefined
      }
    >
      <AnimatePresence mode="wait">
        {/* ── SELECT ───────────────────────────────────── */}
        {stage === 'select' && (
          <motion.div key="select" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {due.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '40px 10px' }}>
                <div style={{ fontSize: 44 }}>🎉</div>
                <p style={{ fontSize: 15, fontWeight: 850, color: C.ink, marginTop: 12 }}>
                  Everything is paid
                </p>
                <p style={{ fontSize: 12.5, color: C.ink3, fontWeight: 600, marginTop: 6 }}>
                  No dues outstanding for July.
                </p>
              </div>
            ) : (
              <>
                <p className="t-over" style={{ color: C.ink4, marginBottom: 10 }}>
                  Select what to pay
                </p>
                <div
                  style={{
                    borderRadius: R.md,
                    border: `1.5px solid ${C.hairline}`,
                    overflow: 'hidden',
                  }}
                >
                  {due.map((f, i) => {
                    const on = picked.includes(f.id);
                    return (
                      <div key={f.id}>
                        <Press
                          onClick={() => toggle(f.id)}
                          scale={0.99}
                          style={{
                            width: '100%',
                            justifyContent: 'flex-start',
                            gap: 12,
                            padding: '12px 13px',
                            background: on ? '#F7FAFF' : C.surface,
                          }}
                        >
                          <motion.div
                            animate={{
                              backgroundColor: on ? C.brand : '#FFFFFF',
                              borderColor: on ? C.brand : '#D6DEEC',
                            }}
                            transition={{ duration: 0.16 }}
                            style={{
                              width: 21,
                              height: 21,
                              borderRadius: 7,
                              border: '2px solid',
                              display: 'flex',
                              alignItems: 'center',
                              justifyContent: 'center',
                              flexShrink: 0,
                            }}
                          >
                            <AnimatePresence>
                              {on && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  exit={{ scale: 0 }}
                                  transition={S.snap}
                                  style={{ display: 'flex' }}
                                >
                                  <Check size={12} strokeWidth={3.6} style={{ color: '#fff' }} />
                                </motion.span>
                              )}
                            </AnimatePresence>
                          </motion.div>

                          <IconTile name={f.icon} tone={f.tone} size={34} icon={15} radius={11} />

                          <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                            <p style={{ fontSize: 12.5, fontWeight: 800, color: C.ink }}>{f.label}</p>
                            <p style={{ fontSize: 10, color: C.ink4, fontWeight: 650, marginTop: 2 }}>
                              {f.period}
                            </p>
                          </div>
                          <span
                            style={{
                              fontSize: 13.5,
                              fontWeight: 900,
                              color: C.ink,
                              letterSpacing: '-0.3px',
                              flexShrink: 0,
                            }}
                          >
                            {rupees(f.amount)}
                          </span>
                        </Press>
                        {i < due.length - 1 && <Divider />}
                      </div>
                    );
                  })}
                </div>

                {/* Total */}
                <div
                  style={{
                    marginTop: 12,
                    padding: '13px 14px',
                    borderRadius: R.md,
                    background: 'linear-gradient(135deg,#EEF3FF,#F1EEFF)',
                    border: '1px solid #DCE6FF',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <div>
                    <p style={{ fontSize: 11, color: C.ink3, fontWeight: 700 }}>
                      {picked.length} item{picked.length === 1 ? '' : 's'} selected
                    </p>
                    <p style={{ fontSize: 10, color: C.ink4, fontWeight: 650, marginTop: 2 }}>
                      No convenience fee
                    </p>
                  </div>
                  <motion.p
                    key={amount}
                    initial={{ scale: 0.9, opacity: 0.6 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={S.snap}
                    style={{ fontSize: 21, fontWeight: 900, color: C.ink, letterSpacing: '-0.9px' }}
                  >
                    {rupees(amount)}
                  </motion.p>
                </div>

                {/* Method */}
                <p className="t-over" style={{ color: C.ink4, margin: '20px 0 10px' }}>
                  Payment method
                </p>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  {PAY_METHODS.map((m) => {
                    const on = method === m.id;
                    return (
                      <Press
                        key={m.id}
                        onClick={() => setMethod(m.id)}
                        scale={0.98}
                        style={{
                          width: '100%',
                          justifyContent: 'flex-start',
                          gap: 12,
                          padding: '12px 13px',
                          borderRadius: R.sm,
                          background: on ? '#F7FAFF' : C.surface,
                          border: `1.5px solid ${on ? C.brand : C.hairline}`,
                        }}
                      >
                        <span style={{ fontSize: 20, flexShrink: 0 }}>{m.emoji}</span>
                        <div style={{ flex: 1, minWidth: 0, textAlign: 'left' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                            <p style={{ fontSize: 12.5, fontWeight: 800, color: C.ink }}>{m.label}</p>
                            {m.badge && (
                              <span
                                style={{
                                  fontSize: 8.5,
                                  fontWeight: 900,
                                  padding: '2px 6px',
                                  borderRadius: 99,
                                  background: m.badge === 'Low' ? C.warnSoft : C.goodSoft,
                                  color: m.badge === 'Low' ? C.warn : C.good,
                                }}
                              >
                                {m.badge}
                              </span>
                            )}
                          </div>
                          <p style={{ fontSize: 10.5, color: C.ink3, fontWeight: 650, marginTop: 2 }}>
                            {m.sub}
                          </p>
                        </div>
                        <div
                          style={{
                            width: 19,
                            height: 19,
                            borderRadius: '50%',
                            border: `2px solid ${on ? C.brand : '#D6DEEC'}`,
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            flexShrink: 0,
                          }}
                        >
                          {on && (
                            <motion.span
                              initial={{ scale: 0 }}
                              animate={{ scale: 1 }}
                              transition={S.snap}
                              style={{
                                width: 9,
                                height: 9,
                                borderRadius: '50%',
                                background: C.brand,
                                display: 'block',
                              }}
                            />
                          )}
                        </div>
                      </Press>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        )}

        {/* ── PROCESSING ───────────────────────────────── */}
        {stage === 'processing' && (
          <motion.div
            key="processing"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={{
              padding: '56px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <div style={{ position: 'relative', width: 82, height: 82 }}>
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '50%',
                  border: '3px solid #E4EBFA',
                  borderTopColor: C.brand,
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: 30,
                }}
              >
                💳
              </div>
            </div>
            <p style={{ fontSize: 16, fontWeight: 850, color: C.ink, marginTop: 24, letterSpacing: '-0.4px' }}>
              Processing {rupees(charged)}
            </p>
            <p style={{ fontSize: 12.5, color: C.ink3, fontWeight: 600, marginTop: 7 }}>
              Do not close this screen
            </p>
          </motion.div>
        )}

        {/* ── DONE ─────────────────────────────────────── */}
        {stage === 'done' && (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 340, damping: 18 }}
              style={{
                width: 84,
                height: 84,
                borderRadius: '50%',
                background: G.good,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 14px 34px rgba(18,161,80,0.36)',
              }}
            >
              <motion.span
                initial={{ scale: 0, rotate: -25 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.14, type: 'spring', stiffness: 420, damping: 16 }}
                style={{ display: 'flex' }}
              >
                <Check size={40} strokeWidth={3.4} style={{ color: '#fff' }} />
              </motion.span>
            </motion.div>

            <p
              style={{
                fontSize: 26,
                fontWeight: 900,
                color: C.ink,
                marginTop: 20,
                letterSpacing: '-1.1px',
              }}
            >
              {rupees(charged)}
            </p>
            <p style={{ fontSize: 12.5, color: C.ink3, fontWeight: 650, marginTop: 5 }}>
              paid successfully
            </p>

            <div
              style={{
                width: '100%',
                marginTop: 22,
                borderRadius: R.md,
                border: `1.5px solid ${C.hairline}`,
                overflow: 'hidden',
              }}
            >
              {[
                { l: 'Method', v: PAY_METHODS.find((m) => m.id === method)?.label ?? 'UPI' },
                { l: 'Reference', v: state.txns[0]?.ref ?? '—' },
                { l: 'Date', v: state.txns[0]?.date ?? '—' },
                { l: 'Status', v: 'Success' },
              ].map((r, i, arr) => (
                <div key={r.l}>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      padding: '11px 14px',
                      gap: 12,
                    }}
                  >
                    <span style={{ fontSize: 11.5, color: C.ink3, fontWeight: 650 }}>{r.l}</span>
                    <span
                      data-selectable
                      style={{
                        fontSize: 12,
                        color: r.l === 'Status' ? C.good : C.ink,
                        fontWeight: 800,
                        textAlign: 'right',
                      }}
                    >
                      {r.v}
                    </span>
                  </div>
                  {i < arr.length - 1 && <Divider />}
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
