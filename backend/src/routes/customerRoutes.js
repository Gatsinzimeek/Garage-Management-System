import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import {
  getCustomers,
  getCustomerByIdController,
  createCustomerController,
  updateCustomerController,
  deleteCustomerController,
} from "../controllers/customerController.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole(["ADMIN", "SERVICE_MANAGER"]));

router.get("/", getCustomers);
router.get("/:id", getCustomerByIdController);
router.post("/", createCustomerController);
router.put("/:id", updateCustomerController);
router.delete("/:id", deleteCustomerController);

export default router;


