import React from "react";
import ReactDOM from "react-dom/client";
import App from "./app/App";

// ✅ Polaris CSS (Zaroori hai components ki styling ke liye)
import "@shopify/polaris/build/esm/styles.css";

// ✅ Aapka custom CSS (Loader aur Card effects ke liye)
import "./styles/global.css";

const rootElement = document.getElementById("root");

if (rootElement) {
  const root = ReactDOM.createRoot(rootElement);

  // App Bridge v4 initialization check
  // Hum wait karte hain taaki Shopify global available ho jaye
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}