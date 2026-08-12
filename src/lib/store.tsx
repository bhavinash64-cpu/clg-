import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import {
  COMPLAINTS,
  FEES,
  NOTICES,
  PASSES,
  TXNS,
} from './data';
import type {
  Complaint,
  ComplaintStatus,
  Fee,
  GatePass,
  Notice,
  Route,
  TabId,
  Txn,
} from '@/types';

/* ═══════════════════════════════════════════════════════════
   APP STATE
   Every interactive control in the UI dispatches into this
   reducer, so taps produce real, visible state changes.
   ═══════════════════════════════════════════════════════════ */

interface State {
  fees: Fee[];
  txns: Txn[];
  complaints: Complaint[];
  passes: GatePass[];
  notices: Notice[];
  attendanceMarked: boolean;
  savedMeals: string[];
  bookedSlots: string[];
}

type Action =
  | { type: 'pay'; ids: string[]; method: string }
  | { type: 'raiseComplaint'; complaint: Complaint }
  | { type: 'setComplaintStatus'; id: string; status: ComplaintStatus }
  | { type: 'requestPass'; pass: GatePass }
  | { type: 'cancelPass'; id: string }
  | { type: 'readNotice'; id: string }
  | { type: 'readAllNotices' }
  | { type: 'markAttendance' }
  | { type: 'toggleMeal'; id: string }
  | { type: 'toggleSlot'; id: string };

const initial: State = {
  fees: FEES,
  txns: TXNS,
  complaints: COMPLAINTS,
  passes: PASSES,
  notices: NOTICES,
  attendanceMarked: true,
  savedMeals: [],
  bookedSlots: [],
};

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'pay': {
      const paid = s.fees.filter((f) => a.ids.includes(f.id));
      const total = paid.reduce((n, f) => n + f.amount, 0);
      if (total === 0) return s;
      const now = new Date();
      const txn: Txn = {
        id: 'tx' + now.getTime(),
        title:
          paid.length === 1 ? `${paid[0].label} · July` : `Hostel Fees · ${paid.length} items`,
        ref: 'TXN' + String(now.getTime()).slice(-10),
        amount: total,
        date: now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
        time: now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
        method: a.method,
        status: 'success',
      };
      return {
        ...s,
        fees: s.fees.map((f) => (a.ids.includes(f.id) ? { ...f, status: 'paid' } : f)),
        txns: [txn, ...s.txns],
      };
    }
    case 'raiseComplaint':
      return { ...s, complaints: [a.complaint, ...s.complaints] };
    case 'setComplaintStatus':
      return {
        ...s,
        complaints: s.complaints.map((c) => (c.id === a.id ? { ...c, status: a.status } : c)),
      };
    case 'requestPass':
      return { ...s, passes: [a.pass, ...s.passes] };
    case 'cancelPass':
      return { ...s, passes: s.passes.filter((p) => p.id !== a.id) };
    case 'readNotice':
      return { ...s, notices: s.notices.map((n) => (n.id === a.id ? { ...n, read: true } : n)) };
    case 'readAllNotices':
      return { ...s, notices: s.notices.map((n) => ({ ...n, read: true })) };
    case 'markAttendance':
      return { ...s, attendanceMarked: true };
    case 'toggleMeal':
      return {
        ...s,
        savedMeals: s.savedMeals.includes(a.id)
          ? s.savedMeals.filter((m) => m !== a.id)
          : [...s.savedMeals, a.id],
      };
    case 'toggleSlot':
      return {
        ...s,
        bookedSlots: s.bookedSlots.includes(a.id)
          ? s.bookedSlots.filter((m) => m !== a.id)
          : [...s.bookedSlots, a.id],
      };
    default:
      return s;
  }
}

/* ═══════════════════════════════════════════════════════════
   TOASTS
   ═══════════════════════════════════════════════════════════ */

export interface Toast {
  id: number;
  text: string;
  sub?: string;
  tone: 'good' | 'bad' | 'brand' | 'warn';
  emoji?: string;
}

/* ═══════════════════════════════════════════════════════════
   NAVIGATION ORDER — persisted to localStorage
   ═══════════════════════════════════════════════════════════ */

const DEFAULT_NAV_ORDER: TabId[] = ['dashboard', 'payments', 'hostel', 'outing', 'complaints'];
const NAV_ORDER_KEY = 'hx-nav-order';

function loadNavOrder(): TabId[] {
  try {
    const stored = localStorage.getItem(NAV_ORDER_KEY);
    if (!stored) return DEFAULT_NAV_ORDER;
    const parsed = JSON.parse(stored) as TabId[];
    // Validate: must contain exactly the same items
    if (
      parsed.length === DEFAULT_NAV_ORDER.length &&
      DEFAULT_NAV_ORDER.every((id) => parsed.includes(id))
    ) {
      return parsed;
    }
  } catch {
    /* corrupted — reset */
  }
  return DEFAULT_NAV_ORDER;
}

