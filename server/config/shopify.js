import "@shopify/shopify-api/adapters/node";
import { shopifyApi, ApiVersion } from "@shopify/shopify-api"; // ✅ LATEST_API_VERSION ki jagah ApiVersion use karein
import { restResources } from "@shopify/shopify-api/rest/admin/2024-04"; 
import dotenv from "dotenv";

dotenv.config();

/* ----------------------------------------
    ENV VALIDATION
-----------------------------------------*/
const requiredEnv = ["SHOPIFY_API_KEY", "SHOPIFY_API_SECRET", "HOST"];
for (const key of requiredEnv) {
  if (!process.env[key]) {
    throw new Error(`Missing required env variable: ${key}`);
  }
}

/* ----------------------------------------
    SHOPIFY INITIALIZATION
-----------------------------------------*/
const shopify = shopifyApi({
  apiKey: process.env.SHOPIFY_API_KEY,
  apiSecretKey: process.env.SHOPIFY_API_SECRET,
  scopes: process.env.SCOPES ? process.env.SCOPES.split(",") : ["read_orders", "write_orders"],
  hostName: process.env.HOST.replace(/^https?:\/\//, ""),
  hostScheme: "https",
  
  // ✅ Yahan manual version likh dein (Stable Version)
  apiVersion: ApiVersion.April24, 
  
  isEmbeddedApp: true,
  restResources,
  future: {
    unstable_managedPricingSupport: true,
  },
});

export default shopify;