import React from "react";
import { AppProvider } from "@shopify/polaris";
import enTranslations from "@shopify/polaris/locales/en.json";
import "@shopify/polaris/build/esm/styles.css";
import OrdersPage from "./pages/OrdersPage"; // ✅ Is component ko render karna hai
import "./styles/global.css";

export default function App() {
  return (
    <AppProvider i18n={enTranslations}>
      {/* Ab static text ki jagah actual orders page dikhega */}
      <OrdersPage />
    </AppProvider>
  );
}