import express from "express";
import {
  createUser,
  getUsers,
  updateUser,
  deleteUser
} from "../controllers/userController.js";

import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

router.post("/", protect, authorizeRoles("admin"), createUser);
router.get("/", protect, authorizeRoles("admin"), getUsers);
router.delete("/:id", protect, authorizeRoles("admin"), deleteUser);
router.put("/:id", protect, updateUser);

export default router;