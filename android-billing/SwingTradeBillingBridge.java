package com.sciencebit.swingtradeai;

import android.app.Activity;
import android.webkit.JavascriptInterface;
import android.webkit.WebView;
import androidx.annotation.NonNull;

import com.android.billingclient.api.AcknowledgePurchaseParams;
import com.android.billingclient.api.BillingClient;
import com.android.billingclient.api.BillingClientStateListener;
import com.android.billingclient.api.BillingFlowParams;
import com.android.billingclient.api.BillingResult;
import com.android.billingclient.api.PendingPurchasesParams;
import com.android.billingclient.api.ProductDetails;
import com.android.billingclient.api.Purchase;
import com.android.billingclient.api.PurchasesUpdatedListener;
import com.android.billingclient.api.QueryProductDetailsParams;
import com.android.billingclient.api.QueryProductDetailsResult;
import com.android.billingclient.api.QueryPurchasesParams;

import org.json.JSONArray;
import org.json.JSONObject;

import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

/**
 * Ponte nativa entre o app web (React) e o Google Play Billing Library v7.
 *
 * IDs de assinatura configurados no Google Play Console:
 * - swing_trade_bronze (50 ativos)
 * - swing_trade_prata  (150 ativos)
 * - swing_trade_ouro   (todos os ativos)
 */
public class SwingTradeBillingBridge implements PurchasesUpdatedListener {
    private static final List<String> SUBSCRIPTION_PRODUCT_IDS = Arrays.asList(
            "swing_trade_bronze",
            "swing_trade_prata",
            "swing_trade_ouro"
    );

    private final Activity activity;
    private final WebView webView;
    private final BillingClient billingClient;
    private final Map<String, ProductDetails> productDetailsMap = new HashMap<>();
    private final Map<String, String> formattedPrices = new HashMap<>();
    private String lastActiveSubscriptionsJson = "[]";

    public SwingTradeBillingBridge(Activity activity, WebView webView) {
        this.activity = activity;
        this.webView = webView;
        this.billingClient = BillingClient.newBuilder(activity)
                .setListener(this)
                .enablePendingPurchases(
                        PendingPurchasesParams.newBuilder()
                                .enableOneTimeProducts()
                                .build()
                )
                .build();
    }

