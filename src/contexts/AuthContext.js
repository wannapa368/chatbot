"use client";

import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Automatically set a default user to simulate logged-in state
  const [user, setUser] = useState({ id: 1, name: "User", email: "guest@example.com" });
  const [loading, setLoading] = useState(false);

  // Removed the useEffect that checked for stored user data

  // Simplified login function that just sets the user
  const login = (userData) => {
    setUser(userData);
  };

  // Logout function that resets to guest user
  const logout = () => {
    setUser({ id: 1, name: "User", email: "guest@example.com" });
  };

  const value = {
    user,
    login,
    logout,
    loading
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}