// routes/auth.routes.ts
// POST /api/auth/register — create account
// POST /api/auth/login    — sign in

import { Router } from "express";
import { body } from "express-validator";
import { register, login } from "../controllers/auth.controller";

const router = Router();

// Validation rules for register
router.post(
  "/register",
  [
    body("name").trim().notEmpty().withMessage("Name is required"),
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").isLength({ min: 6 }).withMessage("Password must be 6+ characters"),
  ],
  register
);

// Validation rules for login
router.post(
  "/login",
  [
    body("email").isEmail().withMessage("Valid email is required"),
    body("password").notEmpty().withMessage("Password is required"),
  ],
  login
);

export default router;