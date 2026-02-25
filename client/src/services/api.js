import { getSessionToken } from "@shopify/app-bridge-utils";

/**
 * Fetch with Shopify Session Token authentication
 */
export async function fetchWithAuth(app, url, options = {}) {
  try {
    const token = await getSessionToken(app);

    const response = await fetch(url, {
      ...options,
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
        ...options.headers,
      },
    });

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return await response.json();
  } catch (error) {
    console.error("fetchWithAuth error:", error);
    throw error;
  }
}