import express from "express";
import { authBegin, authCallback } from "../controllers/authController.js";

const router = express.Router();

// ✅ GET /auth
router.get("/", authBegin);

// ✅ GET /auth/callback
router.get("/callback", authCallback);

export default router;