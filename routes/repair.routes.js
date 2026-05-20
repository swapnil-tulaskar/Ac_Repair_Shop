import express from "express";
import {
  createRepair,
  getRepairs,
  deleteRepair,
  updateRepairStatus
} from "../controllers/repair.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";
import { validate } from "../middleware/validate.middleware.js";

import {
  createRepairSchema,
  updateStatusSchema
} from "../validators/repair.validator.js";

const router = express.Router();

console.log("🔴 Repair routes loading...");

// USER ROUTES
router.post("/", protect, validate(createRepairSchema), createRepair);
router.get("/my", protect, getRepairs);  // ← THIS MUST EXIST
router.delete("/:id", protect, deleteRepair);

// ADMIN ROUTES
router.patch("/:id/status", protect, adminOnly, validate(updateStatusSchema), updateRepairStatus);

console.log("✅ Repair routes loaded with GET /my");

export default router;