import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { technicianOnly } from "../middleware/technician.middleware.js";
import {
  getMyAssignedJobs,
  getJobDetails,
  updateJobStatus,
  addWorkNotes
} from "../controllers/technician/technician.job.controller.js";

const router = express.Router();

router.use(protect, technicianOnly);

router.get("/jobs", getMyAssignedJobs);
router.get("/jobs/:id", getJobDetails);
router.patch("/jobs/:id/status", updateJobStatus);
router.post("/jobs/:id/notes", addWorkNotes);

export default router;