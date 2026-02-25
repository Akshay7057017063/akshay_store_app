import shopify from "../config/shopify.js"; // Your Shopify config file
import { pool } from "../config/db.js";

export const validateShop = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    // 1. Check for the Authorization header
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({ error: "Missing session token" });
    }

    const token = authHeader.split(" ")[1];

    // 2. Decode the Session Token (JWT)
    // This uses your SHOPIFY_API_SECRET to verify the signature
    const payload = await shopify.session.decode(token);
    
    // The 'dest' field contains the shop domain (e.g., https://akshay-test-store.myshopify.com)
    const shop = payload.dest.replace("https://", "");

    if (!shop) {
      return res.status(400).json({ error: "Invalid token payload" });
    }

    // 3. Check if the shop exists in your DB
    const [rows] = await pool.query(
      `SELECT shop, access_token FROM shops WHERE shop = ?`,
      [shop]
    );

    if (!rows.length) {
      return res.status(401).json({ error: "Shop record not found in database" });
    }

    // 4. Attach shop data to request for use in the controller
    req.shopData = {
      shop: rows[0].shop,
      accessToken: rows[0].access_token
    };

    next();
  } catch (error) {
    console.error("❌ Session Token Validation Error:", error);
    // If the token is expired or invalid, return 401 so the frontend can re-auth
    return res.status(401).json({ error: "Invalid or expired session token" });
  }
};