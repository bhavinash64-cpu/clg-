# HostelX — build & run

## Live preview (browser)

```bash
cd "artifacts/hostelx"
npm run dev
```

Opens on <http://localhost:5173/>. On a desktop width the app renders inside a
phone shell; below 768px it goes full screen. Append a tab id to deep-link,
e.g. `http://localhost:5173/#payments`.

## Android APK

Prerequisites already present on this machine — nothing else needs installing:

| Tool         | Location                                    |
| ------------ | ------------------------------------------- |
| Android SDK  | `C:\Android\Sdk` (platforms 35 & 36)        |
| JDK 21       | `C:\Program Files\Android\Android Studio\jbr` |
| Gradle 8.13  | Gradle wrapper cache (`~/.gradle`)          |

```bash
cd "artifacts/hostelx"
npm run build                # vite -> dist/
npx cap sync android         # dist/ -> android/app/src/main/assets/public

cd android
JAVA_HOME="C:/Program Files/Android/Android Studio/jbr" \
ANDROID_HOME="C:/Android/Sdk" \
./gradlew.bat assembleDebug
```

Output: `android/app/build/outputs/apk/debug/app-debug.apk`
(also copied to the repo root as `HostelX-debug.apk`).

Install and launch:

```bash
adb install -r android/app/build/outputs/apk/debug/app-debug.apk
adb shell am start -n com.hostelx.app/.MainActivity
```

### Debugging on device

The debug build has WebView debugging on. To inspect the running app:

```bash
adb forward tcp:9333 localabstract:webview_devtools_remote_$(adb shell pidof com.hostelx.app)
# then open http://127.0.0.1:9333/json/list, or chrome://inspect
```

## Notes on the Android setup

- **App id** is `com.hostelx.app`. `npx cap add android` crashed partway through
  its package rename on Windows (`ENOTEMPTY`), so `build.gradle`,
  `MainActivity.java` and `strings.xml` were corrected by hand. If you ever
  regenerate the platform, re-check those three files.

- **`InsetsPlugin.java`** exists because Android 15+ makes edge-to-edge
  mandatory at targetSdk 35+. The WebView therefore spans the whole screen,
  and neither `env(safe-area-inset-*)` (cutouts only on Android) nor
  Capacitor's own injection reports the status bar or gesture bar. The plugin
  observes the real `WindowInsets` pass and pushes values to the web layer,
  which writes them to `--safe-area-inset-*`. The stylesheet reads those
  through the `--sa-*` aliases in `src/index.css`.

  The event is sent with `retainUntilConsumed = true`: the inset pass happens
  well before the web layer boots far enough to subscribe.

- **Gradle** is pinned to 8.13 (already cached) rather than the 8.14.3 the
  Capacitor template requests, to avoid a ~230 MB download. AGP 8.13.0
  supports it.

## Project layout

```
src/
  lib/          tokens, icon registry, seed data, store, native bridge
  components/
    ui/         Press, Sheet, Bits (Card, Row, Pill, Button, Segmented, Reveal…)
    layout/     Header, Screen, BottomNav
    sheets/     Pay, Complaint, GatePass, Profile, Notification, Assistant
    system/     ErrorBoundary, Toasts
  pages/        Dashboard, Payments, Hostel, Outing, Complaints
    routes/     the 12 pushed sub-screens
_archive/       unused shadcn/radix UI kit from the original export
```

`_archive/` holds the ~60 shadcn components the app never imported; they
referenced about 30 uninstalled Radix packages and would have broken the
build. Nothing in `src/` depends on them.
