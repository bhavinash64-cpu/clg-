/**
 * Thin bridge to Capacitor.
 *
 * Every export here is safe to call in a plain browser: the Capacitor plugins
 * are imported lazily and any failure degrades to a web equivalent (or a
 * no-op). Nothing in the UI layer should ever need a `try/catch` around these.
 */

type Impact = 'light' | 'medium' | 'heavy';

let nativeChecked = false;
let isNativeCached = false;

export function isNative(): boolean {
  if (nativeChecked) return isNativeCached;
  nativeChecked = true;
  try {
    const cap = (globalThis as any).Capacitor;
    isNativeCached = Boolean(cap?.isNativePlatform?.());
  } catch {
    isNativeCached = false;
  }
  return isNativeCached;
}

/* ── Haptics ─────────────────────────────────────────────────────────────
   On device this is a real taptic pulse; on the web it falls back to the
   Vibration API, and on desktop it silently does nothing.               */

let hapticsMod: any = null;
let hapticsPending: Promise<any> | null = null;

function loadHaptics(): Promise<any> {
  if (hapticsMod) return Promise.resolve(hapticsMod);
  if (!hapticsPending) {
    hapticsPending = import('@capacitor/haptics')
      .then((m) => {
        hapticsMod = m;
        return m;
      })
      .catch(() => null);
  }
  return hapticsPending;
}

function webBuzz(ms: number) {
  try {
    navigator.vibrate?.(ms);
  } catch {
    /* unsupported — ignore */
  }
}

export function tap(strength: Impact = 'light') {
  if (!isNative()) {
    webBuzz(strength === 'heavy' ? 18 : strength === 'medium' ? 12 : 7);
    return;
  }
  loadHaptics().then((m) => {
    if (!m) return;
    const style =
      strength === 'heavy'
        ? m.ImpactStyle.Heavy
        : strength === 'medium'
          ? m.ImpactStyle.Medium
          : m.ImpactStyle.Light;
    m.Haptics.impact({ style }).catch(() => {});
  });
}

export function notify(kind: 'success' | 'warning' | 'error') {
  if (!isNative()) {
    webBuzz(kind === 'error' ? 28 : 14);
    return;
  }
  loadHaptics().then((m) => {
    if (!m) return;
    const type =
      kind === 'success'
        ? m.NotificationType.Success
        : kind === 'warning'
          ? m.NotificationType.Warning
          : m.NotificationType.Error;
    m.Haptics.notification({ type }).catch(() => {});
  });
}

export function selectionTick() {
  if (!isNative()) {
    webBuzz(5);
    return;
  }
  loadHaptics().then((m) => m?.Haptics.selectionChanged().catch(() => {}));
}

/* ── Chrome: status bar, splash, keyboard, back button ────────────────── */

/**
 * Pulls the real system-bar insets from the native side and publishes them as
 * the `--safe-area-inset-*` custom properties the stylesheet reads.
 *
 * Needed because edge-to-edge is mandatory from targetSdk 35, and on Android
 * neither `env(safe-area-inset-*)` nor Capacitor's own injection reports the
 * status bar or gesture bar. See InsetsPlugin.java.
 */
interface InsetValues {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

let haveRealInsets = false;

function writeInsets(i: InsetValues): boolean {
  const sides = ['top', 'bottom', 'left', 'right'] as const;
  const values = sides.map((s) => (Number.isFinite(Number(i?.[s])) ? Number(i[s]) : 0));
  const anyNonZero = values.some((v) => v > 0);

  // An all-zero reading means the window is not laid out yet. Once we have
  // real values, never regress to zero and pull the layout back under the
  // status bar.
  if (!anyNonZero && haveRealInsets) return false;

  const root = document.documentElement;
  sides.forEach((side, n) => {
    root.style.setProperty(`--safe-area-inset-${side}`, `${Math.round(values[n])}px`);
  });
  if (anyNonZero) haveRealInsets = true;
  return anyNonZero;
}

export async function syncSafeAreaInsets(): Promise<boolean> {
  if (!isNative()) return false;
  try {
    const plugin = (globalThis as any).Capacitor?.Plugins?.Insets;
    if (!plugin?.get) return false;
    return writeInsets(await plugin.get());
  } catch {
    /* leave the CSS fallbacks in place */
    return false;
  }
}

/**
 * The window reports nothing until it has been laid out, which happens after
 * the web layer starts. The native side pushes every inset pass through as an
 * event, so subscribe first and take the one-off read as a fallback.
 */
function primeSafeAreaInsets() {
  try {
    const plugin = (globalThis as any).Capacitor?.Plugins?.Insets;
    plugin?.addListener?.('insetsChanged', (i: InsetValues) => writeInsets(i));
  } catch {
    /* fall back to the reads below */
  }
  // Belt and braces: the window can report nothing for the first second or
  // two while the splash is up, so re-read on a short tail as well.
  for (const delay of [0, 400, 1200, 2500]) {
    window.setTimeout(() => void syncSafeAreaInsets(), delay);
  }
}

export async function initNativeChrome() {
  if (!isNative()) return;

  primeSafeAreaInsets();
  // Rotation, split screen and keyboard changes all move the bars.
  window.addEventListener('resize', () => void syncSafeAreaInsets());
  window.addEventListener('orientationchange', () =>
    window.setTimeout(() => void syncSafeAreaInsets(), 250),
  );

  // Dark icons on our light canvas. Inset padding is handled in CSS via the
  // --sa-* variables, so we deliberately do not touch `setOverlaysWebView`:
  // on Android 15+ edge-to-edge is mandatory and toggling it fights the
  // values Capacitor injects.
  try {
    const { StatusBar, Style } = await import('@capacitor/status-bar');
    await StatusBar.setStyle({ style: Style.Light }).catch(() => {});
  } catch {
    /* plugin absent */
  }

  try {
    const { Keyboard, KeyboardResize } = await import('@capacitor/keyboard');
    await Keyboard.setResizeMode({ mode: KeyboardResize.Native }).catch(() => {});
    await Keyboard.setScroll({ isDisabled: true }).catch(() => {});
  } catch {
    /* plugin absent */
  }

  try {
    const { SplashScreen } = await import('@capacitor/splash-screen');
    await SplashScreen.hide().catch(() => {});
  } catch {
    /* plugin absent */
  }
}

/**
 * Registers the Android hardware back button.
 *
 * `handler` returns true when it consumed the press (e.g. it closed a sheet).
 * When nothing is left to close we exit the app, which is what Android users
 * expect from the root screen.
 */
export function onHardwareBack(handler: () => boolean): () => void {
  if (!isNative()) return () => {};

  let remove: (() => void) | undefined;
  let cancelled = false;

  import('@capacitor/app')
    .then(({ App }) =>
      App.addListener('backButton', () => {
        if (handler()) return;
        App.exitApp();
      }),
    )
    .then((h) => {
      if (cancelled) h.remove();
      else remove = () => h.remove();
    })
    .catch(() => {});

  return () => {
    cancelled = true;
    remove?.();
  };
}
