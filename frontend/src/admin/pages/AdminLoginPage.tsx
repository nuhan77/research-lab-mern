"use client";

import { useEffect, useState } from "react";
import { Route, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ShieldCheck } from "lucide-react";
import { AdminAuthProvider, useAdminAuth } from "../contexts/AdminAuthContext";
import { validateAdminLoginForm, type ValidationErrors } from "../utils/validation";

export function AdminLoginPage() {
  const { login, token } = useAdminAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<ValidationErrors>({});
  const [busy, setBusy] = useState(false);

  // Already signed in? Go straight to the panel.
  useEffect(() => {
    if (token) navigate("/admin", { replace: true });
  }, [token, navigate]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const errors = validateAdminLoginForm(email, password);
    if (Object.keys(errors).length > 0) { setFieldErrors(errors); return; }
    setFieldErrors({});
    setBusy(true);
    try {
      await login(email.trim(), password);
      navigate("/admin", { replace: true });
    } catch {
      setError("Invalid email or password.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg-primary)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-8 shadow-xl"
      >
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[var(--accent-primary)] flex items-center justify-center">
            <ShieldCheck className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="font-serif text-2xl font-medium text-[var(--text-primary)]">
              Smart Lab Admin
            </h1>
            <p className="text-sm text-[var(--text-tertiary)]">
              Sign in to manage the site content.
            </p>
          </div>
        </div>
        <form onSubmit={submit} noValidate className="space-y-4">
          <label className="block">
            <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Email
            </span>
            <input
              type="email"
              value={email}
              onChange={(e) => { setEmail(e.target.value); setFieldErrors((prev) => { const next = { ...prev }; delete next.email; return next; }); }}
              required
              className={`w-full px-3 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] ${fieldErrors.email ? "border-red-500 focus:ring-red-500" : ""}`}
              placeholder="admin@example.com"
            />
            {fieldErrors.email && <p className="mt-1 text-xs text-red-500">{fieldErrors.email}</p>}
          </label>
          <label className="block">
            <span className="block text-sm font-medium text-[var(--text-secondary)] mb-1">
              Password
            </span>
            <input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setFieldErrors((prev) => { const next = { ...prev }; delete next.password; return next; }); }}
              required
              className={`w-full px-3 py-2 rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-primary)] focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)] ${fieldErrors.password ? "border-red-500 focus:ring-red-500" : ""}`}
              placeholder="••••••••"
            />
            {fieldErrors.password && <p className="mt-1 text-xs text-red-500">{fieldErrors.password}</p>}
          </label>
          {error && (
            <p className="text-sm text-red-500" role="alert">
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={busy}
            className="w-full py-2.5 rounded-xl bg-[var(--accent-primary)] text-white font-medium hover:opacity-90 transition disabled:opacity-50"
          >
            {busy ? "Signing in…" : "Sign in"}
          </button>
        </form>
      </motion.div>
    </div>
  );
}

export const AdminLoginRoute = (
  <Route
    path="/admin/login"
    element={
      <AdminAuthProvider>
        <AdminLoginPage />
      </AdminAuthProvider>
    }
  />
);
