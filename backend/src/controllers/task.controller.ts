// controllers/task.controller.ts
// Full CRUD operations for tasks
// All operations are scoped to the authenticated user

import { Response } from "express";
import Task from "../model/Task";
import { AuthRequest } from "../middleware/auth";

//─GET /api/tasks — Get all tasks for logged-in user
export const getTasks = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { status, priority, sort } = req.query;

    // Build dynamic filter — always scope to current user
    const filter: Record<string, unknown> = { userId: req.userId };
    if (status) filter.status = status;
    if (priority) filter.priority = priority;

    // Sort by createdAt desc by default, or by dueDate
    const sortOption = sort === "dueDate" ? { dueDate: 1 } : { createdAt: -1 };

    const tasks = await Task.find(filter);
    res.json(tasks);
  } catch {
    res.status(500).json({ message: "Failed to fetch tasks." });
  }
};

// POST /api/tasks — Create a new task 
export const createTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { title, description, status, priority, dueDate } = req.body;

    const task = await Task.create({
      title,
      description,
      status,
      priority,
      dueDate,
      userId: req.userId, // Assign to current user
    });

    res.status(201).json(task);
  } catch (err) {
    res.status(500).json({ message: "Failed to create task." });
  }
};

//PUT /api/tasks/:id — Update an existing task 
export const updateTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Find task AND verify it belongs to this user
    const task = await Task.findOne({ _id: id, userId: req.userId });
    if (!task) {
      res.status(404).json({ message: "Task not found." });
      return;
    }

    // Update only the fields provided
    const updated = await Task.findByIdAndUpdate(id, req.body, {
      new: true,        // Return updated document
      runValidators: true,
    });

    res.json(updated);
  } catch {
    res.status(500).json({ message: "Failed to update task." });
  }
};

// DELETE /api/tasks/:id — Delete a task
export const deleteTask = async (req: AuthRequest, res: Response): Promise<void> => {
  try {
    const { id } = req.params;

    // Ensure task belongs to current user before deleting
    const task = await Task.findOneAndDelete({ _id: id, userId: req.userId });
    if (!task) {
      res.status(404).json({ message: "Task not found." });
      return;
    }

    res.json({ message: "Task deleted successfully." });
  } catch {
    res.status(500).json({ message: "Failed to delete task." });
  }
};