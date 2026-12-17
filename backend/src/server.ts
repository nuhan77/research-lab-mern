import { app } from "./app";
import { env, missingRequired } from "./config/env";
import { connectDB, disconnectDB } from "./config/db";
import { bootstrapAdmin } from "./services/bootstrap.service";
import {
  normalizeLegacyReferences,
  syncResearchAreaLinks,
} from "./services/refs";

async function main() {
  const missing = missingRequired();
  if (missing.length) {
    console.error(
      [
        "",
        "✖ Cannot start the API — missing required environment variables:",
        ...missing.map((m) => `   • ${m}`),
        "",
        "  1. Copy backend/.env.example to backend/.env",
        "  2. Set MONGODB_URI to your MongoDB Atlas connection string",
        "  3. Set JWT_SECRET to a long random string",
        "",
      ].join("\n")
    );
    process.exit(1);
  }

  await connectDB();
  try {
    await normalizeLegacyReferences();
    await syncResearchAreaLinks();
  } catch (err: any) {
    console.warn("[api] reference migration skipped:", err?.message ?? err);
  }
  await bootstrapAdmin();

  const server = app.listen(env.port, () => {
    console.log(`[api] listening on http://localhost:${env.port}/api`);
    console.log(`[api] environment: ${env.nodeEnv}`);
  });

  const shutdown = async (signal: string) => {
    console.log(`\n[api] ${signal} received, shutting down…`);
    server.close(async () => {
      await disconnectDB();
      process.exit(0);
    });
    // Force-exit if connections hang.
    setTimeout(() => process.exit(1), 10_000).unref();
  };

  process.on("SIGINT", () => void shutdown("SIGINT"));
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
}

main().catch((err) => {
  console.error("[api] fatal startup error:", err);
  process.exit(1);
});
