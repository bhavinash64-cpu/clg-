import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import {
  ChevronRight, ChevronDown, Home, Zap, Wrench, MoreHorizontal,
  CreditCard, Download, Clock, Wallet, ArrowDownLeft,
  UtensilsCrossed, TrendingUp, Shield, CheckCircle2, ArrowRight,
} from 'lucide-react';
import Header from '@/components/layout/Header';
import PayModal from '@/components/modals/PayModal';

const spring = { type: 'spring' as const, stiffness: 380, damping: 28 };
const stagger = { hidden: { opacity: 0 }, show: { opacity: 1, transition: { staggerChildren: 0.065 } } };
const fadeUp = { hidden: { opacity: 0, y: 18, scale: 0.97 }, show: { opacity: 1, y: 0, scale: 1, transition: spring } };

const tabs = ['Overview', 'Transactions', 'Invoices'];

const feeItems = [
  { label: 'Hostel Rent',   amount: '₹4,000', paid: true,  Icon: Home,            color: '#2563EB', bg: '#EFF6FF' },
  { label: 'Mess Charges',  amount: '₹2,800', paid: true,  Icon: UtensilsCrossed, color: '#EA580C', bg: '#FFF7ED' },
  { label: 'Electricity',   amount: '₹600',   paid: false, Icon: Zap,             color: '#CA8A04', bg: '#FEFCE8' },
  { label: 'Maintenance',   amount: '₹500',   paid: false, Icon: Wrench,          color: '#7C3AED', bg: '#F5F3FF' },
  { label: 'Other Charges', amount: '₹600',   paid: false, Icon: MoreHorizontal,  color: '#64748B', bg: '#F1F5F9' },
];

const transactions = [
  { id: '1', title: 'Fees Payment – June', txnId: 'TXN1234567890', date: '05 Jun 2025', time: '09:15 AM', amount: '₹5,000' },
  { id: '2', title: 'Mess Advance',         txnId: 'TXN1234567881', date: '01 Jun 2025', time: '08:40 AM', amount: '₹2,000' },
  { id: '3', title: 'Laundry Charges',      txnId: 'TXN1234567870', date: '28 May 2025', time: '03:20 PM', amount: '₹350'   },
];

