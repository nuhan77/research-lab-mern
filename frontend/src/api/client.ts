"use client";

/**
 * Shared HTTP plumbing for the public content API.
 *
 * Mirrors `admin/api/client.ts`: every request goes through one place so that
 * base-URL handling, JSON parsing and error normalisation stay consistent.
 * The public site is read-only, so there is no auth token here.
 */

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
  "/api";

export class ApiRequestError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const headers = new Headers(init.headers);
  const isFormData = typeof FormData !== "undefined" && init.body instanceof FormData;
  if (init.body && !isFormData && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("Accept", "application/json");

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
    throw new ApiRequestError(
      res.status,
      data?.error?.message || res.statusText || "Request failed",
      data?.error?.code,
      data?.error?.details
    );
  }

  return data as T;
}
