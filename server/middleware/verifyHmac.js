import crypto from "crypto";

export const verifyHmac = (req, res, next) => {
  try {
    const hmacHeader = req.headers["x-shopify-hmac-sha256"];

    if (!hmacHeader) {
      return res.status(401).send("Missing HMAC header");
    }

    if (!process.env.SHOPIFY_API_SECRET) {
      console.error("SHOPIFY_API_SECRET not set");
      return res.status(500).send("Server misconfigured");
    }

    const generatedHash = crypto
      .createHmac("sha256", process.env.SHOPIFY_API_SECRET)
      .update(req.body) // raw buffer
      .digest("base64");

    // 🔐 timing-safe comparison
    const hashBuffer = Buffer.from(generatedHash, "utf8");
    const hmacBuffer = Buffer.from(hmacHeader, "utf8");

    if (
      hashBuffer.length !== hmacBuffer.length ||
      !crypto.timingSafeEqual(hashBuffer, hmacBuffer)
    ) {
      return res.status(401).send("HMAC validation failed");
    }

    next();
  } catch (error) {
    console.error("HMAC verification error:", error);
    return res.status(401).send("Webhook verification failed");
  }
};