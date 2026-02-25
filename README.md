# Shopify Order Sync Application 🚀

A real-time order synchronization app built with Node.js, React, and MySQL. This application uses Shopify Webhooks to instantly capture order data and store it in a local database for management and display.

## 📌 Features
- **Real-time Sync**: Uses Shopify `orders/create` webhooks to sync data instantly.
- **Relational Database**: Stores shop credentials and order details in structured MySQL tables.
- **Modern UI**: Built with Shopify Polaris for a native Shopify Admin look and feel.
- **Secure Auth**: Implements Offline Access Token management for persistent API access.

---

## 🛠️ Tech Stack
- **Frontend**: React.js, Shopify Polaris, Vite.
- **Backend**: Node.js, Express.js.
- **Database**: MySQL.
- **Tunneling**: Ngrok (for local webhook delivery).

---

## 📂 Database Schema

### Shops Table
Stores authentication details for the connected store.
| Column | Type | Description |
| :--- | :--- | :--- |
| `shop` | VARCHAR | Store domain (e.g., akshay-test-store-5.myshopify.com) |
| `access_token` | VARCHAR | Admin API Access Token (shpat_...) |

### Orders Table
Stores synced order data received via webhooks.
| Column | Type | Description |
| :--- | :--- | :--- |
| `order_id` | BIGINT | Unique Shopify Order ID |
| `email` | VARCHAR | Customer email address |
| `total_price` | DECIMAL | Total order value |
| `created_at` | TIMESTAMP | Time of synchronization |

---

## 🚀 Getting Started

### 1. Prerequisites
- Shopify Partner Account
- MySQL Server
- Ngrok installed and configured

### 2. Environment Variables (.env)
Create a `.env` file in the server directory:
```env
SHOPIFY_API_KEY=your_api_key
SHOPIFY_API_SECRET=your_api_secret
SHOPIFY_APP_URL=[https://your-ngrok-url.ngrok-free.dev](https://your-ngrok-url.ngrok-free.dev)
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_password
DB_NAME=shopify_app



# Install dependencies
npm install

# Run the server
npm start

Run the following script to connect your store with the webhook endpoint:

Bash
node scripts/registerWebhooks.js

🔄 Data Flow
Event: An order is created on akshay-test-store-5.myshopify.com.

Webhook: Shopify sends a POST request to the registered Ngrok endpoint.

Backend: Node.js server validates the HMAC and processes the payload.

Database: Order details are saved into the MySQL orders table.

Frontend: React app fetches the updated list and displays it to the user.![alt text](image.png)