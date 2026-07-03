import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";
import {
  assignTask,
  getTasks,
  getMyTasks,
  getManagerTasks,
  getEmployeeTasks,
  updateTaskStatus,
} from "../controllers/taskController.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin", "manager"), assignTask);
router.get("/", protect, authorizeRoles("admin", "manager"), getTasks);
router.get("/manager", protect, authorizeRoles("admin", "manager"), getManagerTasks);
router.get("/employee", protect, authorizeRoles("employee"), getEmployeeTasks);
router.get("/my-tasks", protect, getMyTasks);
router.patch("/:id/status", protect, updateTaskStatus);

export default router;