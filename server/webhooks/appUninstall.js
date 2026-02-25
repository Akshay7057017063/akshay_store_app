import { pool } from "../config/db.js";

export const appUninstalled = async (req, res) => {
  try {
    // Shopify sends shop domain in header
    const shop = req.headers["x-shopify-shop-domain"];

    if (!shop) {
      console.error("❌ Missing shop header in uninstall webhook");
      return res.status(400).send("Shop header missing");
    }

    console.log(`🗑️ App uninstall triggered for shop: ${shop}`);

    // Delete orders first (to maintain integrity)
    await pool.query(`DELETE FROM orders WHERE shop = ?`, [shop]);

    // Delete shop record
    const [result] = await pool.query(
      `DELETE FROM shops WHERE shop = ?`,
      [shop]
    );

    if (result.affectedRows === 0) {
      console.warn(`⚠️ No shop found in DB for: ${shop}`);
    } else {
      console.log(`✅ Successfully deleted data for ${shop}`);
    }

    return res.status(200).send("Uninstall cleanup successful");
  } catch (error) {
    console.error("❌ Uninstall webhook error:", error);
    return res.status(500).send("Webhook processing failed");
  }
};