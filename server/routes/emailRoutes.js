import express from "express";
import { sendCustomEmail } from "../controllers/emailController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/send", protect, authorizeRoles("admin"),  sendCustomEmail);

export default router;