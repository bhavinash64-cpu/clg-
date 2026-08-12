import { useCallback, useRef, type ReactNode } from 'react';
import Header from './Header';

/* ═══════════════════════════════════════════════════════════
   SCREEN — the layout frame every tab and pushed route sits in
   ═══════════════════════════════════════════════════════════ */

export default function Screen({
  children,
  title,
  caption,
  brand = false,
  back,
  onScrollDir,
  onProfile,
  onBell,
  headerRight,
}: {
  children: ReactNode;
  title: string;
  caption?: string;
  brand?: boolean;
  back?: () => void;
  /** Reports to the parent so the nav bar can auto-hide. */
  onScrollDir?: (direction: 'up' | 'down', scrollTop: number) => void;
  onProfile?: () => void;
  onBell?: () => void;
  /** Extra element placed in the header (kept for backward compat but mostly unused now) */
  headerRight?: ReactNode;
}) {
  const last = useRef(0);

  const onScroll = useCallback(
    (e: React.UIEvent) => {
      if (!onScrollDir) return;
      const t = (e.target as HTMLElement).scrollTop;
      onScrollDir(t > last.current ? 'down' : 'up', t);
      last.current = t;
    },
    [onScrollDir],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <Header
        title={title}
        caption={caption}
        brand={brand}
        back={back}
        onProfile={onProfile}
        onBell={onBell}
      />
      <div className="scroller" onScroll={onScroll} style={{ flex: 1, paddingBottom: 0 }}>
        {children}
      </div>
    </div>
  );
}
