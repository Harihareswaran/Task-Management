// hooks/useAuth.tsx — Auth Context + Hook
// Provides login, register, logout and current user globally

import { createContext, useContext, useState, ReactNode } from "react";
import api from "../api/axios";
import { User, AuthResponse } from "../types";

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
}

// Create context with a default placeholder
const AuthContext = createContext<AuthContextType>({} as AuthContextType);

// AuthProvider wraps the whole app
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  // Initialize user from localStorage so they stay logged in on refresh
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("user");
    return stored ? JSON.parse(stored) : null;
  });

  // Save token + user to state and localStorage
  const saveAuth = (data: AuthResponse) => {
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
    setUser(data.user);
  };

  const login = async (email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/auth/login", { email, password });
    saveAuth(data);
  };

  const register = async (name: string, email: string, password: string) => {
    const { data } = await api.post<AuthResponse>("/auth/register", { name, email, password });
    saveAuth(data);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook for easy access anywhere in the app
export const useAuth = () => useContext(AuthContext);