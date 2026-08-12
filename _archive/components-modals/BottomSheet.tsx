import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  height?: string | number;
}

export default function BottomSheet({ open, onClose, title, children, height = '82dvh' }: BottomSheetProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            onClick={onClose}
            style={{
              position: 'fixed', inset: 0, background: 'rgba(15,23,42,0.55)',
              backdropFilter: 'blur(3px)', zIndex: 200,
            }}
          />
          {/* Sheet */}
          <motion.div
            key="sheet"
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34, mass: 0.9 }}
            style={{
              position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 201,
              background: '#fff', borderRadius: '28px 28px 0 0',
              maxHeight: height,
              display: 'flex', flexDirection: 'column',
              boxShadow: '0 -8px 40px rgba(15,23,42,0.20)',
            }}
          >
            {/* Handle */}
            <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 12, paddingBottom: 4, flexShrink: 0 }}>
              <div style={{ width: 40, height: 4, borderRadius: 999, background: '#CBD5E1' }} />
            </div>

            {/* Header row */}
            {title && (
              <div style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '8px 20px 14px', flexShrink: 0,
                borderBottom: '1px solid #F1F5F9',
              }}>
                <h2 style={{ fontSize: 18, fontWeight: 900, color: '#0f172a', letterSpacing: '-0.5px' }}>{title}</h2>
                <motion.button
                  whileTap={{ scale: 0.85 }}
                  onClick={onClose}
                  style={{
                    width: 34, height: 34, borderRadius: 12, background: '#F1F5F9',
                    border: '1px solid #E8EDF5', display: 'flex', alignItems: 'center',
                    justifyContent: 'center', cursor: 'pointer',
                  }}
                >
                  <X size={15} strokeWidth={2.4} style={{ color: '#64748b' }} />
                </motion.button>
              </div>
            )}

            {/* Scrollable content */}
            <div style={{ flex: 1, overflowY: 'auto', padding: '16px 20px 32px' }}>
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
