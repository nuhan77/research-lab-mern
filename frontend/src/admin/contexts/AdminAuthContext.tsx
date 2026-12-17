"use client";

/**
 * Admin authentication: the JWT lives in localStorage (key
 * "nexus-admin-token", set by the API client). This provider loads it,
 * refreshes the current user, and clears state on 401.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { adminToken, UNAUTHORIZED_EVENT } from "../api/client";
import { adminApi, type AdminUser } from "../api/adminApi";

export type { AdminUser } from "../api/adminApi";

interface AdminAuthState {
  token: string | null;
  user: AdminUser | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthState | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => adminToken.get());
  const [user, setUser] = useState<AdminUser | null>(null);
  const [loading, setLoading] = useState<boolean>(token !== null);

  useEffect(() => {
    const onUnauthorized = () => {
      adminToken.clear();
      setToken(null);
      setUser(null);
    };
    window.addEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
    return () => window.removeEventListener(UNAUTHORIZED_EVENT, onUnauthorized);
  }, []);

  useEffect(() => {
    if (!token) {
      setLoading(false);
      return;
    }
    let active = true;
    setLoading(true);
    adminApi
      .me()
      .then((u) => {
        if (active) setUser(u);
      })
      .catch(() => {
        /* token invalid; stay logged out */
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [token]);

  const login = useCallback(async (email: string, password: string) => {
    const res = await adminApi.login(email, password);
    adminToken.set(res.token);
    setToken(res.token);
    setUser(res.admin);
  }, []);

  const logout = useCallback(() => {
    adminToken.clear();
    setToken(null);
    setUser(null);
  }, []);

  const value = useMemo(
    () => ({ token, user, loading, login, logout }),
    [token, user, loading, login, logout]
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth(): AdminAuthState {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
