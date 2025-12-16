import express from "express";
import { signup, login, logout, getMe } from "../controllers/authController.js";
import { authentication } from "../middlewares/authMiddleware.js";

const router = express.Router();

router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", authentication, logout);
router.get("/me", authentication, getMe);

export default router;
