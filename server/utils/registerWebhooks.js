import shopify from "../config/shopify.js";

export const registerWebhooks = async (session) => {
  try {
    console.log("🔔 Registering webhooks for:", session.shop);

    // orders/create
    await shopify.webhooks.register({
      session,
      topic: "ORDERS_CREATE",
      path: "/webhooks/orders-create",
    });

    // orders/cancelled
    await shopify.webhooks.register({
      session,
      topic: "ORDERS_CANCELLED",
      path: "/webhooks/orders-cancelled",
    });

    console.log("✅ Webhooks registered successfully");
  } catch (error) {
    console.error("❌ Webhook registration failed:", error);
  }
};