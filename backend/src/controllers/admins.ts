import type { Request, Response } from "express";
import { Admin } from "../models/Admin";
import { ApiError, asyncHandler } from "../utils/errors";
import { hashPassword } from "../services/auth.service";

/**
 * Shared update logic for PATCH /api/admin/admins/:id (and the auth
 * wrapper route). Rules:
 *  - superadmin: can update any admin's name/role/isActive/password
 *  - admin: can update only their own name/password
 *  - the last active superadmin cannot be demoted or deactivated
 */
export const adminUpdate = asyncHandler(async (req: Request, res: Response) => {
  const id = req.params.id;
  const target = await Admin.findById(id);
  if (!target) throw ApiError.notFound("Admin not found");

  const isSelf = target._id.toString() === req.user!.sub;
  const isSuper = req.user!.role === "superadmin";

  const { name, role, isActive, password } = req.body;

  if (!isSuper && !isSelf) {
    throw ApiError.forbidden("You can only update your own account");
  }

  // Only a superadmin may change role or active state.
  const touchesPrivileged = role !== undefined || isActive !== undefined;
  if (touchesPrivileged && !isSuper) {
    throw ApiError.forbidden("Superadmin role required");
  }

  if (touchesPrivileged && target.role === "superadmin") {
    const willLoseSuper =
      (role !== undefined && role !== "superadmin") ||
      (isActive === false);
    if (willLoseSuper) {
      const supers = await Admin.countDocuments({
        role: "superadmin",
        isActive: true,
        _id: { $ne: target._id },
      });
      if (supers === 0) {
        throw ApiError.badRequest(
          "At least one active superadmin must remain",
          "last_superadmin"
        );
      }
    }
  }

  if (name !== undefined) target.name = name;
  if (role !== undefined) target.role = role;
  if (isActive !== undefined) target.isActive = isActive;
  if (password !== undefined) target.passwordHash = await hashPassword(password);

  await target.save();

  res.json({
    id: String(target._id),
    name: target.name,
    email: target.email,
    role: target.role,
    isActive: target.isActive,
  });
});
