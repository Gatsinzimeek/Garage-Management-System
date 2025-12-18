import { Router } from "express";
import {
  loginController,
  registerController,
  seedAdminController,
} from "../controllers/authController.js";

const router = Router();

// Public routes: login and registration
router.post("/login", loginController);
router.post("/register", registerController);

// Utility route to create default admin if missing
router.post("/seed-admin", seedAdminController);

export default router;


