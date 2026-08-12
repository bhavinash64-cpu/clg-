import React, { useState } from 'react';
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
  const [notifOpen, setNotifOpen] = useState(false);

  return (
    <>
      <div
        className="flex items-center justify-between px-4 py-3 bg-white/90 backdrop-blur-sm border-b border-slate-100"
      >
        {/* Left */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <HXIconButton
            variant="outline"
            size="sm"
            onClick={onBack}
            aria-label={showBack ? "Go back" : "Open menu"}
          >
            <SlidersHorizontal size={14} strokeWidth={2} className="text-slate-500" />
          </HXIconButton>

          <div className="min-w-0">
            {isHome ? (
              <div className="flex items-baseline gap-1">
                <span className="text-[28px] font-black tracking-tighter text-slate-900">
                  Hostel
                </span>
                <span className="text-[28px] font-black tracking-tighter text-blue-600">
                  X
                </span>
              </div>
            ) : (
              <h1 className="text-[20px] font-extrabold tracking-tight text-slate-900 truncate">
                {title}
              </h1>
            )}
            {subtitle && (
              <p className="text-[12px] font-medium text-slate-400">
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
              <Bell size={15} strokeWidth={1.9} className="text-slate-500" />
              <div className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-blue-600 text-white text-[10px]">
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
            <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-blue-600 text-white font-bold text-[14px]">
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
          <div className="p-4">
            <p className="text-slate-400">No notifications</p>
          </div>
        </BottomSheet>
      )}
    </>
  );
}
