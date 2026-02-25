import { useAppBridge } from "@shopify/app-bridge-react";
import { getSessionToken } from "@shopify/app-bridge/utilities";
import { useCallback } from "react";

export default function useSessionToken() {
  const app = useAppBridge();

  const fetchSessionToken = useCallback(async () => {
    if (!app) {
      console.error("App Bridge not initialized");
      return null;
    }

    try {
      const token = await getSessionToken(app);
      return token;
    } catch (error) {
      console.error("Failed to get session token:", error);
      return null;
    }
  }, [app]);

  return fetchSessionToken;
}