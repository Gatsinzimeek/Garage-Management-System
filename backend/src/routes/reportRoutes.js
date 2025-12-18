import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import { monthlyJobsReportController } from "../controllers/reportController.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole(["ADMIN", "SERVICE_MANAGER"]));

router.get("/jobs/monthly", monthlyJobsReportController);

export default router;


