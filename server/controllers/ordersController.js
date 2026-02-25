import { pool } from "../config/db.js";

// 1. GET ORDERS (Your existing function)
export const getOrders = async (req, res) => {
  try {
    const shop = req.shopData.shop; 

    const [orders] = await pool.query(
      `SELECT id, name, total_price, currency, created_at, email, financial_status FROM orders WHERE shop = ? ORDER BY created_at DESC`,
      [shop]
    );

    return res.json({ success: true, count: orders.length, orders });
  } catch (error) {
    console.error("❌ Fetch orders error:", error);
    return res.status(500).json({ error: "Failed to fetch orders" });
  }
};

// 2. WEBHOOK: CREATE ORDER (Sync to DB)
export const handleOrderCreate = async (req, res) => {
  try {
    const shop = req.headers["x-shopify-shop-domain"];
    const body = JSON.parse(req.body.toString()); // Raw buffer from HMAC middleware

    await pool.query(
      `INSERT INTO orders (id, shop, name, total_price, currency, email, financial_status, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE total_price = VALUES(total_price)`,
      [body.id, shop, body.name, body.total_price, body.currency, body.email, body.financial_status, body.created_at]
    );

    console.log(`✅ Order ${body.name} saved for ${shop}`);
    res.status(200).send("Webhook Received");
  } catch (error) {
    console.error("❌ Order Create Webhook Error:", error);
    res.status(500).send("Internal Server Error");
  }
};

// 3. WEBHOOK: CANCEL ORDER (Remove from DB)
export const handleOrderCancelled = async (req, res) => {
  try {
    const body = JSON.parse(req.body.toString());
    const orderId = body.id;

    await pool.query("DELETE FROM orders WHERE id = ?", [orderId]);

    console.log(`🗑️ Order ${orderId} deleted (Cancelled)`);
    res.status(200).send("Webhook Received");
  } catch (error) {
    console.error("❌ Order Cancel Webhook Error:", error);
    res.status(500).send("Internal Server Error");
  }
};