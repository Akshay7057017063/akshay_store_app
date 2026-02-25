import { AppProvider } from "@shopify/app-bridge-react";

export default function AppBridgeProvider({ children }) {
  return (
    <AppProvider
      config={{
        apiKey: import.meta.env.VITE_SHOPIFY_API_KEY,
        host: new URLSearchParams(window.location.search).get("host"),
        forceRedirect: true,
      }}
    >
      {children}
    </AppProvider>
  );
}