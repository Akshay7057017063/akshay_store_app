import express from "express";
import dotenv from "dotenv";
import cors from "cors";

dotenv.config(); // MUST be before using process.env

// ✅ Ensure DB initializes
import "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import ordersRoutes from "./routes/ordersRoutes.js";

import { verifyHmac } from "./middleware/verifyHmac.js";
import { ordersCreate, ordersCancelled } from "./webhooks/orderWebhooks.js";
import { appUninstalled } from "./webhooks/appUninstall.js";

const app = express();

/* ----------------------------------------
   TRUST PROXY (IMPORTANT for Shopify + ngrok)
-----------------------------------------*/
app.set("trust proxy", 1);

/* ----------------------------------------
   WEBHOOK ROUTES FIRST (RAW BODY REQUIRED)
-----------------------------------------*/

app.post(
  "/webhooks/app-uninstalled",
  express.raw({ type: "application/json" }),
  verifyHmac,
  appUninstalled
);

app.post(
  "/webhooks/orders-create",
  express.raw({ type: "application/json" }),
  verifyHmac,
  ordersCreate
);

app.post(
  "/webhooks/orders-cancelled",
  express.raw({ type: "application/json" }),
  verifyHmac,
  ordersCancelled
);

/* ----------------------------------------
   NORMAL MIDDLEWARE
-----------------------------------------*/

app.use(
  cors({
    origin: process.env.FRONTEND_URL || "*",
    credentials: true,
  })
);

app.use(express.json());

/* ----------------------------------------
   ROUTES
-----------------------------------------*/

// OAuth routes
app.use("/api/auth", authRoutes);

// Orders API
app.use("/api/orders", ordersRoutes);

/* ----------------------------------------
   HEALTH CHECK
-----------------------------------------*/

app.get("/", (req, res) => {
  res.send("Shopify Orders App Running 🚀");
});

/* ----------------------------------------
   SERVER START
-----------------------------------------*/

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});