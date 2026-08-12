import { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Header from '@/components/layout/Header';
import { HXCard, HXButton, HXAvatar, HXIconContainer } from '@/components/primitives';
import { cn } from '@/lib/utils';

// Mock data - in a real app, this would come from hooks or state management
const mockData = {
  user: {
    name: 'Bhavinash',
    room: '205',
    block: 'A',
    year: '2nd Year',
    attendance: {
      percentage: 96,
      change: '+1.2%',
      lastMarked: '09:15 AM'
    },
    payments: {
      paid: '�₹6,800',
      nextDue: 'Aug 15'
    },
    issues: {
      open: 2,
      awaitingAction: 1
    }
  },
  today: {
    food: {
      meal: 'Breakfast',
      time: '8:00 – 9:30 AM'
    }
  },
  quickActions: [
    { label: 'Pay Fees', icon: 'Wallet', variant: 'primary' },
    { label: 'Raise Issue', icon: 'TriangleAlert', variant: 'error' },
    { label: 'Gate Pass', icon: 'LogOut', variant: 'info' },
    { label: 'Bus Route', icon: 'Bus', variant: 'success' },
    { label: 'Food Menu', icon: 'UtensilsCrossed', variant: 'warning' },
    { label: 'Quick Help', icon: 'Zap', variant: 'muted' }
  ],
  notices: [
    { id: '1', icon: 'Bell', title: 'Mess closed on 2nd July (Evening)', time: 'Today · 11:30 AM', variant: 'error' },
    { id: '2', icon: 'Home', title: 'Room inspection on 5th July at 10 AM', time: 'Yesterday · 4:45 PM', variant: 'warning' },
    { id: '3', icon: 'CreditCard', title: 'Fees due in 6 days — ₹2,500', time: 'Yesterday · 9:00 AM', variant: 'info' },
    { id: '4', icon: 'CheckCircle', title: 'Attendance marked — 09:15 AM', time: 'Today · 9:15 AM', variant: 'success' }
  ]
};

export default function Dashboard({ onProfileClick }: { onProfileClick?: () => void }) {
  const [bannerIdx, setBannerIdx] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const lastStRef = useRef(0);
  const [payOpen, setPayOpen] = useState(false);
  const [complaintOpen, setComplaintOpen] = useState(false);

  // Dynamic greeting based on time
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good Morning � ☀��️';
    if (hour < 17) return 'Good Afternoon � ☀��️';
    if (hour < 20) return 'Good Evening �� 🌤��️';
    return 'Good Night �� 🌙';
  };

  useEffect(() => {
    timerRef.current = setInterval(() => setBannerIdx(i => (i + 1) % 3), 4500);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, []);

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const st = e.currentTarget.scrollTop;
    const dir = st > lastStRef.current ? 'down' : 'up';
    lastStRef.current = st;
    window.dispatchEvent(new CustomEvent('hostelx:scroll', { detail: { dir, st } }));
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--color-background)' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 40, flexShrink: 0 }}>
        <Header 
          title="HostelX" 
          subtitle="For Student Living" 
          onProfileClick={onProfileClick} 
        />
      </div>

      <div className="no-scrollbar scroll-view" onScroll={handleScroll} style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
        {/* HERO SECTION - restructured per spec */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ 
            padding: 'var(--spacing-5) var(--spacing-4) var(--spacing-6)', 
            background: 'linear-gradient(160deg, var(--color-primary)/10 0%, var(--color-background) 60%)' 
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
            style={{ 
              display: 'flex', 
              flexDirection: 'column', 
              gap: 'var(--spacing-2)' 
            }}
          >
            <p className="text-[var(--text-metadata)] font-[var(--weight-semibold)] text-muted-foreground">
              {getGreeting()}
            </p>
            <h1 className="text-[var(--text-page-title)] font-[var(--weight-black)] tracking-[var(--tracking-tighter)] text-foreground">
              Hey, <span className="text-primary">{mockData.user.name}</span>!
            </h1>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              �� 🏠 Room {mockData.user.room} · Block {mockData.user.block} · {mockData.user.year}
            </p>
          </motion.div>

          {/* Attendance badge (optional, we can keep it as a small badge) */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            style={{ 
              alignSelf: 'flex-start',
              background: 'var(--color-success)',
              color: 'white',
              borderRadius: 'var(--radius-lg)',
              padding: 'var(--spacing-3) var(--spacing-4)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'flex-start',
              gap: 'var(--spacing-1)'
            }}
          >
            <div className="flex items-center gap-2">
              <div className="h-3 w-3 bg-success/20 rounded-full" />
              <span className="text-xs font-semibold text-success/80 uppercase tracking-wider">ATTENDANCE</span>
            </div>
            <p className="text-[var(--text-display)] font-[var(--weight-bold)] leading-none">
              � ✓ {mockData.user.attendance.percentage}%
            </p>
            <p className="text-[var(--text-metadata)] font-[var(--weight-medium)] text-success/80">
              {mockData.user.attendance.lastMarked}
            </p>
          </motion.div>
        </motion.div>

        {/* SPEC SECTIONS: TODAY, MY HOSTEL, ATTENTION, PAYMENTS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-4)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))' 
          }}
        >
          {/* Today's Attendance */}
          <HXCard variant="metric" className="border border-primary/10 bg-primary/5">
            <div className="flex items-center justify-between pb-2">
              <h3 className="text-[var(--text-metadata)] font-[var(--weight-semibold)] text-primary/80">TODAY'S ATTENDANCE</h3>
              <span className="text-xs font-medium bg-primary/20 text-primary rounded-full px-2 py-0.5">
                {mockData.user.attendance.change}
              </span>
            </div>
            <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-primary">
              {mockData.user.attendance.percentage}%
            </p>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              Present · {mockData.user.attendance.lastMarked}
            </p>
          </HXCard>

          {/* My Hostel */}
          <HXCard variant="base" className="border border-primary/5 bg-card/90">
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg" 
                   style={{ background: 'var(--color-primary-light)' }}>
                <span className="text-[var(--text-body)] font-[var(--weight-bold)] text-primary">���🏠</span>
              </div>
              <div className="flex flex-col">
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">YOUR ROOM</p>
                <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-foreground">
                  {mockData.user.room}
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                  Block {mockData.user.block} · {mockData.user.year} Year
                </p>
              </div>
            </div>
          </HXCard>

          {/* Attention (Issues) */}
          <HXCard variant="base" className="border border-warning/5 bg-warning/5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">ATTENTION</p>
                <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-warning">
                  {mockData.user.issues.open}
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-warning/80">
                  {mockData.user.issues.awaitingAction} awaiting action
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg" 
                   style={{ background: 'var(--color-warning-light)' }}>
                <span className="text-[var(--text-body)] font-[var(--weight-bold)] text-warning">��⚠��️</span>
              </div>
            </div>
          </HXCard>

          {/* Payments */}
          <HXCard variant="base" className="border border-success/5 bg-success/5">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">PAYMENTS</p>
                <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-success">
                  {mockData.user.payments.paid}
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-success/80">
                  Next due {mockData.user.payments.nextDue}
                </p>
              </div>
              <div className="flex h-10 w-10 items-center justify-center rounded-lg" 
                   style={{ background: 'var(--color-success-light)' }}>
                <span className="text-[var(--text-body)] font-[var(--weight-bold)] text-success">���💰</span>
              </div>
            </div>
          </HXCard>
        </motion.div>

        {/* QUICK ACTIONS - using HXServiceIcon system */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-3)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))' 
          }}
        >
          {mockData.quickActions.map((action) => (
            <HXCard
              key={action.label}
              variant="base"
              className="border border-primary/5 bg-card/90"
              onClick={() => {
                if (action.label === 'Pay Fees') setPayOpen(true);
                if (action.label === 'Raise Issue') setComplaintOpen(true);
              }}
            >
              <div className="flex items-center gap-3">
                <HXIconContainer 
                  variant={action.variant as any} 
                  size="md"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-body)] font-[var(--weight-bold)]">{action.label.charAt(0)}</span>
                </HXIconContainer>
                <span className="text-[var(--text-body)] font-[var(--weight-medium)] text-foreground">
                  {action.label}
                </span>
              </div>
            </HXCard>
          ))}
        </motion.div>

        {/* NOTICES - using consistent card system */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'flex', 
            flexDirection: 'column', 
            gap: 'var(--spacing-3)' 
          }}
        >
          <div className="flex items-center justify-between">
            <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
              Latest Notices
            </h2>
            <HXButton variant="outline" size="sm" className="text-primary">
              View all
            </HXButton>
          </div>
          <div className="space-y-3">
            {mockData.notices.map((notice) => (
              <HXCard
                key={notice.id}
                variant="base"
                className="border border-primary/5 bg-card/90"
                style={{ 
                  display: 'flex', 
                  alignItems: 'flex-start', 
                  gap: 'var(--spacing-3)', 
                  padding: 'var(--spacing-3)' 
                }}
              >
                <div className="flex h-9 w-9 items-center justify-center rounded-lg" 
                     style={{ 
                       background: notice.variant === 'error' ? 'var(--color-error-light)' :
                                 notice.variant === 'warning' ? 'var(--color-warning-light)' :
                                 notice.variant === 'info' ? 'var(--color-info-light)' :
                                 notice.variant === 'success' ? 'var(--color-success-light)' :
                                 'var(--color-background)',
                       border: notice.variant === 'error' ? '1px solid var(--color-error)' :
                              notice.variant === 'warning' ? '1px solid var(--color-warning)' :
                              notice.variant === 'info' ? '1px solid var(--color-info)' :
                              notice.variant === 'success' ? '1px solid var(--color-success)' :
                              '1px solid var(--color-border)'
                     }}>
                  <span className="text-[var(--text-display)]">
                    {/* In a real app, we'd use lucide icons here */}
                    {notice.icon === 'Bell' ? '��🔔' : 
                     notice.icon === 'Home' ? '���🏠' : 
                     notice.icon === 'CreditCard' ? '���💳' : 
                     notice.icon === 'CheckCircle' ? '��✅' : '���📢'}
                  </span>
                </div>
                <div className="flex flex-col flex-1 min-w-0">
                  <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">
                    {notice.title}
                  </p>
                  <div className="flex items-center gap-2 mt-1">
                    <div className="h-2 w-2 rounded-full" style={{ 
                      background: notice.variant === 'error' ? 'var(--color-error)' :
                                 notice.variant === 'warning' ? 'var(--color-warning)' :
                                 notice.variant === 'info' ? 'var(--color-info)' :
                                 notice.variant === 'success' ? 'var(--color-success)' :
                                 'var(--color-muted)' 
                    }} />
                    <p className="text-[var(--text-metadata)] font-[var(--weight-medium)] text-muted-foreground">
                      {notice.time}
                    </p>
                  </div>
                </div>
              </HXCard>
            ))}
          </div>
        </motion.div>

        <div style={{ height: 'var(--spacing-8)' }} />
      </div>
    </div>
  );
}