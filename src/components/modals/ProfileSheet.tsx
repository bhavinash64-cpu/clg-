import { motion } from 'framer-motion';
import {
  BedDouble, GraduationCap, Phone, Mail, Shield, LogOut,
  Settings, Bell, HelpCircle, ChevronRight, Star, TrendingUp, Wallet, CalendarCheck2,
} from 'lucide-react';
import BottomSheet from './BottomSheet';

const stagger = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.055 } },
};
const fadeUp = {
  hidden: { opacity: 0, y: 16, scale: 0.97 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring' as const, stiffness: 400, damping: 28 } },
};

const menuItems = [
  { Icon: Settings,  label: 'Account Settings', sub: 'Edit profile, change password', from: '#2563EB', lightBg: '#EFF6FF' },
  { Icon: Bell,      label: 'Notifications',     sub: 'Manage alerts and reminders',  from: '#7C3AED', lightBg: '#F5F3FF' },
  { Icon: Shield,    label: 'Privacy & Security', sub: 'Data and security settings',  from: '#059669', lightBg: '#ECFDF5' },
  { Icon: HelpCircle,label: 'Help & Support',    sub: 'FAQs and contact support',     from: '#0284c7', lightBg: '#F0F9FF' },
];

export default function ProfileSheet({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <BottomSheet open={open} onClose={onClose} height="88dvh">
      <motion.div variants={stagger} initial="hidden" animate={open ? 'show' : 'hidden'}>
        {/* Avatar + info */}
        <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', paddingBottom: 24, borderBottom: '1px solid #F1F5F9', marginBottom: 20 }}>
          <div style={{
            width: 82, height: 82, borderRadius: 28, marginBottom: 14,
            background: 'linear-gradient(145deg,#60a5fa,#2563EB)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: '0 8px 28px rgba(37,99,235,0.40)',
            fontSize: 36, userSelect: 'none',
          }}>
            🎓
          </div>
          <h2 style={{ fontSize: 22, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.6px' }}>Bhavinash R.</h2>
          <p style={{ fontSize: 13, color: '#64748b', fontWeight: 600, marginTop: 4 }}>Roll No: 22BA1A0501</p>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 8 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#EFF6FF', borderRadius: 10, padding: '5px 10px', border: '1px solid #DBEAFE' }}>
              <BedDouble size={12} style={{ color: '#2563EB' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#2563EB' }}>Room 205 · Block A</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#F0FDF4', borderRadius: 10, padding: '5px 10px', border: '1px solid #BBF7D0' }}>
              <Star size={11} fill="#16A34A" style={{ color: '#16A34A' }} />
              <span style={{ fontSize: 12, fontWeight: 700, color: '#16A34A' }}>Good Standing</span>
            </div>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div variants={fadeUp} style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10, marginBottom: 22 }}>
          {[
            { Icon: CalendarCheck2, value: '96%',  label: 'Attendance', color: '#2563EB', bg: '#EFF6FF' },
            { Icon: Wallet,         value: '₹2.5K', label: 'Pending',    color: '#DC2626', bg: '#FEF2F2' },
            { Icon: TrendingUp,     value: '3',      label: 'Passes Used',color: '#7C3AED', bg: '#F5F3FF' },
          ].map(({ Icon, value, label, color, bg }) => (
            <div key={label} style={{ borderRadius: 18, padding: '14px 10px', background: bg, textAlign: 'center', border: `1px solid ${color}20` }}>
              <Icon size={16} style={{ color, marginBottom: 6 }} strokeWidth={2} />
              <p style={{ fontSize: 17, fontWeight: 900, color: '#0f172a', lineHeight: 1 }}>{value}</p>
              <p style={{ fontSize: 10, fontWeight: 700, color: '#64748b', marginTop: 3 }}>{label}</p>
            </div>
          ))}
        </motion.div>

        {/* Info */}
        <motion.div variants={fadeUp} style={{ background: '#F8FAFF', borderRadius: 20, padding: '14px 16px', marginBottom: 20, border: '1px solid #E8EDF5' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
            {[
              { Icon: GraduationCap, label: 'Course',    value: 'B.Tech – CSE (2022–2026)' },
              { Icon: Phone,         label: 'Phone',     value: '+91 98765 43210' },
              { Icon: Mail,          label: 'Email',     value: 'bhavinash@student.edu' },
            ].map(({ Icon, label, value }) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                <div style={{ width: 36, height: 36, borderRadius: 12, background: '#fff', border: '1px solid #E8EDF5', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                  <Icon size={15} style={{ color: '#2563EB' }} strokeWidth={1.9} />
                </div>
                <div>
                  <p style={{ fontSize: 10, fontWeight: 700, color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '0.4px' }}>{label}</p>
                  <p style={{ fontSize: 13, fontWeight: 700, color: '#0f172a', marginTop: 1 }}>{value}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Menu */}
        <motion.div variants={fadeUp} style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 20 }}>
          {menuItems.map(({ Icon, label, sub, from, lightBg }) => (
            <motion.button
              key={label}
              whileTap={{ scale: 0.97 }}
              style={{
                display: 'flex', alignItems: 'center', gap: 14, padding: '12px 14px',
                background: '#fff', borderRadius: 18, border: '1.5px solid #F1F5F9',
                boxShadow: '0 1px 4px rgba(15,23,42,0.05)', cursor: 'pointer', textAlign: 'left',
              }}
            >
              <div style={{ width: 44, height: 44, borderRadius: 15, background: lightBg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Icon size={19} style={{ color: from }} strokeWidth={1.9} />
              </div>
              <div style={{ flex: 1 }}>
                <p style={{ fontSize: 14, fontWeight: 800, color: '#0f172a' }}>{label}</p>
                <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, marginTop: 2 }}>{sub}</p>
              </div>
              <ChevronRight size={15} style={{ color: '#CBD5E1' }} strokeWidth={2} />
            </motion.button>
          ))}
        </motion.div>

        {/* Logout */}
        <motion.button
          variants={fadeUp}
          whileTap={{ scale: 0.96 }}
          style={{
            width: '100%', padding: '14px 16px', borderRadius: 18, cursor: 'pointer',
            background: '#FEF2F2', border: '1.5px solid #FECACA',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
          }}
        >
          <LogOut size={16} style={{ color: '#DC2626' }} strokeWidth={2} />
          <span style={{ fontSize: 14, fontWeight: 800, color: '#DC2626' }}>Sign Out</span>
        </motion.button>
      </motion.div>
    </BottomSheet>
  );
}
