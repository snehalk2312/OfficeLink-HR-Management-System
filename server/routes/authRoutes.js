import express from "express";
import { login, forgotPassword, } from "../controllers/authController.js";
import { strictLimiter } from "../middleware/rateLimiter.js";


const router = express.Router();

router.post("/login", strictLimiter, login);
router.post("/forgot-password", forgotPassword);

export default router;