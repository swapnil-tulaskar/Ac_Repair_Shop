import express from "express";
import { protect } from "../middleware/auth.js";
import { getAllUsers } from "../controllers/admin/adminController.js";
import { adminOnly } from "../middleware/admin.js";

import {
  deleteAllRepairs,
  makeAdmin
} from "../controllers/admin/adminController.js";

const router = express.Router();

// ADMIN ONLY ROUTES
router.delete("/repairs", protect, adminOnly, deleteAllRepairs);
router.patch("/make-admin", protect, adminOnly, makeAdmin);
router.get("/users", protect, adminOnly, getAllUsers);

export default router;