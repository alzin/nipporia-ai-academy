import React from "react";
import { Navigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { RootState } from "../../store/store";
import { StartupShell } from "./StartupShell";

interface ProtectedRouteProps {
  children: React.ReactElement;
  requiredRole?: string;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
}) => {
  const location = useLocation();
  const { isAuthenticated, user, authChecking } = useSelector(
    (state: RootState) => state.auth
  );

  if (authChecking) {
    return <StartupShell />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />;
  }

  if (requiredRole && user?.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return <>{children}</>;
};

export const GuestAllowedRoute: React.FC<{ children: React.ReactElement }> = ({
  children,
}) => {
  const authChecking = useSelector((state: RootState) => state.auth.authChecking);

  if (authChecking) {
    return <StartupShell />;
  }

  return <>{children}</>;
};
