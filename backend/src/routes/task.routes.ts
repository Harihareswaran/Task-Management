// routes/task.routes.ts
// All task routes are protected by authMiddleware
// GET    /api/tasks       — fetch all user tasks
// POST   /api/tasks       — create new task
// PUT    /api/tasks/:id   — update task
// DELETE /api/tasks/:id   — delete task

import { Router } from "express";
import authMiddleware from "../middleware/auth";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/task.controller";

const router = Router();

// Apply auth middleware to ALL task routes
router.use(authMiddleware);

router.get("/", getTasks);
router.post("/", createTask);
router.put("/:id", updateTask);
router.delete("/:id", deleteTask);

export default router;