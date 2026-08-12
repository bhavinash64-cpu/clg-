import { Component, type ErrorInfo, type ReactNode } from 'react';
import { C } from '@/lib/tokens';

interface Props {
  children: ReactNode;
}
interface State {
  error: Error | null;
}

/**
 * Last line of defence. A render error anywhere below this point shows a
 * recoverable screen instead of a blank white WebView — which on Android
 * is indistinguishable from a crash.
 */
export default class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null };

  static getDerivedStateFromError(error: Error): State {
    return { error };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    // Surfaces in `adb logcat` via the WebView console during device testing.
    console.error('[HostelX] render error', error, info.componentStack);
  }

  render() {
    const { error } = this.state;
    if (!error) return this.props.children;

    return (
      <div
        style={{
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          textAlign: 'center',
          padding: 30,
          background: C.canvas,
          gap: 14,
        }}
      >
        <div style={{ fontSize: 46 }}>🛠️</div>
        <h1 style={{ fontSize: 19, fontWeight: 900, color: C.ink, letterSpacing: '-0.6px' }}>
          Something went wrong
        </h1>
        <p style={{ fontSize: 13, color: C.ink3, fontWeight: 600, lineHeight: 1.6, maxWidth: 290 }}>
          The screen hit an unexpected error. Going back to Home usually clears it.
        </p>
        <code
          data-selectable
          style={{
            fontSize: 10.5,
            color: C.ink4,
            background: C.surface,
            padding: '8px 12px',
            borderRadius: 12,
            maxWidth: 300,
            wordBreak: 'break-word',
            fontWeight: 600,
          }}
        >
          {error.message}
        </code>
        <button
          onClick={() => this.setState({ error: null })}
          style={{
            marginTop: 6,
            padding: '13px 26px',
            borderRadius: 14,
            background: 'linear-gradient(140deg,#2F6BFF,#1B4ED8)',
            color: '#fff',
            fontSize: 13.5,
            fontWeight: 800,
            boxShadow: '0 8px 22px rgba(47,107,255,0.34)',
          }}
        >
          Back to Home
        </button>
      </div>
    );
  }
}
