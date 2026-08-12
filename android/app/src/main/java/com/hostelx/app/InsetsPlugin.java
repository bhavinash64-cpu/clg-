package com.hostelx.app;

import android.view.View;

import androidx.core.graphics.Insets;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.getcapacitor.JSObject;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;

/**
 * Reports the real system-bar insets to the web layer.
 *
 * Android 15+ makes edge-to-edge mandatory for targetSdk 35 and above, so the
 * WebView always spans the whole screen. On Android `env(safe-area-inset-*)`
 * only covers display cutouts, and Capacitor's own injection reports zero
 * here, so the web layer has no other way to learn where the status bar and
 * the gesture bar actually are.
 *
 * The window reports nothing until it has been laid out, which is after the
 * web layer has already started. Rather than have the web side poll and
 * guess, we listen for the inset pass and push each update through as an
 * `insetsChanged` event. `get()` remains available for a one-off read.
 *
 * All values are in CSS pixels, ready to drop straight into a length.
 */
@CapacitorPlugin(name = "Insets")
public class InsetsPlugin extends Plugin {

    private static final String EVENT = "insetsChanged";

    @Override
    public void load() {
        final View content = getActivity().findViewById(android.R.id.content);
        if (content == null) return;

        // Returning the insets unchanged leaves the normal dispatch intact —
        // we only want to observe them.
        ViewCompat.setOnApplyWindowInsetsListener(content, (v, insets) -> {
            // Retained, because the inset pass happens well before the web
            // layer has booted far enough to subscribe.
            notifyListeners(EVENT, toJs(insets), true);
            return insets;
        });

        content.post(() -> ViewCompat.requestApplyInsets(content));
    }

    @PluginMethod
    public void get(PluginCall call) {
        final View decor = getActivity().getWindow().getDecorView();
        final WindowInsetsCompat insets = WindowInsetsCompat.toWindowInsetsCompat(
            decor.getRootWindowInsets(),
            decor
        );
        call.resolve(insets == null ? zero() : toJs(insets));
    }

    private JSObject toJs(WindowInsetsCompat insets) {
        final Insets bars = insets.getInsets(
            WindowInsetsCompat.Type.systemBars() | WindowInsetsCompat.Type.displayCutout()
        );
        final float density = getActivity().getResources().getDisplayMetrics().density;

        final JSObject o = new JSObject();
        o.put("top", bars.top / density);
        o.put("bottom", bars.bottom / density);
        o.put("left", bars.left / density);
        o.put("right", bars.right / density);
        return o;
    }

    private JSObject zero() {
        final JSObject o = new JSObject();
        o.put("top", 0);
        o.put("bottom", 0);
        o.put("left", 0);
        o.put("right", 0);
        return o;
    }
}
