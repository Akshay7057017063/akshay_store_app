import shopify from "../config/shopify.js";
import { pool } from "../config/db.js";

const registerWebhooks = async () => {
  try {
    // DB se shop aur access token nikalein
    const [rows] = await pool.query("SELECT shop, access_token FROM shops LIMIT 1");
    
    if (rows.length === 0) {
      console.error("❌ No shop found in DB. Please install the app first.");
      return;
    }

    const { shop, access_token } = rows[0];

    // Shopify API call to register 'orders/create'
    const response = await shopify.rest.Webhook.all({
      session: { shop, accessToken: access_token },
    });

    // Check if already registered
    const exists = response.data.some(w => w.topic === "orders/create");

    if (!exists) {
      const webhook = new shopify.rest.Webhook({ session: { shop, accessToken: access_token } });
      webhook.topic = "orders/create";
      webhook.address = `https://fredda-unskilled-lucie.ngrok-free.dev/api/orders/webhooks/create`;
      webhook.format = "json";
      await webhook.save({ update: true });
      console.log("✅ Webhook Registered for:", shop);
    } else {
      console.log("ℹ️ Webhook already exists.");
    }

  } catch (error) {
    console.error("❌ Registration failed:", error.message);
  }
};

registerWebhooks();