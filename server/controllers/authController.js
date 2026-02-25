import shopify from "../config/shopify.js";
import { pool } from "../config/db.js";
import { registerWebhooks } from "../utils/registerWebhooks.js";

// ==============================
// AUTH BEGIN
// ==============================
export const authBegin = async (req, res) => {
  try {
    const { shop } = req.query;

    // ✅ Validate shop param
    if (!shop) {
      return res.status(400).send("Shop parameter missing");
    }

    // ✅ Strict Shopify domain validation
    const shopRegex = /^[a-zA-Z0-9][a-zA-Z0-9\-]*\.myshopify\.com$/;
    if (!shopRegex.test(shop)) {
      return res.status(400).send("Invalid shop domain");
    }

    return await shopify.auth.begin({
      shop,
      callbackPath: "/auth/callback", // ⚠️ must match your router
      isOnline: false,
      rawRequest: req,
      rawResponse: res,
    });
  } catch (error) {
    console.error("❌ Auth begin error:", error);
    return res.status(500).send("Auth begin failed");
  }
};

// ==============================
// AUTH CALLBACK
// ==============================
export const authCallback = async (req, res) => {
  try {
    const { session } = await shopify.auth.callback({
      rawRequest: req,
      rawResponse: res,
    });

    console.log("✅ Access token:", session.accessToken);
    console.log("✅ Shop:", session.shop);

    // ==============================
    // SAVE SHOP IN DB
    // ==============================
    await pool.query(
      `
      INSERT INTO shops (shop, access_token)
      VALUES (?, ?)
      ON DUPLICATE KEY UPDATE access_token = VALUES(access_token)
      `,
      [session.shop, session.accessToken]
    );

    console.log("✅ Shop saved in database");

    // ==============================
    // 🔥 REGISTER WEBHOOKS (CRITICAL)
    // ==============================
    await registerWebhooks(session);

    // ==============================
    // REDIRECT TO EMBEDDED APP
    // ==============================
    const redirectUrl = `https://${session.shop}/admin/apps/${process.env.SHOPIFY_API_KEY}`;

     return res.redirect(redirectUrl);

    return res.redirect(redirectUrl);
  } catch (error) {
    console.error("❌ OAuth failed:", error);
    return res.status(500).send("OAuth failed");
  }
};