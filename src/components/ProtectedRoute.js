"use client";

import { useAuth } from "../contexts/AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, loading } = useAuth();

  // Always render children regardless of authentication status
  return <>{children}</>;
}
