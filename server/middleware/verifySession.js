import shopify from "../config/shopify.js";

export const verifySession = async (req, res, next) => {
  try {
    const session = await shopify.session.getCurrentId({
      rawRequest: req,
      rawResponse: res,
    });

    if (!session) {
      return res.status(401).json({ error: "Unauthorized" });
    }

    next();
  } catch (error) {
    console.error("❌ Session validation error:", error);
    return res.status(401).json({ error: "Invalid session" });
  }
};