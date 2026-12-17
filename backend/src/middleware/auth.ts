import type { NextFunction, Request, Response } from "express";
import { verifyToken } from "../services/auth.service";
import { Admin } from "../models/Admin";
import { ApiError } from "../utils/errors";

function extractToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (header && header.startsWith("Bearer ")) return header.slice(7);
  // Allow a query-string token so the admin UI's <img> / <a> can fetch
  // single docs without a custom header, if ever needed.
  const q = req.query.token;
  if (typeof q === "string" && q) return q;
  return null;
}

/**
 * Authenticate a bearer JWT and attach the admin to req.user.
 * All /admin write routes sit behind this.
 */
export async function requireAuth(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const token = extractToken(req);
    if (!token) throw ApiError.unauthorized("Authentication required");

    let payload;
    try {
      payload = verifyToken(token);
    } catch {
      throw ApiError.unauthorized("Invalid or expired token");
    }

    const admin = await Admin.findById(payload.sub).select("+passwordHash");
    if (!admin || !admin.isActive) {
      throw ApiError.unauthorized("Account not found or inactive");
    }

    req.user = { ...payload, passwordHash: admin.passwordHash };
    next();
  } catch (err) {
    next(err);
  }
}

/** Restrict a route to a specific role (used for admin management). */
export function requireRole(role: "superadmin" | "admin") {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) return next(ApiError.unauthorized());
    if (role === "superadmin" && req.user.role !== "superadmin") {
      return next(ApiError.forbidden("Superadmin role required"));
    }
    next();
  };
}
