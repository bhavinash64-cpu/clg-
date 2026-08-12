import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import Header from '@/components/layout/Header';
import { HXCard, HXButton, HXAvatar, HXIconContainer } from '@/components/primitives';
import { cn } from '@/lib/utils';

// Mock data for services, updates, etc.
const mockData = {
  services: [
    { id: 'laundry', title: 'Laundry', badge: '2 Ready', icon: 'WashingMachine', variant: 'info' },
    { id: 'parcel', title: 'Parcel', badge: '1 Arrived', icon: 'Package', variant: 'warning' },
    { id: 'housekeeping', title: 'Housekeeping', badge: 'Tomorrow 10AM', icon: 'Sparkles', variant: 'info' },
    { id: 'medical', title: 'Medical', badge: '24x7 Support', icon: 'Stethoscope', variant: 'error' },
    { id: 'gatepass', title: 'Gate Pass', badge: 'Apply & Track', icon: 'LogOut', variant: 'primary' },
    { id: 'wifi', title: 'Wi-Fi Help', badge: 'Connected', icon: 'Wifi', variant: 'success' },
  ],
  updates: [
    { id: '1', icon: 'AlertCircle', title: 'Mess Closed', tag: 'Alert', tagBg: 'error', desc: '2nd July · Evening' },
    { id: '2', icon: 'Movie', title: 'Movie Night', tag: '2 Days', tagBg: 'primary', desc: 'Saturday · 7 PM' },
    { id: '3', icon: 'Droplet', title: 'Water Shutdown', tag: 'Tomorrow', tagBg: 'info', desc: '10 AM – 12 PM' },
    { id: '4', icon: 'Trophy', title: 'Sports Day', tag: 'Register', tagBg: 'warning', desc: 'Next Saturday' },
  ],
  explore: [
    { label: 'Weekly Menu', icon: 'UtensilsCrossed', variant: 'warning' },
    { label: 'Gym', icon: 'Dumbbell', variant: 'primary' },
    { label: 'Recreation', icon: 'Gamepad2', variant: 'info' },
    { label: 'Study Room', icon: 'BookOpen', variant: 'success' },
    { label: 'Shuttle Bus', icon: 'Bus', variant: 'success' },
    { label: 'Fan / AC', icon: 'Wind', variant: 'muted' },
  ],
  mealTimings: [
    { meal: 'Breakfast', time: '7:30 – 9:00 AM', icon: 'Egg', variant: 'warning' },
    { meal: 'Lunch', time: '12:30 – 2:00 PM', icon: 'Utensils', variant: 'success' },
    { meal: 'Dinner', time: '7:30 – 9:00 PM', icon: 'UtensilsCrossed', variant: 'primary' },
  ],
};

