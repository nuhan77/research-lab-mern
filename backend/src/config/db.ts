import mongoose from "mongoose";
import { env } from "../config/env";

let cached: ReturnType<typeof mongoose.connect> | null = null;

/**
 * Connect to MongoDB using ONLY the MONGODB_URI environment variable.
 * There is no hardcoded connection string anywhere in the codebase.
 */
export async function connectDB(): Promise<typeof mongoose> {
  if (!env.mongodbUri) {
    throw new Error(
      "MONGODB_URI is not set. Configure it in backend/.env (copy from .env.example)."
    );
  }

  mongoose.set("strictQuery", true);

  if (cached) return cached;

  cached = mongoose.connect(env.mongodbUri, {
    autoIndex: env.nodeEnv !== "production",
  });

  cached.then(
    () => {
      console.log("[db] connected to MongoDB");
    },
    (err) => {
      console.error("[db] connection failed:", err.message);
    }
  );

  mongoose.connection.on("disconnected", () => {
    console.warn("[db] disconnected");
  });

  return cached;
}

export function disconnectDB(): Promise<void> {
  return mongoose.disconnect();
}
