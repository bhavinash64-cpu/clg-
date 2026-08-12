import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.hostelx.app',
  appName: 'HostelX',
  webDir: 'dist',
  android: {
    // Matches the app canvas so there is no white flash on cold start.
    backgroundColor: '#EEF1F6',
    allowMixedContent: false,
  },
  plugins: {
    SplashScreen: {
      launchShowDuration: 500,
      backgroundColor: '#0B1220',
      androidScaleType: 'CENTER_CROP',
      showSpinner: false,
      splashImmersive: false,
    },
    // Android 15+ forces edge-to-edge at targetSdk 35+, so rather than
    // fighting it with the legacy overlay flag we let Capacitor inject the
    // real inset values and pad in CSS (see --sa-* in index.css).
    SystemBars: {
      insetsHandling: 'css',
      style: 'LIGHT',
    },
    StatusBar: {
      style: 'LIGHT',
    },
    Keyboard: {
      resize: 'native',
      resizeOnFullScreen: true,
    },
  },
};

export default config;
