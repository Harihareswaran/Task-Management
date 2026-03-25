// middleware/auth.ts — JWT authentication middleware
// Protects routes by verifying the Bearer token

import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extend Express Request to carry the decoded userId
export interface AuthRequest extends Request {
  userId?: string;
}

const authMiddleware = (req: AuthRequest, res: Response, next: NextFunction): void => {
  // Expect header: Authorization: Bearer <token>
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    res.status(401).json({ message: "No token provided. Access denied." });
    return;
  }

  const token = authHeader.split(" ")[1];

  try {
    // Verify and decode the JWT
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "secret") as { userId: string };
    req.userId = decoded.userId; // Attach userId to request
    next();
  } catch {
    res.status(401).json({ message: "Invalid or expired token." });
  }
};

export default authMiddleware;