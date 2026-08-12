import { motion } from 'framer-motion';
import { C, G, R, riseIn, stagger } from '@/lib/tokens';
import { useApp } from '@/lib/store';
import { MEALS, STUDENT, rupees } from '@/lib/data';
import Sheet from '@/components/ui/Sheet';
import Press from '@/components/ui/Press';
import { Card, Divider, IconTile } from '@/components/ui/Bits';
import type { IconKey, RouteId, Tone } from '@/types';

/**
 * The orb sheet. It answers the questions students actually open the app for,
 * then hands off to the screen that can act on them.
 */
export default function AssistantSheet({
  open,
  onClose,
  onGo,
  onPay,
  onPass,
  onComplaint,
}: {
  open: boolean;
  onClose: () => void;
  onGo: (r: RouteId) => void;
  onPay: () => void;
  onPass: () => void;
  onComplaint: () => void;
}) {
  const { state, dueTotal } = useApp();

  const hour = new Date().getHours();
  const nextMeal = hour < 9 ? MEALS[0] : hour < 14 ? MEALS[1] : hour < 18 ? MEALS[2] : MEALS[3];
  const openIssues = state.complaints.filter((c) => c.status !== 'resolved').length;
  const pendingPass = state.passes.find((p) => p.status === 'pending');

  const answers: {
    q: string;
    a: string;
    icon: IconKey;
    tone: Tone;
    go: () => void;
  }[] = [
    {
      q: 'What is for the next meal?',
      a: `${nextMeal.name} · ${nextMeal.items.slice(0, 2).join(', ')} · ${nextMeal.window}`,
      icon: 'food',
      tone: 'amber',
      go: () => {
        onClose();
        onGo('food-menu');
      },
    },
    {
      q: 'Do I owe anything?',
      a: dueTotal > 0 ? `${rupees(dueTotal)} due on 05 Jul` : 'Nothing pending — you are all clear',
      icon: 'wallet',
      tone: dueTotal > 0 ? 'bad' : 'good',
      go: () => {
        onClose();
        if (dueTotal > 0) onPay();
        else onGo('transactions');
      },
    },
    {
      q: 'Any complaints still open?',
      a: openIssues > 0 ? `${openIssues} issue${openIssues === 1 ? '' : 's'} being worked on` : 'Nothing open right now',
      icon: 'alert',
      tone: openIssues > 0 ? 'warn' : 'good',
      go: () => {
        onClose();
        onComplaint();
      },
    },
    {
      q: 'What about my gate pass?',
      a: pendingPass
        ? `${pendingPass.type} to ${pendingPass.place} — awaiting approval`
        : 'No pending requests. Tap to raise one.',
      icon: 'exit',
      tone: 'plum',
      go: () => {
        onClose();
        onPass();
      },
    },
    {
      q: 'Where do I study tonight?',
      a: 'Library Annexe has 27 free seats until 12 AM',
      icon: 'book',
      tone: 'sky',
      go: () => {
        onClose();
        onGo('study-room');
      },
    },
    {
      q: 'When is the next shuttle?',
      a: 'R1 to Main Campus in 6 minutes · 08:10 AM',
      icon: 'bus',
      tone: 'teal',
      go: () => {
        onClose();
        onGo('bus-route');
      },
    },
  ];

  return (
    <Sheet open={open} onClose={onClose} title="Quick answers" caption={`For ${STUDENT.name}`} height="86dvh">
      <motion.div variants={stagger} initial="hidden" animate="show">
        {/* Orb hero */}
        <motion.div variants={riseIn}>
          <div
            style={{
              borderRadius: R.xl,
              padding: '20px 18px',
              background: G.night,
              position: 'relative',
              overflow: 'hidden',
              display: 'flex',
              alignItems: 'center',
              gap: 15,
              boxShadow: '0 16px 40px rgba(10,14,26,0.3)',
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -70,
                left: -30,
                width: 200,
                height: 200,
                borderRadius: '50%',
                background: 'radial-gradient(circle, rgba(124,77,255,0.24) 0%, transparent 66%)',
              }}
            />
            <div style={{ position: 'relative', width: 52, height: 52, flexShrink: 0 }}>
              <span className="iridescent" style={{ position: 'absolute', inset: 0, borderRadius: '50%' }} />
              <span
                style={{
                  position: 'absolute',
                  inset: 4,
                  borderRadius: '50%',
                  background: 'radial-gradient(circle at 32% 28%, #2b3040 0%, #12141c 78%)',
                }}
              />
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
                style={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  width: 15,
                  height: 15,
                  marginTop: -7.5,
                  marginLeft: -7.5,
                  borderRadius: '50%',
                  background: 'conic-gradient(from 210deg, #63b3ff, #a78bfa, #f472b6, #fbbf24, #63b3ff)',
                }}
              />
            </div>
            <div style={{ position: 'relative', flex: 1, minWidth: 0 }}>
              <p style={{ fontSize: 15.5, fontWeight: 900, color: '#fff', letterSpacing: '-0.5px' }}>
                Everything, at a glance
              </p>
              <p
                style={{
                  fontSize: 11.5,
                  color: 'rgba(255,255,255,0.6)',
                  fontWeight: 650,
                  marginTop: 5,
                  lineHeight: 1.5,
                }}
              >
                Tap any answer below to jump straight to it.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Answers */}
        <motion.div variants={riseIn} style={{ marginTop: 16 }}>
          <Card pad={0} radius={R.lg} className="e1">
            {answers.map((x, i) => (
              <div key={x.q}>
                <Press
                  onClick={x.go}
                  scale={0.985}
                  style={{
                    width: '100%',
                    alignItems: 'flex-start',
                    justifyContent: 'flex-start',
                    gap: 12,
                    padding: '13px 14px',
                    textAlign: 'left',
                  }}
                >
                  <IconTile name={x.icon} tone={x.tone} size={38} icon={17} radius={13} />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <p style={{ fontSize: 12.5, fontWeight: 850, color: C.ink, letterSpacing: '-0.25px' }}>
                      {x.q}
                    </p>
                    <p
                      style={{
                        fontSize: 11.5,
                        color: C.ink2,
                        fontWeight: 650,
                        marginTop: 5,
                        lineHeight: 1.5,
                      }}
                    >
                      {x.a}
                    </p>
                  </div>
                </Press>
                {i < answers.length - 1 && <Divider inset={64} />}
              </div>
            ))}
          </Card>
        </motion.div>

        <motion.p
          variants={riseIn}
          style={{
            fontSize: 10.5,
            color: C.ink4,
            fontWeight: 650,
            textAlign: 'center',
            marginTop: 16,
            lineHeight: 1.5,
          }}
        >
          Answers are generated from your live hostel data.
        </motion.p>
      </motion.div>
    </Sheet>
  );
}
