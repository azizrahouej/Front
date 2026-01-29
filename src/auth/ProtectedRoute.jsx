import React from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "./AuthContext";

export default function ProtectedRoute({ children }) {
  const { user, accessToken } = useAuth();
  if (!user) return <Navigate to="/login" replace />;
  if (!accessToken) return <Navigate to="/select-company" replace />;
  return children;
}
