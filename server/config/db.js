import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

export const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASSWORD || "", // Aapka password (image_41203d ke mutabik khali hai)
  database: process.env.DB_NAME || "shopify_app",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// ✅ Connection test to ensure DB is reachable
const testConnection = async () => {
  try {
    const connection = await pool.getConnection();
    console.log("🚀 Database Connected: Using 'shopify_app' schema");
    
    // Check if orders table exists
    const [rows] = await connection.query("SHOW TABLES LIKE 'orders'");
    if (rows.length === 0) {
      console.warn("⚠️ Warning: 'orders' table not found. Webhooks will fail to save data.");
    }
    
    connection.release();
  } catch (err) {
    console.error("❌ MySQL Connection Failed:", err.message);
  }
};

testConnection();