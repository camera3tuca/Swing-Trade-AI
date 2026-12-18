package com.sciencebit.swingtradeai;

import android.os.Bundle;
import android.webkit.WebView;
import com.getcapacitor.BridgeActivity;

/**
 * MainActivity do Swing Trade AI (ScienceBit).
 * Conecta o WebView do app React com a ponte nativa do Google Play Billing
 * exposta em JavaScript como `window.SwingTradeBilling`.
 */
public class MainActivity extends BridgeActivity {
    private SwingTradeBillingBridge billingBridge;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);

        WebView webView = getBridge().getWebView();
        billingBridge = new SwingTradeBillingBridge(this, webView);
        webView.addJavascriptInterface(billingBridge, "SwingTradeBilling");
        billingBridge.connectAndSync();
    }

    @Override
    public void onResume() {
        super.onResume();
        if (billingBridge != null) {
            billingBridge.queryActiveSubscriptionsAsync();
        }
    }

    @Override
    public void onDestroy() {
        if (billingBridge != null) {
            billingBridge.destroy();
        }
        super.onDestroy();
    }
}
