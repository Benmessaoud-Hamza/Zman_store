import React from "react";
import { Navigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";

export const ProtectedRoute: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const { user } = useAppContext();
  if (!user) return <Navigate to="/auth?mode=login" replace />;
  return <>{children}</>;
};
