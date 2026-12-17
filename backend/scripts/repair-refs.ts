/**
 * Repair legacy / out-of-sync references after schema changes:
 *  - converts old slug / hex strings into real ObjectId refs
 *  - re-syncs ResearchArea.relatedProjects / relatedPublications + counts
 *
 * Safe and idempotent. Run from backend/:  npm run repair:refs
 */
import { connectDB, disconnectDB } from "../src/config/db";
import { missingRequired } from "../src/config/env";
import {
  normalizeLegacyReferences,
  syncResearchAreaLinks,
} from "../src/services/refs";

async function main() {
  const missing = missingRequired();
  if (missing.length) {
    console.error(`✖ Missing env vars: ${missing.join(", ")} — configure backend/.env first.`);
    process.exit(1);
  }

  await connectDB();
  console.log("[repair] normalizing legacy references…");
  await normalizeLegacyReferences();
  console.log("[repair] syncing research-area links and counts…");
  await syncResearchAreaLinks();
  console.log("[repair] done.");
  await disconnectDB();
}

main().catch(async (err) => {
  console.error("[repair] failed:", err);
  await disconnectDB().catch(() => undefined);
  process.exit(1);
});
