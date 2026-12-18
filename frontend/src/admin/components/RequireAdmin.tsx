"use client";

import { Navigate, Outlet } from "react-router-dom";
import type { ReactNode } from "react";
import { useAdminAuth } from "../contexts/AdminAuthContext";
import { AdminLoadingScreen } from "./AdminLoader";

/** Guards admin routes: redirects to /admin/login without a token.
 *  Renders `children` if provided, otherwise the outlet. */
export function RequireAdmin({ children }: { children?: ReactNode }) {
  const { token, loading } = useAdminAuth();
  if (loading) return <AdminLoadingScreen />;
  if (!token) return <Navigate to="/admin/login" replace />;
  if (children !== undefined) return <>{children}</>;
  return <Outlet />;
}
