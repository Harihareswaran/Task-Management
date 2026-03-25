// hooks/useTasks.ts — Task CRUD operations hook
// Manages task state and all API calls

import { useState, useEffect } from "react";
import api from "../api/axios";
import { Task, TaskFormData } from "../types";

export const useTasks = () => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  //Load all tasks on mount
  useEffect(() => {
    fetchTasks();
  }, []);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const { data } = await api.get<Task[]>("/tasks");
      setTasks(data);
    } catch {
      setError("Failed to load tasks.");
    } finally {
      setLoading(false);
    }
  };

  // Create a new task 
  const createTask = async (formData: TaskFormData) => {
    const { data } = await api.post<Task>("/tasks", formData);
    setTasks((prev) => [data, ...prev]); // Prepend to list
  };

  //Update an existing task
  const updateTask = async (id: string, formData: Partial<TaskFormData>) => {
    const { data } = await api.put<Task>(`/tasks/${id}`, formData);
    setTasks((prev) => prev.map((t) => (t._id === id ? data : t)));
  };

  // Delete a task
  const deleteTask = async (id: string) => {
    await api.delete(`/tasks/${id}`);
    setTasks((prev) => prev.filter((t) => t._id !== id));
  };

  return { tasks, loading, error, createTask, updateTask, deleteTask, refetch: fetchTasks };
};