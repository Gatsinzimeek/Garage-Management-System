import { Router } from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";
import {
  getInvoiceController,
  createInvoiceController,
  addPaymentController,
} from "../controllers/invoiceController.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole(["ADMIN", "SERVICE_MANAGER"]));

router.get("/:id", getInvoiceController);
router.post("/", createInvoiceController);
router.post("/:id/payments", addPaymentController);

export default router;


