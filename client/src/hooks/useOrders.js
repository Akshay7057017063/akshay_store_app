import { useEffect, useState, useCallback } from "react";
import { useAppBridge } from "@shopify/app-bridge-react";
import { fetchWithAuth } from "../services/api";

export default function useOrders() {
  const app = useAppBridge(); // ✅ Called at top level (Hook Rule)

  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadOrders = useCallback(async () => {
    if (!app) return;

    try {
      // Don't set loading to true on every poll to avoid UI flickering
      const data = await fetchWithAuth(app, "/api/orders");

      // ✅ FIX: Backend returns { success: true, orders: [...] }
      // We must access data.orders
      if (data && data.orders) {
        setOrders(data.orders);
      }
    } catch (err) {
      console.error("❌ Failed to load orders:", err);
    } finally {
      setLoading(false);
    }
  }, [app]);

  useEffect(() => {
    if (!app) return;

    // Initial load
    loadOrders();

    // 🕒 Polling: Satisfies "reflect in UI" requirement for webhooks
    const interval = setInterval(() => {
      loadOrders();
    }, 5000);

    return () => clearInterval(interval);
  }, [app, loadOrders]);

  return { orders, loading, reload: loadOrders };
}