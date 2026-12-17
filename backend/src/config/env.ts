import dotenv from "dotenv";

dotenv.config();

function int(value: string | undefined, fallback: number): number {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export interface CloudinaryEnv {
  cloudName: string;
  apiKey: string;
  apiSecret: string;
  projectFolder: string;
}

export interface Env {
  port: number;
  nodeEnv: "development" | "production" | "test";
  mongodbUri: string | undefined;
  jwtSecret: string;
  jwtExpiresIn: string;
  corsOrigins: string[];
  defaultAdmin: { name: string; email: string; password: string } | null;
  cloudinary: CloudinaryEnv;
}

export const env: Env = {
  port: int(process.env.PORT, 5174),
  nodeEnv: (process.env.NODE_ENV as Env["nodeEnv"]) || "development",
  mongodbUri: process.env.MONGODB_URI || undefined,
  jwtSecret: process.env.JWT_SECRET || "",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "12h",
  corsOrigins: (process.env.CORS_ORIGINS || "http://localhost:5173")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  defaultAdmin:
    process.env.DEFAULT_ADMIN_EMAIL && process.env.DEFAULT_ADMIN_PASSWORD
      ? {
          name: process.env.DEFAULT_ADMIN_NAME || "Site Administrator",
          email: process.env.DEFAULT_ADMIN_EMAIL,
          password: process.env.DEFAULT_ADMIN_PASSWORD,
        }
      : null,
  cloudinary: {
    cloudName: process.env.CLOUDINARY_CLOUD_NAME || "",
    apiKey: process.env.CLOUDINARY_API_KEY || "",
    apiSecret: process.env.CLOUDINARY_API_SECRET || "",
    projectFolder: process.env.CLOUDINARY_PROJECT_FOLDER || "research-lab",
  },
};

/**
 * Variables that must be present before the server may start.
 * Mongo connection is strictly via MONGODB_URI — never hardcoded.
 */
export function missingRequired(): string[] {
  const missing: string[] = [];
  if (!env.mongodbUri) missing.push("MONGODB_URI");
  if (!env.jwtSecret || env.jwtSecret === "change-me-to-a-long-random-string") {
    missing.push("JWT_SECRET");
  }
  return missing;
}
