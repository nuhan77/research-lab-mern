"use client";

import { ApiRequestError } from "@/lib/api";

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
  "/api";

const TOKEN_KEY = "nexus-admin-token";

export const adminToken = {
  get(): string | null {
    try {
      return localStorage.getItem(TOKEN_KEY);
    } catch {
      return null;
    }
  },
  set(token: string): void {
    localStorage.setItem(TOKEN_KEY, token);
  },
  clear(): void {
    localStorage.removeItem(TOKEN_KEY);
  },
};

/** Fired when an authenticated request comes back 401. */
export const UNAUTHORIZED_EVENT = "admin:unauthorized";

export async function request<T>(
  path: string,
  init: RequestInit = {},
  token: string | null = null
): Promise<T> {
  const headers = new Headers(init.headers);
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  if (init.body && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("Accept", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  } catch {
    throw new ApiRequestError(
      0,
      "Cannot reach the API server. Make sure the backend is running.",
      "network_error"
    );
  }

  if (res.status === 204) return undefined as T;

  const text = await res.text();
  let data: any = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    if (token && res.status === 401) {
      adminToken.clear();
      window.dispatchEvent(new Event(UNAUTHORIZED_EVENT));
    }
    throw new ApiRequestError(
      res.status,
      data?.error?.message || res.statusText || "Request failed",
      data?.error?.code,
      data?.error?.details
    );
  }

  return data as T;
}

export function adminRequest<T>(path: string, init: RequestInit = {}): Promise<T> {
  return request<T>(`/admin${path}`, init, adminToken.get());
}
