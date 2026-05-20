import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { adminOnly } from "../middleware/admin.middleware.js";

import {
  getAllUsers,
  getAllRepairs,
  updateUserRole,
  deleteUser,
  assignTechnician,
  deleteAllRepairs,
  getDashboardStats
} from "../controllers/admin/admin.controller.js";

import {
  createTechnician,
  getAllTechnicians,
  updateTechnicianStatus,
  deleteTechnician
} from "../controllers/admin/technician.manage.controller.js";

const router = express.Router();

// ALL ROUTES HERE REQUIRE ADMIN ACCESS
router.use(protect, adminOnly);

// ============ USER MANAGEMENT ============
router.get("/users", getAllUsers);
router.delete("/users/:id", deleteUser);
router.patch("/update-role", updateUserRole);

// ============ REPAIR MANAGEMENT ============
router.get("/repairs", getAllRepairs);
router.delete("/repairs/all", deleteAllRepairs);
router.post("/assign-repair", assignTechnician);

// ============ TECHNICIAN MANAGEMENT ============
router.post("/technicians", createTechnician);
router.get("/technicians", getAllTechnicians);
router.patch("/technicians/:id/status", updateTechnicianStatus);
router.delete("/technicians/:id", deleteTechnician);

// ============ DASHBOARD ============
router.get("/dashboard/stats", getDashboardStats);

export default router;