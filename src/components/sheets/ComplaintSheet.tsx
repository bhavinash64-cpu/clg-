import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Send } from 'lucide-react';
import { C, G, R, SP, S, SHADOW } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { COMPLAINT_CATEGORIES, STUDENT } from '@/lib/data';
import { notify } from '@/lib/native';
import Sheet, { Field, TextArea, TextInput } from '@/components/ui/Sheet';
import Press from '@/components/ui/Press';
import { Button, IconTile } from '@/components/ui/Bits';
import type { Complaint } from '@/types';

const PRIORITIES = [
  { id: 'low', label: 'Low', hint: 'Can wait', tone: 'slate' },
  { id: 'medium', label: 'Medium', hint: 'This week', tone: 'warn' },
  { id: 'high', label: 'High', hint: 'Urgent', tone: 'bad' },
] as const;

export default function ComplaintSheet({
  open,
  onClose,
  presetCategory,
}: {
  open: boolean;
  onClose: () => void;
  presetCategory?: string;
}) {
  const { dispatch, toast } = useApp();
  const [cat, setCat] = useState(presetCategory ?? 'electrical');
  const [title, setTitle] = useState('');
  const [detail, setDetail] = useState('');
  const [where, setWhere] = useState(`Room ${STUDENT.room} · Block ${STUDENT.block}`);
  const [priority, setPriority] = useState<'low' | 'medium' | 'high'>('medium');
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!open) return;
    setCat(presetCategory ?? 'electrical');
    setTitle('');
    setDetail('');
    setWhere(`Room ${STUDENT.room} · Block ${STUDENT.block}`);
    setPriority('medium');
    setSent(false);
  }, [open, presetCategory]);

  const category = COMPLAINT_CATEGORIES.find((c) => c.id === cat) ?? COMPLAINT_CATEGORIES[0];
  const valid = title.trim().length >= 4;

  function submit() {
    if (!valid) return;
    const now = new Date();
    const complaint: Complaint = {
      id: 'c' + now.getTime(),
      title: title.trim(),
      detail: detail.trim() || 'No extra details provided.',
      category: category.label,
      location: where.trim() || `Room ${STUDENT.room}`,
      raised: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'open',
      priority,
      icon: category.icon,
      tone: category.tone,
      timeline: [
        {
          label: 'Complaint raised',
          at: now.toLocaleString('en-IN', {
            day: '2-digit',
            month: 'short',
            hour: '2-digit',
            minute: '2-digit',
          }),
          done: true,
        },
        { label: 'Awaiting assignment', at: 'Pending', done: false },
        { label: 'Resolved', at: 'Pending', done: false },
      ],
    };
    dispatch({ type: 'raiseComplaint', complaint });
    notify('success');
    setSent(true);
  }

  function finish() {
    toast({
      text: 'Complaint registered',
      sub: `${category.label} · we'll keep you posted`,
      tone: 'good',
      emoji: '📝',
    });
    onClose();
  }

  return (
    <Sheet
      open={open}
      onClose={onClose}
      title={sent ? 'Complaint registered' : 'Raise an issue'}
      caption={sent ? 'Track it under Help & Issues' : 'Tell us what went wrong'}
      height="90dvh"
      footer={
        sent ? (
          <Button full size="lg" onClick={finish}>
            Done
          </Button>
        ) : (
          <Button
            full
            size="lg"
            onClick={submit}
            disabled={!valid}
            icon={<Send size={14} strokeWidth={2.2} />}
          >
            {valid ? 'Submit complaint' : 'Add a short title first'}
          </Button>
        )
      }
    >
      <AnimatePresence mode="wait">
        {!sent ? (
          <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            {/* Category */}
            <p className="t-over" style={{ color: C.ink4, marginBottom: 8 }}>
              Category
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,minmax(0,1fr))', gap: SP.s2, marginBottom: 16 }}>
              {COMPLAINT_CATEGORIES.map((c) => {
                const on = c.id === cat;
                return (
                  <Press
                    key={c.id}
                    onClick={() => setCat(c.id)}
                    scale={0.94}
                    style={{
                      flexDirection: 'column',
                      gap: 6,
                      padding: '10px 2px 8px',
                      borderRadius: R.sm,
                      background: on ? C.brandSoft : C.surface2,
                      border: `1.5px solid ${on ? C.brand : C.hairline}`,
                    }}
                  >
                    <IconTile name={c.icon} tone={c.tone} size={30} icon={14} radius={8} />
                    <span
                      style={{
                        fontSize: 9,
                        fontWeight: 700,
                        color: on ? C.brand : C.ink3,
                        textAlign: 'center',
                        lineHeight: 1.2,
                      }}
                    >
                      {c.label}
                    </span>
                  </Press>
                );
              })}
            </div>

            <Field label="What's the issue?" hint="A short, specific title helps it get routed faster.">
              <TextInput
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Ceiling fan making noise"
                maxLength={70}
              />
            </Field>

            <Field label="Where is it?">
              <TextInput value={where} onChange={(e) => setWhere(e.target.value)} placeholder="Room / block / floor" />
            </Field>

            <Field label="Details (optional)">
              <TextArea
                value={detail}
                onChange={(e) => setDetail(e.target.value)}
                placeholder="When does it happen? Anything you've already tried?"
                rows={4}
                maxLength={400}
              />
            </Field>

            <p className="t-over" style={{ color: C.ink4, marginBottom: 8 }}>
              Priority
            </p>
            <div style={{ display: 'flex', gap: SP.s2 }}>
              {PRIORITIES.map((p) => {
                const on = p.id === priority;
                return (
                  <Press
                    key={p.id}
                    onClick={() => setPriority(p.id)}
                    scale={0.96}
                    style={{
                      flex: 1,
                      flexDirection: 'column',
                      gap: 2,
                      padding: '10px 6px',
                      borderRadius: R.sm,
                      background: on ? C.brandSoft : C.surface2,
                      border: `1.5px solid ${on ? C.brand : C.hairline}`,
                    }}
                  >
                    <span style={{ fontSize: 12, fontWeight: 700, color: on ? C.brand : C.ink2 }}>
                      {p.label}
                    </span>
                    <span style={{ fontSize: 9.5, fontWeight: 500, color: C.ink4 }}>{p.hint}</span>
                  </Press>
                );
              })}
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
                background: G.good,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 28px rgba(22,163,74,0.3)',
              }}
            >
              <Check size={32} strokeWidth={3} style={{ color: '#fff' }} />
            </motion.div>

            <p style={{ fontSize: 18, fontWeight: 800, color: C.ink, marginTop: 18, letterSpacing: '-0.4px' }}>
              We're on it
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
              Your {category.label.toLowerCase()} complaint has been logged. Expect an update within
              24 hours.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, ...S.flow }}
              style={{
                width: '100%',
                marginTop: 20,
                padding: 14,
                borderRadius: R.md,
                background: C.surface2,
                border: `1px solid ${C.hairline}`,
                display: 'flex',
                gap: SP.s3,
                alignItems: 'center',
              }}
            >
              <IconTile name={category.icon} tone={category.tone} size={38} icon={16} radius={10} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: C.ink }}>{title}</p>
                <p style={{ fontSize: 11, color: C.ink3, fontWeight: 500, marginTop: 2 }}>
                  {category.label} · {priority} priority
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </Sheet>
  );
}
