import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Send } from 'lucide-react';
import { C, G, R, SP, S, SHADOW } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { PASS_TYPES } from '@/lib/data';
import { notify } from '@/lib/native';
import Sheet, { Field, TextArea, TextInput } from '@/components/ui/Sheet';
import Press from '@/components/ui/Press';
import { Button, IconTile } from '@/components/ui/Bits';
import type { GatePass } from '@/types';

function isoDate(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().slice(0, 10);
}

function pretty(dateStr: string, timeStr: string) {
  if (!dateStr) return '—';
  const d = new Date(`${dateStr}T${timeStr || '00:00'}`);
  if (Number.isNaN(d.getTime())) return '—';
  return d.toLocaleString('en-IN', {
    day: '2-digit',
    month: 'short',
    hour: '2-digit',
    minute: '2-digit',
  });
}

export default function GatePassSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { dispatch, toast } = useApp();
  const [type, setType] = useState('local');
  const [place, setPlace] = useState('');
  const [reason, setReason] = useState('');
  const [fromDate, setFromDate] = useState(isoDate());
  const [fromTime, setFromTime] = useState('16:00');
  const [toDate, setToDate] = useState(isoDate());
  const [toTime, setToTime] = useState('21:00');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setType('local');
    setPlace('');
    setReason('');
    setFromDate(isoDate());
    setFromTime('16:00');
    setToDate(isoDate());
    setToTime('21:00');
    setSent(false);
  }, [open]);

  const passType = PASS_TYPES.find((p) => p.id === type) ?? PASS_TYPES[0];
  const valid = place.trim().length >= 2 && reason.trim().length >= 4;

  function submit() {
    if (!valid) return;
    const now = Date.now();
    const pass: GatePass = {
      id: 'p' + now,
      type: passType.label,
      reason: reason.trim(),
      place: place.trim(),
      from: pretty(fromDate, fromTime),
      to: pretty(toDate, toTime),
      status: 'pending',
      note: 'Sent to warden · usually approved within 30 minutes',
      icon: passType.icon,
      tone: passType.tone,
      code: 'HX-' + String(now).slice(-4) + '-' + fromDate.slice(-2),
    };
    dispatch({ type: 'requestPass', pass });
    notify('success');
    setSent(true);
  }

  function finish() {
    toast({
      text: 'Request sent',
      sub: `${passType.label} · awaiting warden approval`,
      tone: 'brand',
      emoji: '🚪',
    });
    onClose();
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={sent ? 'Request sent' : 'New gate pass'}
      caption={sent ? "You'll get a notification once it's reviewed" : 'Tell the warden where you are going'}
      height="90dvh"
      footer={
        sent ? (
          <Button full size="lg" onClick={finish}>
            Done
          </Button>
        ) : (
          <Button full size="lg" onClick={submit} disabled={!valid} icon={<Send size={14} strokeWidth={2.2} />}>
            {valid ? 'Send for approval' : 'Fill destination & reason'}
          </Button>
        )
      }
    >
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <p className="t-over" style={{ color: C.ink4, marginBottom: 8 }}>
              Pass type
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2,minmax(0,1fr))', gap: SP.s2, marginBottom: 16 }}>
              {PASS_TYPES.map((p) => {
                const on = p.id === type;
                return (
                  <Press
                    key={p.id}
                    onClick={() => setType(p.id)}
                    scale={0.96}
                    style={{
                      justifyContent: 'flex-start',
                      gap: 10,
                      padding: '10px 12px',
                      borderRadius: R.sm,
                      background: on ? C.brandSoft : C.surface2,
                      border: `1.5px solid ${on ? C.brand : C.hairline}`,
                    }}
                  >
                    <IconTile name={p.icon} tone={p.tone} size={30} icon={14} radius={8} />
                    <span
                      style={{
                        fontSize: 12,
                        fontWeight: 700,
                        color: on ? C.brand : C.ink2,
                        textAlign: 'left',
                      }}
                    >
                      {p.label}
                    </span>
                  </Press>
                );
              })}
            </div>

            <Field label="Where are you going?">
              <TextInput
                value={place}
                onChange={(e) => setPlace(e.target.value)}
                placeholder="e.g. Forum Mall, Hyderabad"
                maxLength={60}
              />
            </Field>

            <Field label="Reason">
              <TextArea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="e.g. Buying stationery and lab supplies"
                rows={3}
                maxLength={240}
              />
            </Field>

            <Field label="Leaving">
              <div style={{ display: 'flex', gap: SP.s2 }}>
                <TextInput type="date" value={fromDate} onChange={(e) => setFromDate(e.target.value)} style={{ flex: 1.4 }} />
                <TextInput type="time" value={fromTime} onChange={(e) => setFromTime(e.target.value)} style={{ flex: 1 }} />
              </div>
            </Field>

            <Field label="Returning" hint="Overnight passes need guardian confirmation.">
              <div style={{ display: 'flex', gap: SP.s2 }}>
                <TextInput type="date" value={toDate} onChange={(e) => setToDate(e.target.value)} style={{ flex: 1.4 }} />
                <TextInput type="time" value={toTime} onChange={(e) => setToTime(e.target.value)} style={{ flex: 1 }} />
              </div>
            </Field>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: R.sm,
                background: C.brandSoft,
                border: `1px solid ${C.brandMuted}`,
                display: 'flex',
                gap: 10,
              }}
            >
              <span style={{ fontSize: 16 }}>ℹ️</span>
              <p style={{ fontSize: 11, color: C.brandDark, fontWeight: 500, lineHeight: 1.5 }}>
                Your guardian gets an SMS for every approved pass. Return on time — late entries are
                logged against your record.
              </p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="done"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ padding: '20px 0', display: 'flex', flexDirection: 'column', alignItems: 'center' }}
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={S.flow}
              style={{
                width: 72,
                height: 72,
                borderRadius: '50%',
                background: G.plum,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 28px rgba(124,58,237,0.3)',
              }}
            >
              <Check size={32} strokeWidth={3} style={{ color: '#fff' }} />
            </motion.div>

            <p style={{ fontSize: 18, fontWeight: 800, color: C.ink, marginTop: 18, letterSpacing: '-0.4px' }}>
              Sent to the warden
            </p>
            <p
              style={{
                fontSize: 13,
                color: C.ink3,
                fontWeight: 500,
                marginTop: 6,
                textAlign: 'center',
                lineHeight: 1.5,
                maxWidth: 270,
              }}
            >
              Approvals usually land within 30 minutes. You'll get a QR code to show at the gate.
            </p>

            <div
              style={{
                width: '100%',
                marginTop: 20,
                padding: 14,
                borderRadius: R.md,
                background: C.surface2,
                border: `1px solid ${C.hairline}`,
              }}
            >
              {[
                { l: 'Type', v: passType.label },
                { l: 'Destination', v: place },
                { l: 'Leaving', v: pretty(fromDate, fromTime) },
                { l: 'Returning', v: pretty(toDate, toTime) },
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
                  <span style={{ fontSize: 12, color: C.ink3, fontWeight: 500 }}>{r.l}</span>
                  <span style={{ fontSize: 12, color: C.ink, fontWeight: 700, textAlign: 'right' }}>
                    {r.v}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
