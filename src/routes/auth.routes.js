import { Router } from "express";
import {
  loginAdmin,
  logoutAdmin,
  me,
  updateMyPassword,
  updateMyProfile,
} from "../controllers/auth.controller.js";
import { requireAdmin } from "../middlewares/auth.middleware.js";

const router = Router();

router.post("/login", loginAdmin);
router.post("/logout", requireAdmin, logoutAdmin);
router.get("/me", requireAdmin, me);
router.patch("/me", requireAdmin, updateMyProfile);
router.patch("/me/password", requireAdmin, updateMyPassword);

export default router;