export default function Hostel({ onProfileClick }: { onProfileClick?: () => void }) {
  const lastStRef = useRef(0);
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const st = e.currentTarget.scrollTop;
    const dir = st > lastStRef.current ? 'down' : 'up';
    lastStRef.current = st;
    window.dispatchEvent(new CustomEvent('hostelx:scroll', { detail: { dir, st } }));
  };

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column', background: 'var(--color-background)' }}>
      <div style={{ position: 'sticky', top: 0, zIndex: 40, flexShrink: 0 }}>
        <Header title="Hostel" subtitle="All your hostel services" onProfileClick={onProfileClick} />
      </div>

      <div className="no-scrollbar scroll-view" onScroll={handleScroll} style={{ flex: 1, overflowY: 'auto', overscrollBehavior: 'contain' }}>
        {/* HERO SECTION: Your Room */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          style={{ padding: 'var(--spacing-5) var(--spacing-4) var(--spacing-6)' }}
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
              Good Morning ��� ������ ���� ��� ��� ��� ���� ��� ���� ���� ���� ���� � ���� �� � � � �� � �� �� �� ��
            </p>
            <h1 className="text-[var(--text-page-title)] font-[var(--weight-black)] tracking-[var(--tracking-tighter)] text-foreground">
              Hey, <span className="text-primary">Bhavinash</span>!
            </h1>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              ���� ���� ���� ���� ���� ���� ���� ���� ���� ���� ���� ���� ���� ���� �� �� �� �� �� �� �� �� �� �� �� �� �� �� Room 205 · Block A · 2nd Year
            </p>
          </motion.div>

          {/* Room details as a hero card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            style={{ 
              marginTop: 'var(--spacing-4)',
              padding: 'var(--spacing-5)',
              borderRadius: 'var(--radius-2xl)',
              background: 'var(--color-primary-light)',
              border: '1px solid var(--color-primary)'
            }}
          >
            <div className="flex items-center gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg" 
                   style={{ background: 'var(--color-primary)' }}>
                <span className="text-[var(--text-body)] font-[var(--weight-bold)] text-primary-foreground">���������🏠</span>
              </div>
              <div className="flex flex-col">
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">YOUR ROOM</p>
                <p className="text-[var(--text-display)] font-[var(--weight-bold)] text-foreground">
                  205
                </p>
                <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                  Block A · 2nd Floor · 3-sharing · Attached bath
                </p>
              </div>
            </div>
            <div className="flex items-center gap-4 mt-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg" 
                   style={{ background: 'var(--color-success-light)' }}>
                <span className="text-[var(--text-body)] font-[var(--weight-bold)] text-success">��������✅</span>
              </div>
              <div className="flex flex-col">
                <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">Roommates</p>
                <p className="text-[var(--text-body)] font-[var(--weight-medium)] text-foreground">
                  Arjun · Karthik
                </p>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* SERVICES GRID */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-4)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' 
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
              Your Services
            </h2>
            <HXButton variant="outline" size="sm" className="text-primary">
              Manage All
            </HXButton>
          </div>
          {mockData.services.map((service) => (
            <HXCard
              key={service.id}
              variant="base"
              className="border border-primary/5 bg-card/90"
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'var(--spacing-4)'
              }}
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-lg mb-3" 
                   style={{ 
                     background: service.variant === 'primary' ? 'var(--color-primary-light)' :
                              service.variant === 'success' ? 'var(--color-success-light)' :
                              service.variant === 'warning' ? 'var(--color-warning-light)' :
                              service.variant === 'error' ? 'var(--color-error-light)' :
                              service.variant === 'info' ? 'var(--color-info-light)' :
                              'var(--color-background)',
                     border: service.variant === 'primary' ? '1px solid var(--color-primary)' :
                            service.variant === 'success' ? '1px solid var(--color-success)' :
                            service.variant === 'warning' ? '1px solid var(--color-warning)' :
                            service.variant === 'error' ? '1px solid var(--color-error)' :
                            service.variant === 'info' ? '1px solid var(--color-info)' :
                            '1px solid var(--color-border)'
                   }}>
                <HXIconContainer 
                  variant={service.variant as any} 
                  size="lg"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-body)] font-[var(--weight-bold)]">{service.icon.charAt(0)}</span>
                </HXIconContainer>
              </div>
              <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground mt-2">
                {service.title}
              </p>
              <span className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                {service.badge}
              </span>
            </HXCard>
          ))}
        </motion.div>

        {/* MEAL TIMINGS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-3)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))' 
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
              Meal Timings
            </h2>
            <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
              Today's schedule
            </p>
          </div>
          {mockData.mealTimings.map((timing) => (
            <HXCard
              key={timing.meal}
              variant="base"
              className="border border-primary/5 bg-card/90"
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'var(--spacing-3)'
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-2" 
                   style={{ 
                     background: timing.variant === 'primary' ? 'var(--color-primary-light)' :
                              timing.variant === 'success' ? 'var(--color-success-light)' :
                              timing.variant === 'warning' ? 'var(--color-warning-light)' :
                              timing.variant === 'error' ? 'var(--color-error-light)' :
                              timing.variant === 'info' ? 'var(--color-info-light)' :
                              'var(--color-background)',
                     border: timing.variant === 'primary' ? '1px solid var(--color-primary)' :
                            timing.variant === 'success' ? '1px solid var(--color-success)' :
                            timing.variant === 'warning' ? '1px solid var(--color-warning)' :
                            timing.variant === 'error' ? '1px solid var(--color-error)' :
                            timing.variant === 'info' ? '1px solid var(--color-info)' :
                            '1px solid var(--color-border)'
                   }}>
                <HXIconContainer 
                  variant={timing.variant as any} 
                  size="md"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-body)] font-[var(--weight-bold)]">{timing.icon.charAt(0)}</span>
                </HXIconContainer>
              </div>
              <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">
                {timing.meal}
              </p>
              <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                {timing.time}
              </p>
            </HXCard>
          ))}
        </motion.div>

        {/* IMPORTANT UPDATES */}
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
              Important Updates
            </h2>
            <HXButton variant="outline" size="sm" className="text-primary">
              View All
            </HXButton>
          </div>
          {mockData.updates.map((update) => (
            <HXCard
              key={update.id}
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
                     background: update.tagBg === 'error' ? 'var(--color-error-light)' :
                                update.tagBg === 'warning' ? 'var(--color-warning-light)' :
                                update.tagBg === 'info' ? 'var(--color-info-light)' :
                                update.tagBg === 'success' ? 'var(--color-success-light)' :
                                'var(--color-background)',
                     border: update.tagBg === 'error' ? '1px solid var(--color-error)' :
                            update.tagBg === 'warning' ? '1px solid var(--color-warning)' :
                            update.tagBg === 'info' ? '1px solid var(--color-info)' :
                            update.tagBg === 'success' ? '1px solid var(--color-success)' :
                            '1px solid var(--color-border)'
                   }}>
                <HXIconContainer 
                  variant={update.tagBg as any} 
                  size="md"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-display)]">
                    {update.icon === 'AlertCircle' ? '������⚠' : 
                     update.icon === 'Movie' ? '�������🎬' : 
                     update.icon === 'Droplet' ? '�������💧' : 
                     update.icon === 'Trophy' ? '�������🏆' : '���������📢'}
                  </span>
                </HXIconContainer>
                <div className="flex flex-col flex-1 min-w-0">
                  <p className="text-[var(--text-body)] font-[var(--weight-semibold)] text-foreground">
                    {update.title}
                  </p>
                  <p className="text-[var(--text-secondary)] font-[var(--weight-medium)] text-muted-foreground">
                    {update.desc}
                  </p>
                </div></div>
              </HXCard>
          </div>
        </motion.div>

        {/* EXPLORE FACILITIES */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.5 }}
          style={{ 
            padding: '0 var(--spacing-4)', 
            display: 'grid', 
            gap: 'var(--spacing-4)', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(100px, 1fr))' 
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] text-foreground">
              Explore Facilities
            </h2>
            <HXButton variant="outline" size="sm" className="text-primary">
              Explore All
            </HXButton>
          </div>
          {mockData.explore.map((facility) => (
            <HXCard
              key={facility.label}
              variant="base"
              className="border border-primary/5 bg-card/90"
              style={{ 
                display: 'flex', 
                flexDirection: 'column', 
                alignItems: 'center', 
                justifyContent: 'center',
                textAlign: 'center',
                padding: 'var(--spacing-3)' 
              }}
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-lg mb-2" 
                   style={{ 
                     background: facility.variant === 'primary' ? 'var(--color-primary-light)' :
                              facility.variant === 'success' ? 'var(--color-success-light)' :
                              facility.variant === 'warning' ? 'var(--color-warning-light)' :
                              facility.variant === 'error' ? 'var(--color-error-light)' :
                              facility.variant === 'info' ? 'var(--color-info-light)' :
                              'var(--color-background)',
                     border: facility.variant === 'primary' ? '1px solid var(--color-primary)' :
                            facility.variant === 'success' ? '1px solid var(--color-success)' :
                            facility.variant === 'warning' ? '1px solid var(--color-warning)' :
                            facility.variant === 'error' ? '1px solid var(--color-error)' :
                            facility.variant === 'info' ? '1px solid var(--color-info)' :
                            '1px solid var(--color-border)'
                   }}>
                <HXIconContainer 
                  variant={facility.variant as any} 
                  size="md"
                  className="flex-shrink-0"
                >
                  {/* In a real app, we'd use lucide icons here */}
                  <span className="text-[var(--text-body)] font-[var(--weight-bold)]">{facility.icon.charAt(0)}</span>
                </HXIconContainer>
              </div>
              <span className="text-[var(--text-body)] font-[var(--weight-medium)] text-foreground">
                {facility.label}
              </span>
            </HXCard>
          ))}
        </motion.div>

        <div style={{ height: 'var(--spacing-8)' }} />
      </div>
    </div>
  );
}