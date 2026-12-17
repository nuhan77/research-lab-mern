/**
 * Create an admin account (no public registration exists).
 *
 * Usage (from backend/):
 *   npm run create-admin -- --email admin@example.com --password "s3cret-pass" --name "Lab Admin"
 *   npm run create-admin -- --email admin@example.com --password "s3cret-pass" --name "Lab Admin" --role superadmin
 *
 * The password is hashed with bcrypt before it is stored.
 */
import { connectDB, disconnectDB } from "../src/config/db";
import { missingRequired } from "../src/config/env";
import { Admin } from "../src/models/Admin";
import { createAdmin } from "../src/services/auth.service";

function readArgs(argv: string[]): Record<string, string> {
  const out: Record<string, string> = {};
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (!arg.startsWith("--")) continue;
    const [key, inline] = arg.slice(2).split("=");
    if (inline !== undefined) out[key] = inline;
    else if (argv[i + 1] && !argv[i + 1].startsWith("--")) out[key] = argv[++i];
    else out[key] = "true";
  }
  return out;
}

function usage(): never {
  console.error(
    [
      "",
      "Create a CMS admin:",
      '  npm run create-admin -- --email you@example.com --password "long-password" --name "Your Name" [--role superadmin]',
      "",
    ].join("\n")
  );
  process.exit(1);
}

async function main() {
  const args = readArgs(process.argv.slice(2));
  const email = args.email || process.env.DEFAULT_ADMIN_EMAIL;
  const password = args.password || process.env.DEFAULT_ADMIN_PASSWORD;
  const name = args.name || process.env.DEFAULT_ADMIN_NAME || "Site Administrator";
  const role = (args.role === "superadmin" ? "superadmin" : "admin") as "superadmin" | "admin";

  if (!email || !password) usage();
  if (password.length < 8) {
    console.error("✖ Password must be at least 8 characters.");
    process.exit(1);
  }

  const missing = missingRequired();
  if (missing.length) {
    console.error(`✖ Missing env vars: ${missing.join(", ")} — configure backend/.env first.`);
    process.exit(1);
  }

  await connectDB();

  const exists = await Admin.findOne({ email: email.toLowerCase() });
  if (exists) {
    console.error(`✖ An admin with ${email} already exists.`);
    await disconnectDB();
    process.exit(1);
  }

  const admin = await createAdmin({ name, email, password, role });
  console.log(`✔ Admin created: ${admin.email} (${admin.role})`);
  console.log("  You can now sign in at /admin on the website.");

  await disconnectDB();
}

main().catch(async (err) => {
  console.error("[create-admin] failed:", err.message || err);
  await disconnectDB().catch(() => undefined);
  process.exit(1);
});
