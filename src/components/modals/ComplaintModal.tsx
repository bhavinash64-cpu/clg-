import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Droplets, Lightbulb, Wind, Wifi, Bug, Hammer,
  CheckCircle2, ArrowRight, MapPin,
} from 'lucide-react';
import BottomSheet from './BottomSheet';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.065 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 380, damping: 28 } },
};

const categories = [
  { id: 'plumbing',  Icon: Droplets,  label: 'Plumbing',    color: '#0284c7', bg: '#F0F9FF' },
  { id: 'electrical',Icon: Lightbulb, label: 'Electrical',  color: '#CA8A04', bg: '#FEFCE8' },
  { id: 'fan',       Icon: Wind,      label: 'Fan / AC',    color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'wifi',      Icon: Wifi,      label: 'Wi-Fi',       color: '#475569', bg: '#F1F5F9' },
  { id: 'pest',      Icon: Bug,       label: 'Pest Control',color: '#9f1239', bg: '#FFF1F2' },
  { id: 'furniture', Icon: Hammer,    label: 'Furniture',   color: '#b45309', bg: '#FFFBEB' },
];

interface ComplaintModalProps {
  open: boolean;
  onClose: () => void;
}

export default function ComplaintModal({ open, onClose }: ComplaintModalProps) {
  const [cat, setCat] = useState<string | null>(null);
  const [desc, setDesc] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit() {
    if (!cat || !desc.trim()) return;
    setSubmitted(true);
    setTimeout(() => { setSubmitted(false); setCat(null); setDesc(''); onClose(); }, 2400);
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Raise a Complaint" height="85dvh">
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
            style={{ width: 80, height: 80, borderRadius: 30, background: 'linear-gradient(135deg,#16A34A,#15803D)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, boxShadow: '0 10px 30px rgba(22,163,74,0.40)' }}
          >
            <CheckCircle2 size={40} style={{ color: '#fff' }} strokeWidth={2} />
          </motion.div>
          <h3 style={{ fontSize: 22, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px' }}>Complaint Raised!</h3>
          <p style={{ fontSize: 13, color: '#64748b', fontWeight: 600, marginTop: 8, textAlign: 'center', lineHeight: 1.5 }}>
            Ticket #CMP{Math.floor(Math.random() * 9000 + 1000)} created.<br />Our team will contact you shortly.
          </p>
        </motion.div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show">
          <motion.p variants={fadeUp} style={{ fontSize: 13, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 12 }}>
            Category
          </motion.p>
          <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 24 }}>
            {categories.map(({ id, Icon, label, color, bg }) => (
              <motion.button
                key={id}
                whileTap={{ scale: 0.92 }}
                onClick={() => setCat(id)}
                style={{
                  padding: '14px 8px', borderRadius: 18, cursor: 'pointer',
                  background: cat === id ? bg : '#FAFAFA',
                  border: `2px solid ${cat === id ? color : '#F1F5F9'}`,
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8,
                  transition: 'border-color 180ms, background 180ms',
                }}
              >
                <div style={{ width: 44, height: 44, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Icon size={20} style={{ color }} strokeWidth={1.9} />
                </div>
                <span style={{ fontSize: 11, fontWeight: 700, color: cat === id ? color : '#64748b', textAlign: 'center', lineHeight: 1.2 }}>{label}</span>
              </motion.button>
            ))}
          </motion.div>

          <motion.p variants={fadeUp} style={{ fontSize: 13, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 10 }}>Location</motion.p>
          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 14px', background: '#EFF6FF', borderRadius: 16, marginBottom: 20, border: '1.5px solid #BFDBFE' }}>
            <MapPin size={15} style={{ color: '#2563EB', flexShrink: 0 }} />
            <p style={{ fontSize: 13, fontWeight: 700, color: '#1d4ed8' }}>Block A · Room 205 (Auto-detected)</p>
          </motion.div>

          <motion.p variants={fadeUp} style={{ fontSize: 13, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 10 }}>Description</motion.p>
          <motion.textarea
            variants={fadeUp}
            value={desc}
            onChange={e => setDesc(e.target.value)}
            placeholder="Describe the issue clearly… e.g. 'Water is leaking from the tap near the washbasin since yesterday morning.'"
            rows={4}
            style={{
              width: '100%', padding: '14px', borderRadius: 16, resize: 'none',
              fontSize: 13.5, fontWeight: 500, color: '#334155',
              background: '#F8FAFF', border: '1.5px solid #E2E8F0',
              outline: 'none', boxSizing: 'border-box', marginBottom: 22,
              lineHeight: 1.55, fontFamily: 'inherit',
            }}
          />

          <motion.button
            variants={fadeUp}
            whileTap={{ scale: 0.96 }}
            onClick={handleSubmit}
            style={{
              width: '100%', padding: '17px', borderRadius: 20, cursor: 'pointer', border: 'none',
              background: cat && desc.trim() ? 'linear-gradient(135deg,#2563EB,#1d4ed8)' : '#E2E8F0',
              boxShadow: cat && desc.trim() ? '0 8px 24px rgba(37,99,235,0.38)' : 'none',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'background 250ms, box-shadow 250ms',
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 900, color: cat && desc.trim() ? '#fff' : '#94A3B8' }}>
              Submit Complaint
            </span>
            {cat && desc.trim() && <ArrowRight size={18} style={{ color: '#fff' }} strokeWidth={2.5} />}
          </motion.button>
        </motion.div>
      )}
    </BottomSheet>
  );
}
