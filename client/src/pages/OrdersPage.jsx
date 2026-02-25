import React, { useEffect, useState } from "react";
import { Page, Card, BlockStack, Text, Box } from "@shopify/polaris";
import useOrders from "../hooks/useOrders";
import OrdersList from "../components/OrdersList";
import Loader from "../components/Loader";
import EmptyState from "../components/EmptyState";

export default function OrdersPage() {
  const [appReady, setAppReady] = useState(false);

  // 1. Monitor Shopify Global Initialization
  useEffect(() => {
    // Check if App Bridge v4 script has initialized the shopify object
    if (typeof window !== "undefined" && window.shopify) {
      setAppReady(true);
    } else {
      // Fallback: poll briefly if the script is still loading
      const interval = setInterval(() => {
        if (window.shopify) {
          setAppReady(true);
          clearInterval(interval);
        }
      }, 100);
      return () => clearInterval(interval);
    }
  }, []);

  // Use the hook to fetch synced data from your database
  const { orders, loading } = useOrders();

  // 2. Initial Connection State (Handles "Global not defined" error)
  if (!appReady) {
    return (
      <Page>
        <Box paddingBlockStart="800">
          <BlockStack gap="400" align="center">
            <Loader />
            <Text variant="bodyMd" as="p" tone="subdued">
              Connecting to Shopify...
            </Text>
          </BlockStack>
        </Box>
      </Page>
    );
  }

  // 3. Loading State (While fetching orders from your backend)
  if (loading && orders.length === 0) {
    return (
      <Page title="Synced Orders">
        <Card>
          <Box padding="800">
            <BlockStack gap="400" align="center">
              <Loader />
              <Text variant="bodyMd" as="p" tone="subdued">
                Fetching your synced orders...
              </Text>
            </BlockStack>
          </Box>
        </Card>
      </Page>
    );
  }

  // 4. Empty State (When no orders are synced via webhooks yet)
  if (!orders || orders.length === 0) {
    return (
      <Page title="Synced Orders">
        <EmptyState />
      </Page>
    );
  }

  // 5. Success State (Renders list of synced orders)
  return (
    <Page title="Synced Orders" subtitle="Orders synced via webhooks">
      <OrdersList orders={orders} />
    </Page>
  );
}