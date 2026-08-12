import { useState, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import BottomNav from '@/components/layout/BottomNav';
import ProfileSheet from '@/components/modals/ProfileSheet';
import Dashboard from '@/pages/Dashboard';
import Hostel from '@/pages/Hostel';
import Payments from '@/pages/Payments';
import Outing from '@/pages/Outing';
import Complaints from '@/pages/Complaints';
import type { TabId } from '@/types';

function StatusBar() {
  const [time, setTime] = useState(() => {
    const d = new Date();
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`;
  });
  useEffect(() => {
    const id = setInterval(() => {
      const d = new Date();
      setTime(`${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}`);
    }, 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex items-center justify-between px-5 py-2 bg-white">
      <span className="text-[13px] font-black text-slate-900 tabular-nums">{time}</span>
      <div className="flex items-center gap-1.5">
        <div className="flex items-end gap-[2px]">
          {[3, 5, 7, 9].map((h, i) => (
            <div key={i} className={`w-[3px] rounded-sm ${i < 3 ? 'bg-slate-900' : 'bg-slate-300'}`} style={{ height: h }} />
          ))}
        </div>
        <svg width="15" height="11" viewBox="0 0 15 11" fill="none">
          <path d="M7.5 8a1 1 0 1 1 0 2 1 1 0 0 1 0-2Z" fill="#0F172A" />
          <path d="M7.5 5.5c1.3 0 2.5.52 3.36 1.37l.78-.78A5.45 5.45 0 0 0 7.5 4.2a5.45 5.45 0 0 0-4.14 1.89l.78.78A3.93 3.93 0 0 1 7.5 5.5Z" fill="#0F172A" />
          <path d="M7.5 2.5c2.18 0 4.16.87 5.6 2.28l.78-.78A8.23 8.23 0 0 0 7.5 1.1a8.23 8.23 0 0 0-6.38 2.9l.78.78A6.71 6.71 0 0 1 7.5 2.5Z" fill="#0F172A" />
        </svg>
        <div className="flex items-center gap-[1px]">
          <div className="relative w-[26px] h-[13px] border-[1.5px] border-slate-900 rounded-[3px] p-[1.5px]">
            <div className="h-full bg-slate-900 rounded-[1px]" style={{ width: '80%' }} />
          </div>
          <div className="w-[2px] h-[8px] bg-slate-900 rounded-r-sm" />
        </div>
      </div>
    </div>
  );
}

const pageVariants = {
  initial: { opacity: 0, y: 14, scale: 0.984 },
  animate: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.24, ease: [0.25, 1, 0.5, 1] as [number,number,number,number] } },
  exit:    { opacity: 0, y: -8, scale: 0.991, transition: { duration: 0.15, ease: [0.4, 0, 1, 1] as [number,number,number,number] } },
};

function Screen({ tab, onProfileClick }: { tab: TabId; onProfileClick: () => void }) {
  switch (tab) {
    case 'dashboard':  return <Dashboard onProfileClick={onProfileClick} />;
    case 'payments':   return <Payments onProfileClick={onProfileClick} />;
    case 'hostel':     return <Hostel onProfileClick={onProfileClick} />;
    case 'outing':     return <Outing onProfileClick={onProfileClick} />;
    case 'complaints': return <Complaints onProfileClick={onProfileClick} />;
  }
}

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>('dashboard');
  const [profileOpen, setProfileOpen] = useState(false);

  function handleTabChange(tab: TabId) {
    if (tab === activeTab) return;
    setActiveTab(tab);
  }

  const innerContent = (
    <>
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={activeTab}
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}
        >
          <Screen tab={activeTab} onProfileClick={() => setProfileOpen(true)} />
        </motion.div>
      </AnimatePresence>
      <BottomNav active={activeTab} onChange={handleTabChange} />
    </>
  );

  return (
    <>
      {/* ── DESKTOP: premium phone shell ── */}
      <div className="hidden md:flex min-h-screen items-center justify-center relative overflow-hidden"
        style={{ background: 'linear-gradient(135deg, #0f172a 0%, #0a1628 40%, #0d1f3c 70%, #0f172a 100%)' }}
      >
        {/* Ambient blobs */}
        <div style={{ position: 'absolute', width: 600, height: 600, borderRadius: '50%', background: 'radial-gradient(circle, rgba(37,99,235,0.18) 0%, transparent 70%)', top: '50%', left: '50%', transform: 'translate(-50%,-50%)', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)', top: '20%', right: '20%', pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.10) 0%, transparent 70%)', bottom: '20%', left: '22%', pointerEvents: 'none' }} />

        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.93 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, ease: [0.25, 1, 0.5, 1] as [number,number,number,number] }}
          className="relative flex flex-col overflow-hidden"
          style={{
            width: 393, height: 852, borderRadius: 52,
            border: '6px solid #1e293b',
            boxShadow: '0 0 0 1px #334155, 0 70px 140px rgba(0,0,0,0.80), 0 30px 60px rgba(0,0,0,0.55), inset 0 0 0 1px rgba(255,255,255,0.05)',
            background: '#F2F4F8',
          }}
        >
          {/* Notch */}
          <div className="absolute top-[10px] left-1/2 -translate-x-1/2 z-50"
            style={{ width: 120, height: 34, background: '#090e1a', borderRadius: 20 }}
          />
          <div className="pt-[44px] shrink-0 bg-white">
            <StatusBar />
          </div>
          <div style={{ flex: 1, overflow: 'hidden', display: 'flex', flexDirection: 'column', position: 'relative' }}>
            {innerContent}
          </div>
          {/* Home indicator */}
          <div className="absolute bottom-[7px] left-1/2 -translate-x-1/2 w-[118px] h-[4px] rounded-full bg-slate-900/55 z-50" />
        </motion.div>
      </div>

      {/* ── MOBILE: full screen ── */}
      <div className="md:hidden"
        style={{ height: '100dvh', overflow: 'hidden', background: '#F2F4F8', position: 'relative', display: 'flex', flexDirection: 'column' }}
      >
        {innerContent}
      </div>

      {/* Global profile sheet */}
      <ProfileSheet open={profileOpen} onClose={() => setProfileOpen(false)} />
    </>
  );
}
