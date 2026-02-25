import express from "express";
import { 
  getOrders, 
  handleOrderCreate, 
  handleOrderCancelled 
} from "../controllers/ordersController.js";
import { validateShop } from "../middleware/validateShop.js"; // Session token validation
import { verifyHmac } from "../middleware/verifyHmac.js";   // HMAC validation

const router = express.Router();

// ==========================================
// 1. FRONTEND API (Used by React App)
// ==========================================
// 🔐 Uses session token to verify the user inside Shopify Admin
router.get("/", validateShop, getOrders);

// ==========================================
// 2. WEBHOOK ENDPOINTS (Used by Shopify)
// ==========================================
// 🔐 Uses HMAC to verify the request comes from Shopify
// ⚠️ Note: These must handle raw body buffers for HMAC check
router.post(
  "/webhooks/create", 
  express.raw({ type: "application/json" }), 
  verifyHmac, 
  handleOrderCreate
);

router.post(
  "/webhooks/cancelled", 
  express.raw({ type: "application/json" }), 
  verifyHmac, 
  handleOrderCancelled
);

export default router;