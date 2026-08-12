package com.hostelx.app;

import android.graphics.Color;
import android.os.Build;
import android.os.Bundle;

import androidx.core.view.WindowCompat;
import androidx.core.view.WindowInsetsControllerCompat;

import com.getcapacitor.BridgeActivity;

public class MainActivity extends BridgeActivity {

    @Override
    public void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        registerPlugin(InsetsPlugin.class);
        applySystemBarTreatment();
    }

    @Override
    public void onResume() {
        super.onResume();
        applySystemBarTreatment();
    }

    private void applySystemBarTreatment() {
        // Capacitor must initialise first; otherwise its startup code can put an
        // opaque navigation bar back. Reapply after every resume for the same reason.
        WindowCompat.setDecorFitsSystemWindows(getWindow(), false);
        getWindow().setStatusBarColor(Color.TRANSPARENT);
        getWindow().setNavigationBarColor(Color.TRANSPARENT);
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
            getWindow().setStatusBarContrastEnforced(false);
            getWindow().setNavigationBarContrastEnforced(false);
        }

        WindowInsetsControllerCompat bars = new WindowInsetsControllerCompat(
            getWindow(), getWindow().getDecorView()
        );
        bars.setAppearanceLightStatusBars(true);
        bars.setAppearanceLightNavigationBars(true);

        // Allow Capacitor's final window setup to complete, then make the bars
        // transparent again. This produces a seamless app canvas on gesture and
        // three-button navigation devices alike.
        getWindow().getDecorView().post(() -> {
            getWindow().setStatusBarColor(Color.TRANSPARENT);
            getWindow().setNavigationBarColor(Color.TRANSPARENT);
            if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.Q) {
                getWindow().setNavigationBarContrastEnforced(false);
            }
        });
    }
}