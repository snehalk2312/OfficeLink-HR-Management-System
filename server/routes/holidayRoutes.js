// server/routes/holidayRoutes.js
import express from "express";
import {
  createHoliday,
  getHolidays,
  updateHoliday,
  deleteHoliday,
} from "../controllers/holidayController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// sab roles (admin, manager, employee) holidays dekh sakte hain
router.get("/", protect, getHolidays);

// sirf admin add/edit/delete karega
router.post("/", protect, authorizeRoles("admin"), createHoliday);
router.put("/:id", protect, authorizeRoles("admin"), updateHoliday);
router.delete("/:id", protect, authorizeRoles("admin"), deleteHoliday);

export default router;
