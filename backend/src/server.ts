// server.ts — Entry point for the Express application
// Connects to MongoDB and starts the HTTP server

import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

// Route imports
import authRoutes from "./routes/auth.routes";
import taskRoutes from "./routes/task.routes";

// Load environment variables from .env file
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://localhost:27017/taskmanager";

app.use(cors({ origin: process.env.CLIENT_URL || "http://localhost:5173" }));
app.use(express.json()); // Parse incoming JSON requests

// Routes
app.use("/api/auth", authRoutes);   // Register / Login
app.use("/api/tasks", taskRoutes);  // Task CRUD

// Health check 
app.get("/api/health", (_req, res) => {
  res.json({ status: "OK", message: "Task Manager API is running" });
});

//Connect to MongoDB, then start server 
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => console.log(` Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error("MongoDB connection failed:", err.message);
    process.exit(1);
  });

export default app;