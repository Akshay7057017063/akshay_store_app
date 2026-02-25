import { pool } from "../config/db.js";

// ==============================
// ORDERS CREATE
// ==============================
export const ordersCreate = async (req, res) => {
  try {
    console.log("📦 Order create webhook received");

    const shop = req.headers["x-shopify-shop-domain"];
    // req.body is the raw buffer from your HMAC middleware
    const order = JSON.parse(req.body.toString());

    if (!order?.id) {
      console.warn("⚠️ Invalid order payload");
      return res.sendStatus(200); 
    }

    // ✅ Match columns to your UI needs: name, email, financial_status, etc.
    await pool.query(
      `
      INSERT INTO orders (id, shop, name, email, total_price, currency, financial_status, created_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON DUPLICATE KEY UPDATE
        email = VALUES(email),
        total_price = VALUES(total_price),
        financial_status = VALUES(financial_status)
      `,
      [
        order.id,                       // Shopify Order ID
        shop,                           // Store domain
        order.name || `#${order.id}`,   // e.g., #1001
        order.email || null,
        order.total_price || 0,
        order.currency || "USD",
        order.financial_status || "pending",
        order.created_at                // Required for sorting in getOrders
      ]
    );

    console.log("✅ Order saved and synced:", order.name);
    res.sendStatus(200);
  } catch (error) {
    console.error("❌ orders/create error:", error);
    res.sendStatus(200); // Always respond 200 to Shopify to avoid retries
  }
};

// ==============================
// ORDERS CANCELLED
// ==============================
export const ordersCancelled = async (req, res) => {
  try {
    console.log("❌ Order cancelled webhook received");

    const order = JSON.parse(req.body.toString());

    if (!order?.id) {
      return res.sendStatus(200);
    }

    // ✅ Delete based on the unique Shopify Order ID
    await pool.query(
      `DELETE FROM orders WHERE id = ?`,
      [order.id]
    );

    console.log("🗑️ Order removed from sync:", order.id);
    res.sendStatus(200);
  } catch (error) {
    console.error("❌ orders/cancelled error:", error);
    res.sendStatus(200);
  }
};