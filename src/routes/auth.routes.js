import express from "express";
import { signUp, login, verifyOtp, readProfile, updateUser, deleteUser } from "../controllers/auth.controller.js";
import { authMiddleware } from "../middlewares/auth.middleware.js";
import { signUpValidator, updateUserValidator } from "../middlewares/user.validation.middleware.js";
const router = express.Router();

// SIGNUP
router.post("/signup",signUpValidator, signUp);

// LOGIN 
router.post("/login", login);

// VERIFY OTP 
router.post("/verify-otp", verifyOtp);

// PROFILE 
router.get("/profile", authMiddleware, readProfile);

router.put('/update/:id',updateUserValidator,updateUser )

router.delete('/delete/:id', deleteUser)

export default router;
