import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  CreditCard, Smartphone, Building2, Wallet, CheckCircle2, ArrowRight,
  Shield, Lock,
} from 'lucide-react';
import BottomSheet from './BottomSheet';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.07 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { type: 'spring' as const, stiffness: 380, damping: 28 } },
};

const methods = [
  { id: 'upi',    Icon: Smartphone,  label: 'UPI / QR',      sub: 'GPay, PhonePe, Paytm',   color: '#7C3AED', bg: '#F5F3FF' },
  { id: 'card',   Icon: CreditCard,  label: 'Credit / Debit', sub: 'Visa, Mastercard, RuPay', color: '#2563EB', bg: '#EFF6FF' },
  { id: 'net',    Icon: Building2,   label: 'Net Banking',    sub: 'All major banks',         color: '#059669', bg: '#ECFDF5' },
  { id: 'wallet', Icon: Wallet,      label: 'Wallet',         sub: 'Amazon Pay, MobiKwik',    color: '#EA580C', bg: '#FFF7ED' },
];

interface PayModalProps {
  open: boolean;
  onClose: () => void;
  amount?: string;
}

export default function PayModal({ open, onClose, amount = '₹2,500' }: PayModalProps) {
  const [selected, setSelected] = useState<string | null>(null);
  const [paid, setPaid] = useState(false);

  function handlePay() {
    if (!selected) return;
    setPaid(true);
    setTimeout(() => { setPaid(false); setSelected(null); onClose(); }, 2200);
  }

  return (
    <BottomSheet open={open} onClose={onClose} title="Pay Fees" height="80dvh">
      {paid ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', stiffness: 400, damping: 22 }}
          style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '40px 0' }}
        >
          <motion.div
            initial={{ scale: 0 }} animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 500, damping: 20, delay: 0.1 }}
            style={{ width: 80, height: 80, borderRadius: 30, background: 'linear-gradient(135deg,#16A34A,#15803D)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18, boxShadow: '0 10px 30px rgba(22,163,74,0.40)' }}
          >
            <CheckCircle2 size={40} style={{ color: '#fff' }} strokeWidth={2} />
          </motion.div>
          <h3 style={{ fontSize: 22, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px' }}>Payment Initiated!</h3>
          <p style={{ fontSize: 13, color: '#64748b', fontWeight: 600, marginTop: 6, textAlign: 'center' }}>Your payment of {amount} is being processed.</p>
        </motion.div>
      ) : (
        <motion.div variants={stagger} initial="hidden" animate="show">
          {/* Amount card */}
          <motion.div
            variants={fadeUp}
            style={{
              borderRadius: 24, padding: '20px 20px', marginBottom: 22,
              background: 'linear-gradient(135deg,#1E40AF,#2563EB)',
              boxShadow: '0 10px 30px rgba(37,99,235,0.35)',
            }}
          >
            <p style={{ fontSize: 11, color: 'rgba(147,197,253,0.8)', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1.5px' }}>Amount Due</p>
            <p style={{ fontSize: 44, fontWeight: 900, color: '#fff', lineHeight: 1.1, marginTop: 6, letterSpacing: '-2px' }}>{amount}</p>
            <p style={{ fontSize: 12, color: 'rgba(147,197,253,0.85)', fontWeight: 600, marginTop: 6 }}>July 2025 · Hostel Fees · Due in 6 days</p>
          </motion.div>

          {/* Payment methods */}
          <motion.p variants={fadeUp} style={{ fontSize: 13, fontWeight: 800, color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 12 }}>
            Select Payment Method
          </motion.p>
          <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 22 }}>
            {methods.map(({ id, Icon, label, sub, color, bg }) => (
              <motion.button
                key={id}
                whileTap={{ scale: 0.97 }}
                onClick={() => setSelected(id)}
                style={{
                  display: 'flex', alignItems: 'center', gap: 14,
                  padding: '14px 16px', borderRadius: 18, cursor: 'pointer', textAlign: 'left',
                  background: selected === id ? bg : '#fff',
                  border: `2px solid ${selected === id ? color : '#F1F5F9'}`,
                  boxShadow: selected === id ? `0 4px 14px ${color}22` : '0 1px 4px rgba(15,23,42,0.04)',
                  transition: 'border-color 180ms, background 180ms',
                }}
              >
                <div style={{ width: 46, height: 46, borderRadius: 15, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={21} style={{ color }} strokeWidth={1.9} />
                </div>
                <div style={{ flex: 1 }}>
                  <p style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>{label}</p>
                  <p style={{ fontSize: 11.5, color: '#94a3b8', fontWeight: 600, marginTop: 2 }}>{sub}</p>
                </div>
                <motion.div
                  animate={{ scale: selected === id ? 1 : 0.6, opacity: selected === id ? 1 : 0 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                  style={{ width: 20, height: 20, borderRadius: 999, background: color, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}
                >
                  <CheckCircle2 size={12} style={{ color: '#fff' }} strokeWidth={2.5} />
                </motion.div>
              </motion.button>
            ))}
          </motion.div>

          {/* Security note */}
          <motion.div variants={fadeUp} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '10px 14px', background: '#F0FDF4', borderRadius: 14, border: '1px solid #BBF7D0', marginBottom: 20 }}>
            <Lock size={13} style={{ color: '#16A34A', flexShrink: 0 }} />
            <p style={{ fontSize: 11.5, color: '#166534', fontWeight: 600 }}>256-bit SSL encrypted · Powered by Razorpay</p>
            <Shield size={13} style={{ color: '#16A34A', flexShrink: 0, marginLeft: 'auto' }} />
          </motion.div>

          {/* Pay button */}
          <motion.button
            variants={fadeUp}
            whileTap={{ scale: 0.96 }}
            onClick={handlePay}
            style={{
              width: '100%', padding: '17px', borderRadius: 20, cursor: 'pointer',
              background: selected ? 'linear-gradient(135deg,#2563EB,#1d4ed8)' : '#E2E8F0',
              boxShadow: selected ? '0 8px 24px rgba(37,99,235,0.38)' : 'none',
              border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
              transition: 'background 250ms, box-shadow 250ms',
            }}
          >
            <span style={{ fontSize: 16, fontWeight: 900, color: selected ? '#fff' : '#94A3B8' }}>
              {selected ? `Pay ${amount}` : 'Select a payment method'}
            </span>
            {selected && <ArrowRight size={18} style={{ color: '#fff' }} strokeWidth={2.5} />}
          </motion.button>
        </motion.div>
      )}
    </BottomSheet>
  );
}
