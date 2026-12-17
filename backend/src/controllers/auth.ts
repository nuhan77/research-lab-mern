import type { Request, Response } from "express";
import { Admin } from "../models/Admin";
import {
  createAdmin as createAdminAccount,
  signToken,
  verifyPassword,
} from "../services/auth.service";
import { ApiError, asyncHandler } from "../utils/errors";
import { validate } from "../middleware/validate";
import {
  adminCreateBody,
  adminUpdateBody,
  loginSchema,
} from "../validation/schemas";
import { requireAuth, requireRole } from "../middleware/auth";
import { adminUpdate } from "./admins";

// ── Public auth endpoints ────────────────────────────────

/** POST /api/auth/login — email + password, returns a signed JWT. */
export const login = [
  validate({ body: loginSchema }),
  asyncHandler(async (req: Request, res: Response) => {
    const { email, password } = req.body;
    const admin = await Admin.findOne({ email: email.toLowerCase() }).select(
      "+passwordHash"
    );
    if (!admin) throw ApiError.unauthorized("Invalid email or password");
    if (!admin.isActive) throw ApiError.forbidden("This account is disabled");

    const ok = await verifyPassword(password, admin.passwordHash);
    if (!ok) throw ApiError.unauthorized("Invalid email or password");

    admin.lastLoginAt = new Date();
    await admin.save();

    const token = signToken({
      sub: String(admin._id),
      role: admin.role,
      email: admin.email,
    });

    res.json({
      token,
      admin: {
        id: String(admin._id),
        name: admin.name,
        email: admin.email,
        role: admin.role,
      },
    });
  }),
];

/** POST /api/auth/logout — client discards its token; server is stateless. */
export const logout = asyncHandler(async (_req: Request, res: Response) => {
  res.json({ ok: true });
});

// ── Protected self endpoints ─────────────────────────────

/** GET /api/admin/me (full profile). */
export const meFull = [
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const admin = await Admin.findById(req.user!.sub);
    if (!admin) throw ApiError.unauthorized("Account no longer exists");
    res.json({
      id: String(admin._id),
      name: admin.name,
      email: admin.email,
      role: admin.role,
      isActive: admin.isActive,
      lastLoginAt: admin.lastLoginAt,
    });
  }),
];

// ── Admin management (superadmin) ────────────────────────

export const listAdmins = [
  requireAuth,
  requireRole("superadmin"),
  asyncHandler(async (_req: Request, res: Response) => {
    const admins = await Admin.find().sort({ createdAt: 1 });
    res.json(
      admins.map((a) => ({
        id: String(a._id),
        name: a.name,
        email: a.email,
        role: a.role,
        isActive: a.isActive,
        lastLoginAt: a.lastLoginAt,
        createdAt: a.createdAt,
      }))
    );
  }),
];

export const createAdminHandler = [
  requireAuth,
  requireRole("superadmin"),
  validate({ body: adminCreateBody }),
  asyncHandler(async (req: Request, res: Response) => {
    const admin = await createAdminAccount(req.body);
    res.status(201).json({
      id: String(admin._id),
      name: admin.name,
      email: admin.email,
      role: admin.role,
    });
  }),
];

export const updateAdmin = [
  requireAuth,
  validate({ body: adminUpdateBody }),
  adminUpdate,
];

/** A superadmin may remove any admin; a plain admin may remove themselves.
 *  The last active superadmin can never be deleted. */
export const deleteAdmin = [
  requireAuth,
  asyncHandler(async (req: Request, res: Response) => {
    const target = await Admin.findById(req.params.id);
    if (!target) throw ApiError.notFound("Admin not found");

    const isSelf = target._id.toString() === req.user!.sub;
    if (req.user!.role !== "superadmin" && !isSelf) {
      throw ApiError.forbidden("Superadmin role required");
    }
    if (target.role === "superadmin") {
      const remaining = await Admin.countDocuments({
        role: "superadmin",
        isActive: true,
        _id: { $ne: target._id },
      });
      if (remaining === 0) {
        throw ApiError.badRequest(
          "Cannot delete the last active superadmin",
          "last_superadmin"
        );
      }
    }
    await target.deleteOne();
    res.status(204).end();
  }),
];
