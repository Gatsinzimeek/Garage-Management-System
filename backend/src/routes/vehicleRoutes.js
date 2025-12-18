import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import {
  getVehiclesForCustomer,
  getVehicleByIdController,
  createVehicleController,
  updateVehicleController,
  deleteVehicleController,
} from "../controllers/vehicleController.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole(["ADMIN", "SERVICE_MANAGER"]));

router.get("/customer/:customerId", getVehiclesForCustomer);
router.get("/:id", getVehicleByIdController);
router.post("/", createVehicleController);
router.put("/:id", updateVehicleController);
router.delete("/:id", deleteVehicleController);

export default router;



