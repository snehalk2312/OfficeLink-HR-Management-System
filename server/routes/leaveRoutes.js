import express from "express";
import {
  applyLeave,
  getMyLeaves,
  getAllLeaves,
  updateLeaveStatus,
  getPendingLeavesCount,
  getActiveLeaves,
  getRecentLeaves
} from "../controllers/leaveController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, applyLeave);
router.get("/me", protect, getMyLeaves);


router.get("/", protect, authorizeRoles('admin'), getAllLeaves);
router.patch("/:id", protect, authorizeRoles('admin'), updateLeaveStatus);
router.get("/pending-count", protect, authorizeRoles('admin'), getPendingLeavesCount);
router.get("/active", protect, authorizeRoles('admin'), getActiveLeaves);
router.get("/recent", protect, authorizeRoles('admin'), getRecentLeaves);

export default router;