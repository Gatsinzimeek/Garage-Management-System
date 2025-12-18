import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import {
  getJobsController,
  getJobByIdController,
  createJobController,
  updateJobStatusController,
} from "../controllers/jobController.js";

const router = Router();

router.use(authMiddleware);

// All authenticated roles can view jobs
router.get("/", getJobsController);
router.get("/:id", getJobByIdController);

// Only admin + service manager can create jobs
router.post("/", requireRole(["ADMIN", "SERVICE_MANAGER"]), createJobController);

// Mechanics can update status (e.g. IN_PROGRESS, COMPLETED)
router.patch(
  "/:id/status",
  requireRole(["ADMIN", "SERVICE_MANAGER", "MECHANIC"]),
  updateJobStatusController
);

export default router;


