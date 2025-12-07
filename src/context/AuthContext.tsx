"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  bio?: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string) => void;
  logout: () => void;
  register: (email: string, name: string) => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const router = useRouter();

  useEffect(() => {
    // Check local storage for existing session
    const storedUser = localStorage.getItem("dreamers_user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string) => {
    // Mock login
    const mockUser: User = {
      id: "1",
      name: "剪纸艺术家",
      email: email,
      avatar: "/images/testi_1.png",
      bio: "热爱中国传统文化，专注于窗花创作。",
    };
    setUser(mockUser);
    localStorage.setItem("dreamers_user", JSON.stringify(mockUser));
    router.push("/profile");
  };

  const register = (email: string, name: string) => {
    // Mock register
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: name,
      email: email,
      avatar: "/images/testi_2.png", // Default avatar
      bio: "新晋剪纸爱好者",
    };
    setUser(mockUser);
    localStorage.setItem("dreamers_user", JSON.stringify(mockUser));
    router.push("/profile");
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("dreamers_user");
    router.push("/login");
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      localStorage.setItem("dreamers_user", JSON.stringify(updatedUser));
    }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, logout, register, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}
