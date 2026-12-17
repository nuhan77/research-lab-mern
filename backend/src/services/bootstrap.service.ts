import { env } from "../config/env";
import { Admin } from "../models/Admin";
import { createAdmin } from "./auth.service";

/**
 * On boot, optionally create the first admin from env vars
 * (DEFAULT_ADMIN_NAME / DEFAULT_ADMIN_EMAIL / DEFAULT_ADMIN_PASSWORD)
 * when the admin collection is empty. Never registers public admins.
 */
export async function bootstrapAdmin(): Promise<void> {
  if (!env.defaultAdmin) return;

  const count = await Admin.countDocuments();
  if (count > 0) return;

  await createAdmin({
    name: env.defaultAdmin.name,
    email: env.defaultAdmin.email,
    password: env.defaultAdmin.password,
    role: "superadmin",
  });
  console.log(`[auth] bootstrap superadmin created for ${env.defaultAdmin.email}`);
}
