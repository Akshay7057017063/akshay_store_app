import React from "react";
import { BlockStack, Layout, Text } from "@shopify/polaris";
import OrderCard from "./OrderCard";

export default function OrdersList({ orders }) {
  return (
    <Layout>
      <Layout.Section>
        <BlockStack gap="400">
          <Text variant="headingMd" as="h2">
            Showing {orders.length} Synced Orders
          </Text>
          {orders.map((order) => (
            <OrderCard key={order.id} order={order} />
          ))}
        </BlockStack>
      </Layout.Section>
    </Layout>
  );
}