import express from "express";
import authController from "../controllers/auth.controllers.js";

const authRouter = express.Router();

authRouter.post("/signup", authController.registerUser);
authRouter.post("/signin", authController.signinUser);
authRouter.post("/signout", authController.signoutUser);
authRouter.post("/send-otp", authController.sendOtp);
authRouter.post("/verify-otp", authController.verifyOtp);
authRouter.post("/reset-password", authController.resetPassword);

export default authRouter;
