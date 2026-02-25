import React from "react";

export default function OrderCard({ order }) {
  if (!order) return null;

  // Use the financial status to determine colors dynamically
  const isPaid = order.financial_status === "paid";
  const statusBg = isPaid ? "#d1fae5" : "#fef3c7";
  const statusColor = isPaid ? "#065f46" : "#92400e";

  return (
    <div
      className="order-card-container"
      style={{
        border: "1px solid #e1e3e5",
        borderRadius: "12px",
        padding: "16px",
        marginBottom: "12px",
        backgroundColor: "#ffffff",
        boxShadow: "0 1px 3px rgba(0,0,0,0.05)",
      }}
    >
      {/* Top Row: Order Name and Status */}
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        marginBottom: "12px" 
      }}>
        <strong style={{ fontSize: "16px" }}>
          {order.name || `#${order.id}`}
        </strong>
        <span
          style={{
            padding: "4px 10px",
            borderRadius: "12px",
            fontSize: "12px",
            fontWeight: "500",
            textTransform: "capitalize",
            backgroundColor: statusBg,
            color: statusColor,
          }}
        >
          {order.financial_status || "pending"}
        </span>
      </div>

      {/* Details Section */}
      <div style={{ display: "grid", gap: "6px", fontSize: "14px", color: "#202223" }}>
        <div>
          <span style={{ color: "#6d7175" }}>Customer:</span>{" "}
          {order.email || "No email provided"}
        </div>

        <div>
          <span style={{ color: "#6d7175" }}>Total Price:</span>{" "}
          <span style={{ fontWeight: "600" }}>
            {order.currency === "INR" || !order.currency ? "₹" : order.currency}
            {parseFloat(order.total_price).toFixed(2)}
          </span>
        </div>
      </div>

      {/* Footer: Date */}
      <div 
        style={{ 
          marginTop: "12px", 
          paddingTop: "12px", 
          borderTop: "1px solid #f1f1f1",
          fontSize: "12px", 
          color: "#6b7280" 
        }}
      >
        Created: {order.created_at ? new Date(order.created_at).toLocaleString() : "N/A"}
      </div>
    </div>
  );
}