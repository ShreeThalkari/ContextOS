
import express from "express";
import { z } from "zod";

import {
    register,
    login,
    me,
} from "../controller/authController.js";

import { validate } from "../middleware/validate.js";
import { requireAuth } from "../middleware/authMiddleware.js";

const router = express.Router();

const registerSchema = z.object({
    name: z.string().trim().min(2).max(50),
    email: z.string().trim().email(),
    password: z.string().min(8).max(72),
});

const loginSchema = z.object({
    email: z.string().trim().email(),
    password: z.string().min(1),
});

router.post("/register", validate(registerSchema), register);

router.post("/login", validate(loginSchema), login);

router.get("/me", requireAuth, me);

export default router;
