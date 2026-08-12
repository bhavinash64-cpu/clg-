import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { LayoutGrid, Banknote, Hotel, Compass, MessageCircleWarning } from 'lucide-react';
import type { TabId } from '@/types';
import { cn } from '@/lib/utils';

interface BottomNavProps {
  active: TabId;
  onChange: (tab: TabId) => void;
}

const NAV = [
  { id: 'dashboard'  as TabId, label: 'Home',     Icon: LayoutGrid },
  { id: 'payments'   as TabId, label: 'Pay',       Icon: Banknote },
  { id: 'hostel'     as TabId, label: 'Hostel',    Icon: Hotel },
  { id: 'outing'     as TabId, label: 'Outing',    Icon: Compass },
  { id: 'complaints' as TabId, label: 'Issues',    Icon: MessageCircleWarning },
];

export default function BottomNav({ active, onChange }: BottomNavProps) {
  const [visible, setVisible] = useState(true);
  const timerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Hide nav on scroll down, show on scroll up
  useEffect(() => {
    const handler = (e: Event) => {
      const { dir, st } = (e as CustomEvent<{ dir: string; st: number }>).detail;
      clearTimeout(timerRef.current);
      if (st < 60) { setVisible(true); return; }
      if (dir === 'down') {
        setVisible(false);
        timerRef.current = setTimeout(() => setVisible(true), 3200);
      } else {
        setVisible(true);
      }
    };
    window.addEventListener('hostelx:scroll', handler);
    return () => { window.removeEventListener('hostelx:scroll', handler); clearTimeout(timerRef.current); };
  }, []);

  // Always show nav on tab change
  useEffect(() => { setVisible(true); }, [active]);

  return (
    <motion.nav
      aria-label="Main navigation"
      animate={{ y: visible ? 0 : 120, opacity: visible ? 1 : 0 }}
      transition={{ type: 'spring', stiffness: 420, damping: 36, mass: 0.7 }}
      style={{
        position: 'fixed',
        bottom: 'max(env(safe-area-inset-bottom, 0px), 12px)',
        left: '50%',
        transform: 'translateX(-50%)',
        zIndex: 100,
        width: 'calc(100% - 24px)',
        maxWidth: 380,
        display: 'flex',
        justifyContent: 'center',
        padding: '0 12px',
        // Glassmorphism for navigation only
        background: 'rgba(255, 255, 255, 0.8)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        border: '1px solid rgba(255, 255, 255, 0.3)',
        borderRadius: '20px',
        boxShadow: '0 10px 30px rgba(0, 0, 0, 0.1)'
      }}
    >
      <LayoutGroup id="nav-group">
        {/* Moving capsule background - only visible when tab is selected */}
        <motion.div
          className="absolute inset-0 rounded-xl bg-primary/10 pointer-events-none"
          layoutId={`active-tab-background-${active}`}
          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
        />
        
        {/* Tabs */}
        {NAV.map(({ id, label, Icon }) => {
          const isActive = active === id;
          return (
            <motion.button
              key={id}
              onClick={() => onChange(id)}
              whileTap={{ scale: 0.95 }}
              layoutId={`tab-${id}`}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className={cn(
                "relative flex flex-col items-center justify-center gap-2 px-3 py-2",
                "transition-all duration-200"
              )}
              aria-label={label}
              aria-current={isActive ? 'page' : undefined}
            >
              {/* Icon container - always visible */}
              <motion.div
                initial={{ scale: isActive ? 1 : 0.9, y: isActive ? 0 : 2 }}
                animate={{ scale: isActive ? 1 : 0.9, y: isActive ? 0 : 2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={cn(
                  "flex items-center justify-center",
                  "rounded-xl",
                  "transition-all duration-200",
                  isActive ? "bg-primary/20" : "bg-transparent"
                )}
              >
                <Icon 
                  size={20} 
                  strokeWidth={isActive ? 2 : 1.5} 
                  className={cn(
                    "transition-colors duration-200",
                    isActive ? "text-primary" : "text-muted-foreground"
                  )}
                />
              </motion.div>
              
              {/* Label - always visible with animation */}
              <motion.span
                initial={{ opacity: isActive ? 1 : 0.7, y: isActive ? 0 : 2 }}
                animate={{ opacity: isActive ? 1 : 0.7, y: isActive ? 0 : 2 }}
                transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                className={cn(
                  "transition-all duration-200",
                  isActive ? "text-primary font-medium" : "text-muted-foreground text-sm",
                  "whitespace-nowrap"
                )}
              >
                {label}
              </motion.span>
            </motion.button>
          );
        })}
      </LayoutGroup>
    </motion.nav>
  );
}