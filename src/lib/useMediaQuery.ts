import { useEffect, useState } from 'react';

/**
 * Reactive media query.
 *
 * Used to pick exactly one shell — the phone-frame preview on desktop or the
 * true full-screen layout on a device. Rendering both at once would duplicate
 * every `layoutId`, which framer-motion cannot animate correctly.
 */
export default function useMediaQuery(query: string): boolean {
  const [matches, setMatches] = useState(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return false;
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!window.matchMedia) return;
    const mql = window.matchMedia(query);
    const onChange = (e: MediaQueryListEvent) => setMatches(e.matches);
    setMatches(mql.matches);
    mql.addEventListener('change', onChange);
    return () => mql.removeEventListener('change', onChange);
  }, [query]);

  return matches;
}
