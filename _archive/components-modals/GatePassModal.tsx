import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ShoppingBag, GraduationCap, Home, Users, Film, MoreHorizontal,
  CheckCircle2, ArrowRight, Calendar, Clock,
} from 'lucide-react';
import BottomSheet from './BottomSheet';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 380, damping: 28 } },
};

const types = [
  { id: 'shopping',  Icon: ShoppingBag,   label: 'Shopping',    color: '#2563EB', bg: '#EFF6FF' },
  { id: 'education', Icon: GraduationCap, label: 'Educational', color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'home',      Icon: Home,          label: 'Home Visit',  color: '#b45309', bg: '#FFFBEB' },
  { id: 'friends',   Icon: Users,         label: 'With Friends',color: '#059669', bg: '#ECFDF5' },
  { id: 'movie',     Icon: Film,          label: 'Movies',      color: '#9f1239', bg: '#FFF1F2' },
  { id: 'other',     Icon: MoreHorizontal,label: 'Other',       color: '#475569', bg: '#F1F5F9' },
];

interface GatePassModalProps {
  open: boolean;
  onClose: () => void;
}

export default function GatePassModal({ open, onClose }: GatePassModalProps) {
  const [type, setType] = useState<string | null>(null);
  const [destination, setDestination] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!type || !destination.trim()) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setType(null); setDestination(''); onClose(); }, 2400);
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="New Gate Pass Request" height="85dvh">
      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '44px 0' }}
        >
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.1 }}
            style={{ width: 80, height: 80, borderRadius: 30, background: 'linear-gradient(135deg,#2563EB,#1d4ed8)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, boxShadow: '0 10px 30px rgba(37,99,235,0.40)' }}
          >
            <span style={{ fontSize: 42 }}>🎒</span>
          </motion.div>
          <h3 style={{ fontSize: 22, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px' }}>Request Submitted!</h3>
          <p style={{ fontSize: 13, color: '#64748b', fontWeight: 600, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
            Gate Pass #GP{Math.floor(Math.random() * 9000 + 1000)} sent for approval.<br />You'll be notified once approved.
          </p>
        </motion.div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p variants={fadeUp} style={{ fontSize: 13, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 12 }}>Outing Type</motion.p>
          <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24 }}>
            {types.map(({ id, Icon, label, color, bg }) => (
              <motion.button
                key={id}
                whileTap={{ scale: 0.92 }}
                onClick={() => setType(id)}
                style={{
                  padding: '14px 8px', borderRadius: 18, cursor: 'pointer',
                  background: type === id ? bg : '#FAFAFA',
                  border: `2px solid ${type === id ? color : '#F1F5F9'}`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  transition: 'border-color 180ms, background 180ms',
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} style={{ color }} strokeWidth={1.9} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: type === id ? color : '#64748b', textAlign: 'center', lineHeight: 1.2 }}>{label}</span>
              </motion.button>
            ))}
          </motion.div>

          <motion.p variants={fadeUp} style={{ fontSize: 13, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 10 }}>Destination</motion.p>
          <motion.input
            variants={fadeUp}
            type="text"
            value={destination}
            onChange={e => setDestination(e.target.value)}
            placeholder="e.g. Inorbit Mall, Cyberabad"
            style={{
              width: '100%', padding: '14px', borderRadius: 16, marginBottom: 20,
              fontSize: 13.5, fontWeight: 500, color: '#334155',
              background: '#F8FAFF', border: '1.5px solid #E2E8F0',
              outline: 'none', boxSizing: 'border-box', fontFamily: 'inherit',
            }}
          />

          {/* Date/time row */}
          <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 24 }}>
            {[
              { Icon: Calendar, label: 'Date',      placeholder: 'Today, 1 Aug', color: '#2563EB', bg: '#EFF6FF' },
              { Icon: Clock,    label: 'Return by', placeholder: '9:00 PM',      color: '#7C3AED', bg: '#F5F3FF' },
            ].map(({ Icon, label, placeholder, color, bg }) => (
              <div key={label} style={{ padding: '12px 14px', borderRadius: 16, background: bg, border: `1.5px solid ${color}25` }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 4 }}>
                  <Icon size={13} style={{ color }} />
                  <p style={{ fontSize: 10, fontWeight: 800, color, textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</p>
                </div>
                <p style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>{placeholder}</p>
              </div>
            ))}
          </motion.div>

          <motion.button
            variants={fadeUp}
            whileTap={{ scale: 0.96 }}
            onClick={handleSubmit}
            style={{
              width: '100%', padding: '17px', borderRadius: 20, cursor: 'pointer', border: 'none',
              background: type && destination.trim() ? 'linear-gradient(135deg,#2563EB,#1d4ed8)' : '#E2E8F0',
              boxShadow: type && destination.trim() ? '0 8px 24px rgba(37,99,235,0.38)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'background 250ms, box-shadow 250ms',
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 900, color: type && destination.trim() ? '#fff' : '#94A3B8' }}>
              Submit for Approval
            </span>
            {type && destination.trim() && <ArrowRight size={18} style={{ color: '#fff' }} strokeWidth={2.5} />}
          </motion.button>
        </motion.div>
      )}
    </BottomSheet>
  );
}
