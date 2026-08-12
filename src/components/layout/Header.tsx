import { motion } from 'framer-motion';
import { Bell, SlidersHorizontal } from 'lucide-react';
import BottomSheet from '@/components/modals/BottomSheet';
import { HXIconButton } from '@/components/primitives/HXIconButton';

interface HeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  onProfileClick?: () => void;
  showNotifications?: boolean;
}

export default function Header({ 
  title, 
  subtitle, 
  showBack = false, 
  onBack, 
  onProfileClick, 
  showNotifications = true 
}: HeaderProps) {
  const isHome = title === 'HostelX';
  const [notifOpen, setNotifOpen] = React.useState(false);

  return (
    <>
      <div
        className="flex items-center justify-between px-4 py-3 bg-card/90 backdrop-blur-sm border-b border-border/20"
      >
        {/* Left */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          {showBack ? (
            <HXIconButton
              variant="outline"
              size="sm"
              onClick={onBack}
              aria-label="Go back"
            >
              <SlidersHorizontal size={14} strokeWidth={2} className="text-muted-foreground" />
            </HXIconButton>
          ) : (
            <HXIconButton
              variant="outline"
              size="sm"
              onClick={onBack}
              aria-label="Open menu"
            >
              <SlidersHorizontal size={14} strokeWidth={2} className="text-muted-foreground" />
            </HXIconButton>
          )}

          <div className="min-w-0">
            {isHome ? (
              <div className="flex items-baseline gap-1">
                <span className="text-[var(--text-page-title)] font-[var(--weight-black)] tracking-[var(--tracking-tighter)] text-foreground">
                  Hostel
                </span>
                <span className="text-[var(--text-page-title)] font-[var(--weight-black)] tracking-[var(--tracking-tighter)] text-primary">
                  X
                </span>
              </div>
            ) : (
              <h1 className="text-[var(--text-section-title)] font-[var(--weight-extrabold)] tracking-[var(--tracking-tight)] text-foreground truncate">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-[var(--text-metadata)] font-[var(--weight-medium)] text-muted-foreground">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {/* Right */}
        <div className="flex items-center gap-2">
          {showNotifications && (
            <HXIconButton
              variant="outline"
              size="sm"
              onClick={() => setNotifOpen(true)}
              aria-label="Notifications"
              className="relative"
            >
              <Bell size={15} strokeWidth={1.9} className="text-muted-foreground" />
              {/* Notification badge */}
              <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-primary-foreground text-[var(--text-metadata)]">
                <span className="font-medium">3</span>
              </div>
            </HXIconButton>
          )}

          <HXIconButton
            variant="outline"
            size="sm"
            onClick={onProfileClick}
            aria-label="Profile"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-primary text-primary-foreground font-[var(--weight-bold)] text-[var(--text-body)]">
              B
            </span>
          </HXIconButton>
        </div>
      </div>

      {/* Notifications sheet */}
      {showNotifications && (
        <BottomSheet 
          open={notifOpen} 
          onClose={() => setNotifOpen(false)} 
          title="Notifications" 
          height="65dvh"
        >
          {/* Notification items would go here */}
          <div className="p-4">
            <p className="text-muted-foreground">No notifications</p>
          </div>
        </BottomSheet>
      )}
    </>
  );
}