function saveNavOrder(order: TabId[]) {
  try {
    localStorage.setItem(NAV_ORDER_KEY, JSON.stringify(order));
  } catch {
    /* storage full or unavailable */
  }
}

/* ═══════════════════════════════════════════════════════════
   NAVIGATION
   A tab plus a push stack of full-screen routes on top of it.
   ═══════════════════════════════════════════════════════════ */

interface Ctx {
  state: State;
  dispatch: React.Dispatch<Action>;

  tab: TabId;
  setTab: (t: TabId) => void;

  stack: Route[];
  push: (r: Route) => void;
  pop: () => void;
  popAll: () => void;

  toasts: Toast[];
  toast: (t: Omit<Toast, 'id'>) => void;
  dismissToast: (id: number) => void;

  /** Navigation order (customizable) */
  navOrder: TabId[];
  setNavOrder: (order: TabId[]) => void;

  /** Hide nav bar when scrolling toggle */
  hideNavOnScroll: boolean;
  setHideNavOnScroll: (v: boolean) => void;

  /** Derived */
  dueTotal: number;
  paidTotal: number;
  unread: number;
}

const AppCtx = createContext<Ctx | null>(null);

const TAB_IDS: TabId[] = ['dashboard', 'payments', 'hostel', 'outing', 'complaints'];

/** Deep link support: `#payments` opens straight into that tab. */
function initialTab(): TabId {
  if (typeof window === 'undefined') return 'dashboard';
  const hash = window.location.hash.replace('#', '') as TabId;
  return TAB_IDS.includes(hash) ? hash : 'dashboard';
}

const NAV_HIDE_KEY = 'hx-hide-nav-scroll';

function loadHideNavOnScroll(): boolean {
  try {
    const stored = localStorage.getItem(NAV_HIDE_KEY);
    if (stored !== null) return JSON.parse(stored) === true;
  } catch {
    /* fallback to default */
  }
  return true;
}

export function AppProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initial);
  const [tab, setTabRaw] = useState<TabId>(initialTab);
  const [stack, setStack] = useState<Route[]>([]);
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [navOrder, setNavOrderRaw] = useState<TabId[]>(loadNavOrder);
  const [hideNavOnScroll, setHideNavOnScrollRaw] = useState<boolean>(loadHideNavOnScroll);
  const toastSeq = useRef(0);

  const setTab = useCallback((t: TabId) => {
    setStack([]);
    setTabRaw(t);
    try {
      window.history.replaceState(null, '', `#${t}`);
    } catch {
      /* not available in every WebView */
    }
  }, []);

  const setNavOrder = useCallback((order: TabId[]) => {
    setNavOrderRaw(order);
    saveNavOrder(order);
  }, []);

  const setHideNavOnScroll = useCallback((v: boolean) => {
    setHideNavOnScrollRaw(v);
    try {
      localStorage.setItem(NAV_HIDE_KEY, JSON.stringify(v));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const push = useCallback((r: Route) => setStack((s) => [...s, r]), []);
  const pop = useCallback(() => setStack((s) => s.slice(0, -1)), []);
  const popAll = useCallback(() => setStack([]), []);

  const dismissToast = useCallback((id: number) => {
    setToasts((t) => t.filter((x) => x.id !== id));
  }, []);

  const toast = useCallback(
    (t: Omit<Toast, 'id'>) => {
      const id = ++toastSeq.current;
      setToasts((prev) => [...prev.slice(-2), { ...t, id }]);
      window.setTimeout(() => dismissToast(id), 2600);
    },
    [dismissToast],
  );

  const dueTotal = useMemo(
    () => state.fees.filter((f) => f.status === 'due').reduce((n, f) => n + f.amount, 0),
    [state.fees],
  );
  const paidTotal = useMemo(
    () => state.fees.filter((f) => f.status === 'paid').reduce((n, f) => n + f.amount, 0),
    [state.fees],
  );
  const unread = useMemo(() => state.notices.filter((n) => !n.read).length, [state.notices]);

  const value = useMemo<Ctx>(
    () => ({
      state,
      dispatch,
      tab,
      setTab,
      stack,
      push,
      pop,
      popAll,
      toasts,
      toast,
      dismissToast,
      navOrder,
      setNavOrder,
      hideNavOnScroll,
      setHideNavOnScroll,
      dueTotal,
      paidTotal,
      unread,
    }),
    [state, tab, setTab, stack, push, pop, popAll, toasts, toast, dismissToast, navOrder, setNavOrder, hideNavOnScroll, setHideNavOnScroll, dueTotal, paidTotal, unread],
  );

  return <AppCtx.Provider value={value}>{children}</AppCtx.Provider>;
}

export function useApp(): Ctx {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used inside <AppProvider>');
  return ctx;
}
