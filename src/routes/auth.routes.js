import { Router } from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  sendLoginOTP,
  verifyLoginOTP,
  sendPasswordResetOTP,
  resetPasswordWithOTP,
} from "../controllers/auth.controller.js";

const router = Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/send-login-otp", sendLoginOTP);
router.post("/verify-login-otp", verifyLoginOTP);
router.post("/send-password-reset-otp", sendPasswordResetOTP);
router.post("/reset-password", resetPasswordWithOTP);
router.post("/logout", logoutUser);

export default router;