function Section({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-20px' });
  return <motion.div ref={ref} variants={stagger} initial="hidden" animate={inView ? 'show' : 'hidden'}>{children}</motion.div>;
}

export default function Payments({ onProfileClick }: { onProfileClick?: () => void }) {
  const [activeTab, setActiveTab] = useState('Overview');
  const [expandedFee, setExpandedFee] = useState<string | null>(null);
  const [payOpen, setPayOpen] = useState(false);
  const lastStRef = useRef(0);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const st = e.currentTarget.scrollTop;
    const dir = st > lastStRef.current ? 'down' : 'up';
    lastStRef.current = st;
    window.dispatchEvent(new CustomEvent('hostelx:scroll', { detail: { dir, st } }));
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: '#F2F4F8' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 40, flexShrink: 0 }}>
        <Header title="Payments" subtitle="Fees & Transactions" onProfileClick={onProfileClick} />
      </div>

      <div className="no-scrollbar scroll-view" onScroll={handleScroll} style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>

        {/* ══ HERO BALANCE CARD ══ */}
        <Section>
          <motion.div variants={fadeUp} style={{ padding: '18px 18px 0' }}>
            <div style={{ borderRadius: 28, padding: '22px 22px 20px', position: 'relative', overflow: 'hidden', background: 'linear-gradient(145deg, #1e3a8a 0%, #1d4ed8 50%, #2563eb 80%, #3b5cf6 100%)', boxShadow: '0 18px 56px rgba(37,99,235,0.45)' }}>
              {/* Decorative circles */}
              <div style={{ position: 'absolute', top: -30, right: -30, width: 130, height: 130, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
              <div style={{ position: 'absolute', bottom: -20, left: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />

              <div style={{ position: 'relative', zIndex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
                  <div>
                    <p style={{ fontSize: 9.5, color: 'rgba(147,197,253,0.75)', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '2px' }}>Outstanding Balance</p>
                    <motion.p
                      initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.12, ...spring }}
                      style={{ fontSize: 40, fontWeight: 900, color: '#fff', lineHeight: 1, marginTop: 8, letterSpacing: '-2.5px' }}
                    >
                      ₹2,500
                    </motion.p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8 }}>
                      <motion.span
                        animate={{ opacity: [1, 0.35, 1] }} transition={{ duration: 1.8, repeat: Infinity }}
                        style={{ width: 6, height: 6, borderRadius: '50%', background: '#fca5a5', display: 'inline-block' }}
                      />
                      <p style={{ fontSize: 11.5, color: '#fca5a5', fontWeight: 700 }}>Due on 05 Jul 2025</p>
                    </div>
                  </div>
                  <div style={{ width: 52, height: 52, borderRadius: 18, background: 'rgba(255,255,255,0.14)', border: '1px solid rgba(255,255,255,0.18)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 24 }}>💳</div>
                </div>

                <div style={{ marginTop: 20, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', gap: 14 }}>
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 9.5, color: 'rgba(147,197,253,0.6)', fontWeight: 600 }}>Last Payment</p>
                    <p style={{ fontSize: 15, fontWeight: 900, color: '#fff', marginTop: 2 }}>₹5,000</p>
                    <p style={{ fontSize: 10, color: '#93c5fd', fontWeight: 600 }}>05 Jun 2025 ✓</p>
                  </div>
                  <div style={{ width: 1, height: 44, background: 'rgba(255,255,255,0.13)' }} />
                  <div style={{ flex: 1 }}>
                    <p style={{ fontSize: 9.5, color: 'rgba(147,197,253,0.6)', fontWeight: 600 }}>Next Due</p>
                    <p style={{ fontSize: 15, fontWeight: 900, color: '#fff', marginTop: 2 }}>05 Jul 2025</p>
                    <p style={{ fontSize: 10, color: '#fde68a', fontWeight: 700 }}>In 6 days</p>
                  </div>
                  <motion.button
                    whileTap={{ scale: 0.93 }}
                    onClick={() => setPayOpen(true)}
                    style={{ display: 'flex', alignItems: 'center', gap: 5, background: '#fff', color: '#1d4ed8', padding: '10px 15px', borderRadius: 16, fontSize: 12.5, fontWeight: 900, flexShrink: 0, boxShadow: '0 4px 16px rgba(0,0,0,0.22)', border: 'none', cursor: 'pointer' }}
                  >
                    Pay <ArrowRight size={12} strokeWidth={2.5} />
                  </motion.button>
                </div>
              </div>
            </div>
          </motion.div>
        </Section>

        {/* ══ PROGRESS ══ */}
        <Section>
          <motion.div variants={fadeUp} style={{ padding: '12px 18px 0' }}>
            <div style={{ background: '#fff', borderRadius: 22, padding: '16px', boxShadow: '0 3px 14px rgba(10,15,30,0.07)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                <p style={{ fontSize: 12.5, fontWeight: 700, color: '#334155' }}>Payment Progress · Jul 2025</p>
                <p style={{ fontSize: 13.5, fontWeight: 900, color: '#2563EB' }}>70.6%</p>
              </div>
              <div style={{ height: 9, background: '#F1F5F9', borderRadius: 999, overflow: 'hidden' }}>
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: '70.6%' }}
                  transition={{ delay: 0.3, duration: 0.9, ease: [0.25, 1, 0.5, 1] }}
                  style={{ height: '100%', borderRadius: 999, background: 'linear-gradient(90deg,#3b82f6,#1d4ed8)', boxShadow: '0 0 10px rgba(59,130,246,0.45)' }}
                />
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10 }}>
                {[{ dot: '#3b82f6', label: 'Paid: ₹6,000' }, { dot: '#F87171', label: 'Due: ₹2,500' }, { dot: '#CBD5E1', label: 'Total: ₹8,500' }].map(({ dot, label }) => (
                  <div key={label} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ width: 7, height: 7, borderRadius: '50%', background: dot, flexShrink: 0, display: 'inline-block' }} />
                    <p style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>{label}</p>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </Section>

        {/* ══ QUICK ACTIONS ══ */}
        <Section>
          <motion.div variants={fadeUp} style={{ padding: '14px 18px 0' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 9 }}>
              {[
                { label: 'Pay Now',  Icon: CreditCard, color: '#2563EB', bg: '#EFF6FF', action: () => setPayOpen(true) },
                { label: 'Download', Icon: Download,   color: '#0284C7', bg: '#F0F9FF', action: undefined },
                { label: 'History',  Icon: Clock,      color: '#7C3AED', bg: '#F5F3FF', action: undefined },
                { label: 'Wallet',   Icon: Wallet,     color: '#059669', bg: '#F0FDF4', action: undefined },
              ].map(({ label, Icon, color, bg, action }) => (
                <motion.button
                  key={label}
                  whileTap={{ scale: 0.88 }}
                  onClick={action}
                  style={{ borderRadius: 18, padding: '13px 6px', border: 'none', cursor: 'pointer', background: '#fff', boxShadow: '0 3px 12px rgba(10,15,30,0.07)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}
                >
                  <div style={{ width: 42, height: 42, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <Icon size={19} strokeWidth={1.9} style={{ color }} />
                  </div>
                  <span style={{ fontSize: 10, fontWeight: 700, color: '#334155', textAlign: 'center' }}>{label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </Section>

        {/* ══ TABS ══ */}
        <Section>
          <motion.div variants={fadeUp} style={{ padding: '16px 18px 0' }}>
            <div style={{ background: '#E4E8F0', borderRadius: 16, padding: 4, display: 'flex', gap: 3 }}>
              {tabs.map(tab => (
                <motion.button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  whileTap={{ scale: 0.96 }}
                  style={{ flex: 1, padding: '9px 4px', fontSize: 11.5, fontWeight: 700, borderRadius: 12, border: 'none', cursor: 'pointer', background: activeTab === tab ? '#fff' : 'transparent', color: activeTab === tab ? '#2563EB' : '#94A3B8', boxShadow: activeTab === tab ? '0 2px 8px rgba(10,15,30,0.12)' : 'none', transition: 'all 200ms ease' }}
                >
                  {tab}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </Section>

        <AnimatePresence mode="wait">
          {activeTab === 'Overview' && (
            <motion.div
              key="overview"
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={spring}
            >
              {/* Fee Breakdown */}
              <Section>
                <div style={{ padding: '18px 18px 0' }}>
                  <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 13 }}>
                    <div>
                      <h2 style={{ fontSize: 17, fontWeight: 900, color: '#0A0F1E', letterSpacing: '-0.5px' }}>Fee Breakdown</h2>
                      <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, marginTop: 2 }}>July 2025</p>
                    </div>
                    <motion.button whileTap={{ scale: 0.92 }} style={{ display: 'flex', alignItems: 'center', gap: 4, background: '#EFF6FF', border: '1px solid #DBEAFE', borderRadius: 11, padding: '5px 9px', cursor: 'pointer' }}>
                      <span style={{ fontSize: 11, color: '#2563EB', fontWeight: 700 }}>Jul 2025</span>
                      <ChevronDown size={11} style={{ color: '#3b82f6' }} />
                    </motion.button>
                  </motion.div>

                  <div style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 3px 14px rgba(10,15,30,0.08)' }}>
                    {feeItems.map(({ label, amount, paid, Icon, color, bg }, idx) => (
                      <motion.div key={label} variants={fadeUp}>
                        <motion.button
                          whileTap={{ scale: 0.99 }}
                          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 15px', background: 'none', border: 'none', cursor: 'pointer' }}
                          onClick={() => setExpandedFee(expandedFee === label ? null : label)}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 15, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <Icon size={18} style={{ color }} strokeWidth={1.9} />
                            </div>
                            <div style={{ textAlign: 'left' }}>
                              <p style={{ fontSize: 13, fontWeight: 800, color: '#0A0F1E' }}>{label}</p>
                              {paid && (
                                <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                                  <CheckCircle2 size={9} style={{ color: '#16A34A' }} />
                                  <span style={{ fontSize: 9.5, color: '#16A34A', fontWeight: 800 }}>Paid</span>
                                </div>
                              )}
                            </div>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                            <span style={{ fontSize: 14.5, fontWeight: 900, color: paid ? '#16A34A' : '#0A0F1E' }}>{amount}</span>
                            <motion.div animate={{ rotate: expandedFee === label ? 180 : 0 }} transition={spring}>
                              <ChevronDown size={13} style={{ color: '#94a3b8' }} />
                            </motion.div>
                          </div>
                        </motion.button>
                        <AnimatePresence>
                          {expandedFee === label && (
                            <motion.div
                              key="expand"
                              initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}
                              transition={spring}
                              style={{ overflow: 'hidden' }}
                            >
                              <div style={{ padding: '10px 15px 14px', borderTop: '1px solid #EFF6FF', background: '#F8FAFF' }}>
                                {[
                                  { key: 'Status',     val: paid ? '✓ Paid' : 'Pending',            bg: paid ? '#DCFCE7' : '#FEE2E2', color: paid ? '#166534' : '#991B1B' },
                                  { key: 'Bill Period', val: '1 Jul – 31 Jul 2025', bg: '#F1F5F9', color: '#334155' },
                                ].map(({ key, val, bg: b, color: c }) => (
                                  <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '5px 0' }}>
                                    <p style={{ fontSize: 11, color: '#64748b', fontWeight: 600 }}>{key}</p>
                                    <span style={{ fontSize: 10, fontWeight: 800, padding: '3px 9px', borderRadius: 999, background: b, color: c }}>{val}</span>
                                  </div>
                                ))}
                                {!paid && (
                                  <motion.button
                                    whileTap={{ scale: 0.94 }}
                                    onClick={() => setPayOpen(true)}
                                    style={{ marginTop: 10, width: '100%', padding: '10px', borderRadius: 13, background: 'linear-gradient(135deg,#2563EB,#1d4ed8)', color: '#fff', fontSize: 12.5, fontWeight: 800, border: 'none', cursor: 'pointer', boxShadow: '0 4px 14px rgba(37,99,235,0.38)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6 }}
                                  >
                                    Pay Now <ArrowRight size={12} strokeWidth={2.5} />
                                  </motion.button>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                        {idx < feeItems.length - 1 && <div style={{ height: 1, marginLeft: 71, background: '#F1F5F9' }} />}
                      </motion.div>
                    ))}
                    {/* Summary */}
                    <div style={{ margin: '10px 12px 12px', borderRadius: 16, padding: '13px 12px', background: 'linear-gradient(135deg,#EFF6FF,#EEF2FF)', border: '1px solid #BFDBFE', display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                      {[{ label: 'Total', value: '₹8,500', color: '#0A0F1E' }, { label: 'Paid', value: '₹6,000', color: '#16A34A' }, { label: 'Due', value: '₹2,500', color: '#DC2626' }].map(({ label, value, color }, i) => (
                        <div key={label} style={{ textAlign: 'center', borderLeft: i > 0 ? '1px solid #BFDBFE' : 'none' }}>
                          <p style={{ fontSize: 8.5, color: '#64748b', fontWeight: 900, textTransform: 'uppercase', letterSpacing: '0.5px' }}>{label}</p>
                          <p style={{ fontSize: 14, fontWeight: 900, marginTop: 4, color }}>{value}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Section>

              {/* Recent Transactions */}
              <Section>
                <div style={{ padding: '18px 18px 0' }}>
                  <motion.div variants={{ hidden: { opacity: 0 }, show: { opacity: 1 } }} style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: 13 }}>
                    <div>
                      <h2 style={{ fontSize: 17, fontWeight: 900, color: '#0A0F1E', letterSpacing: '-0.5px' }}>Recent Transactions</h2>
                      <p style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, marginTop: 2 }}>Payment history</p>
                    </div>
                    <motion.button whileTap={{ scale: 0.92 }} style={{ display: 'flex', alignItems: 'center', gap: 2, background: 'none', border: 'none', cursor: 'pointer' }}>
                      <span style={{ fontSize: 12, color: '#2563EB', fontWeight: 700 }}>View all</span>
                      <ChevronRight size={12} style={{ color: '#2563EB' }} strokeWidth={2.5} />
                    </motion.button>
                  </motion.div>
                  <div style={{ background: '#fff', borderRadius: 24, overflow: 'hidden', boxShadow: '0 3px 14px rgba(10,15,30,0.08)' }}>
                    {transactions.map(({ id, title, txnId, date, time, amount }, idx) => (
                      <motion.div key={id} variants={fadeUp}>
                        <motion.button
                          whileTap={{ scale: 0.99 }}
                          style={{ width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '13px 15px', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left' }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                            <div style={{ width: 44, height: 44, borderRadius: 15, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                              <ArrowDownLeft size={18} strokeWidth={2.2} style={{ color: '#2563EB' }} />
                            </div>
                            <div>
                              <p style={{ fontSize: 13, fontWeight: 800, color: '#0A0F1E' }}>{title}</p>
                              <p style={{ fontSize: 9.5, color: '#94a3b8', fontWeight: 600, marginTop: 1 }}>ID: {txnId}</p>
                              <div style={{ display: 'flex', alignItems: 'center', gap: 4, marginTop: 2 }}>
                                <Clock size={9} style={{ color: '#94a3b8' }} />
                                <p style={{ fontSize: 9.5, color: '#94a3b8', fontWeight: 600 }}>{date} · {time}</p>
                              </div>
                            </div>
                          </div>
                          <div style={{ textAlign: 'right', flexShrink: 0 }}>
                            <p style={{ fontSize: 14, fontWeight: 900, color: '#0A0F1E' }}>{amount}</p>
                            <span style={{ fontSize: 8.5, fontWeight: 900, padding: '3px 7px', borderRadius: 999, display: 'inline-block', marginTop: 3, background: '#DCFCE7', color: '#166534', textTransform: 'uppercase' }}>Success</span>
                          </div>
                        </motion.button>
                        {idx < transactions.length - 1 && <div style={{ height: 1, marginLeft: 71, background: '#F1F5F9' }} />}
                      </motion.div>
                    ))}
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '11px 15px', background: 'rgba(239,246,255,0.6)', borderTop: '1px solid #F1F5F9' }}>
                      <Shield size={12} style={{ color: '#3b82f6', flexShrink: 0 }} />
                      <p style={{ fontSize: 10.5, color: '#1d4ed8', fontWeight: 600 }}>Fees once paid are non-refundable.</p>
                    </div>
                  </div>
                </div>
              </Section>
            </motion.div>
          )}

          {activeTab !== 'Overview' && (
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
              transition={spring}
              style={{ padding: '60px 20px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
            >
              <div style={{ width: 70, height: 70, borderRadius: 24, background: '#EFF6FF', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 16 }}>
                <TrendingUp size={28} strokeWidth={1.7} style={{ color: '#2563EB' }} />
              </div>
              <p style={{ fontSize: 15, fontWeight: 900, color: '#334155' }}>No {activeTab} yet</p>
              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 6, fontWeight: 500 }}>Your {activeTab.toLowerCase()} will appear here</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div style={{ height: 120 }} />
      </div>

      <PayModal open={payOpen} onClose={() => setPayOpen(false)} />
    </div>
  );
}