    public void connectAndSync() {
        if (billingClient.isReady()) {
            queryProductCatalog();
            queryActiveSubscriptionsAsync();
            return;
        }

        billingClient.startConnection(new BillingClientStateListener() {
            @Override
            public void onBillingSetupFinished(@NonNull BillingResult billingResult) {
                if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK) {
                    queryProductCatalog();
                    queryActiveSubscriptionsAsync();
                }
            }

            @Override
            public void onBillingServiceDisconnected() {
                // O cliente tentará reconectar na próxima interação do usuário
            }
        });
    }

    private void queryProductCatalog() {
        List<QueryProductDetailsParams.Product> productList = new ArrayList<>();
        for (String productId : SUBSCRIPTION_PRODUCT_IDS) {
            productList.add(
                    QueryProductDetailsParams.Product.newBuilder()
                            .setProductId(productId)
                            .setProductType(BillingClient.ProductType.SUBS)
                            .build()
            );
        }

        QueryProductDetailsParams params = QueryProductDetailsParams.newBuilder()
                .setProductList(productList)
                .build();

        billingClient.queryProductDetailsAsync(params, (billingResult, queryProductDetailsResult) -> {
            if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && queryProductDetailsResult != null) {
                List<ProductDetails> productDetailsList = queryProductDetailsResult.getProductDetailsList();
                if (productDetailsList != null) {
                    for (ProductDetails details : productDetailsList) {
                        productDetailsMap.put(details.getProductId(), details);
                        List<ProductDetails.SubscriptionOfferDetails> offers = details.getSubscriptionOfferDetails();
                        if (offers != null && !offers.isEmpty()) {
                            List<ProductDetails.PricingPhase> phases = offers.get(0).getPricingPhases().getPricingPhaseList();
                            if (!phases.isEmpty()) {
                                formattedPrices.put(details.getProductId(), phases.get(0).getFormattedPrice());
                            }
                        }
                    }
                }
            }
        });
    }

    public void queryActiveSubscriptionsAsync() {
        if (!billingClient.isReady()) return;

        QueryPurchasesParams params = QueryPurchasesParams.newBuilder()
                .setProductType(BillingClient.ProductType.SUBS)
                .build();

        billingClient.queryPurchasesAsync(params, (billingResult, purchasesList) -> {
            if (billingResult.getResponseCode() == BillingClient.BillingResponseCode.OK && purchasesList != null) {
                JSONArray activeArray = new JSONArray();
                for (Purchase purchase : purchasesList) {
                    if (purchase.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                        acknowledgeIfNeeded(purchase);
                        for (String productId : purchase.getProducts()) {
                            try {
                                JSONObject obj = new JSONObject();
                                obj.put("productId", productId);
                                obj.put("purchaseToken", purchase.getPurchaseToken());
                                activeArray.put(obj);
                            } catch (Exception ignored) {
                            }
                        }
                    }
                }
                lastActiveSubscriptionsJson = activeArray.toString();
                dispatchJsCallback("onSwingTradeActiveSubscriptions", lastActiveSubscriptionsJson);
            }
        });
    }

    @JavascriptInterface
    public String queryActiveSubscriptions() {
        queryActiveSubscriptionsAsync();
        return lastActiveSubscriptionsJson;
    }

    @JavascriptInterface
    public String getPrices() {
        return new JSONObject(formattedPrices).toString();
    }

    @JavascriptInterface
    public void restorePurchases() {
        connectAndSync();
    }

    @JavascriptInterface
    public void purchaseSubscription(String productId, String preferredBasePlanId) {
        activity.runOnUiThread(() -> {
            if (!billingClient.isReady()) {
                connectAndSync();
                sendPurchaseEvent("error", productId, "", "Conectando ao Google Play. Tente novamente em instantes.");
                return;
            }

            ProductDetails details = productDetailsMap.get(productId);
            if (details == null || details.getSubscriptionOfferDetails() == null || details.getSubscriptionOfferDetails().isEmpty()) {
                queryProductCatalog();
                sendPurchaseEvent("error", productId, "", "Plano ainda não sincronizado na Google Play. Verifique se o ID '" + productId + "' está ativo no Play Console.");
                return;
            }

            // Seleciona o plano base preferido ou o primeiro plano base disponível
            ProductDetails.SubscriptionOfferDetails selectedOffer = details.getSubscriptionOfferDetails().get(0);
            if (preferredBasePlanId != null && !preferredBasePlanId.isEmpty()) {
                for (ProductDetails.SubscriptionOfferDetails offer : details.getSubscriptionOfferDetails()) {
                    if (preferredBasePlanId.equals(offer.getBasePlanId())) {
                        selectedOffer = offer;
                        break;
                    }
                }
            }

            BillingFlowParams.ProductDetailsParams productDetailsParams =
                    BillingFlowParams.ProductDetailsParams.newBuilder()
                            .setProductDetails(details)
                            .setOfferToken(selectedOffer.getOfferToken())
                            .build();

            BillingFlowParams flowParams = BillingFlowParams.newBuilder()
                    .setProductDetailsParamsList(Collections.singletonList(productDetailsParams))
                    .build();

            BillingResult result = billingClient.launchBillingFlow(activity, flowParams);
            if (result.getResponseCode() != BillingClient.BillingResponseCode.OK) {
                sendPurchaseEvent("error", productId, "", "Google Play retornou código: " + result.getResponseCode());
            }
        });
    }

    @Override
    public void onPurchasesUpdated(@NonNull BillingResult billingResult, List<Purchase> purchases) {
        int code = billingResult.getResponseCode();
        if (code == BillingClient.BillingResponseCode.OK && purchases != null) {
            for (Purchase purchase : purchases) {
                if (purchase.getPurchaseState() == Purchase.PurchaseState.PURCHASED) {
                    acknowledgeIfNeeded(purchase);
                    String prodId = purchase.getProducts().isEmpty() ? "" : purchase.getProducts().get(0);
                    sendPurchaseEvent("success", prodId, purchase.getPurchaseToken(), "Assinatura confirmada!");
                }
            }
            queryActiveSubscriptionsAsync();
        } else if (code == BillingClient.BillingResponseCode.USER_CANCELED) {
            sendPurchaseEvent("cancelled", "", "", "Compra cancelada.");
        } else {
            sendPurchaseEvent("error", "", "", "Erro no Google Play Billing (código " + code + ").");
        }
    }

    private void acknowledgeIfNeeded(Purchase purchase) {
        if (!purchase.isAcknowledged()) {
            AcknowledgePurchaseParams ackParams = AcknowledgePurchaseParams.newBuilder()
                    .setPurchaseToken(purchase.getPurchaseToken())
                    .build();
            billingClient.acknowledgePurchase(ackParams, billingResult -> {
                // Confirmação obrigatória para evitar estorno automático em 3 dias
            });
        }
    }

    private void sendPurchaseEvent(String status, String productId, String purchaseToken, String message) {
        try {
            JSONObject payload = new JSONObject();
            payload.put("status", status);
            payload.put("productId", productId);
            payload.put("purchaseToken", purchaseToken);
            payload.put("message", message);
            dispatchJsCallback("onSwingTradePurchaseResult", payload.toString());
        } catch (Exception ignored) {
        }
    }

    private void dispatchJsCallback(String fnName, String jsonString) {
        final String escaped = JSONObject.quote(jsonString);
        activity.runOnUiThread(() -> {
            if (webView != null) {
                webView.evaluateJavascript(
                        "if (window." + fnName + ") { window." + fnName + "(" + escaped + "); }",
                        null
                );
            }
        });
    }

    public void destroy() {
        if (billingClient != null) {
            billingClient.endConnection();
        }
    }
}
