"use client";

import { Navigate } from "react-router-dom";
import { useAdminAuth } from "../contexts/AdminAuthContext";
import {
  AdminContentProvider,
  useAdminContent,
} from "../contexts/AdminContentContext";
import { AdminLayout } from "./AdminLayout";
import { AdminLoadingScreen } from "./AdminLoader";

/**
 * Single admin bootstrap gate. One loader instance stays mounted across both
 * the session check and the initial content fetch, so the loading screen
 * appears once and its animation never restarts.
 */
export function AdminGate() {
  const { token, loading: authLoading } = useAdminAuth();
  const { loading: contentLoading } = useAdminContent();

  if (authLoading || (token && contentLoading)) return <AdminLoadingScreen />;
  if (!token) return <Navigate to="/admin/login" replace />;
  return <AdminLayout />;
}

/** Providers + gate for the authenticated admin panel. */
export function AdminPanel() {
  const { token, loading: authLoading } = useAdminAuth();

  return (
    <AdminContentProvider enabled={!authLoading && !!token}>
      <AdminGate />
    </AdminContentProvider>
  );
}
