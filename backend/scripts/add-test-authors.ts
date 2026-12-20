/**
 * TESTING AID — assign random lab members as authors to every publication.
 *
 * Rewrites `Publication.authors` with real TeamMember ObjectId refs so the
 * author relationship can be exercised end-to-end (edit/delete a person and
 * watch publications update).
 *
 * Usage from backend/:  npx tsx scripts/add-test-authors.ts
 * Optional:            npx tsx scripts/add-test-authors.ts --min 2 --max 4
 *
 * Idempotent enough for testing: running it again reshuffles the authors.
 */
import { connectDB, disconnectDB } from "../src/config/db";
import { missingRequired } from "../src/config/env";
import { Publication } from "../src/models/Publication";
import { TeamMember } from "../src/models/TeamMember";

function arg(name: string, fallback: number): number {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return fallback;
  const n = Number(process.argv[i + 1]);
  return Number.isFinite(n) ? n : fallback;
}

function pickRandom<T>(items: T[], count: number): T[] {
  const pool = [...items];
  const picked: T[] = [];
  while (picked.length < count && pool.length > 0) {
    const idx = Math.floor(Math.random() * pool.length);
    picked.push(pool.splice(idx, 1)[0]);
  }
  return picked;
}

async function main() {
  const missing = missingRequired();
  if (missing.length) {
    console.error(`✖ Missing env vars: ${missing.join(", ")} — configure backend/.env first.`);
    process.exit(1);
  }

  const min = Math.max(1, arg("min", 2));
  const max = Math.max(min, arg("max", 4));

  await connectDB();
  console.log("[test-authors] connected");

  const people = await TeamMember.find().select("_id name slug").lean();
  if (people.length === 0) {
    console.error("✖ No team members found. Seed people first (npm run seed).");
    await disconnectDB();
    process.exit(1);
  }

  const publications = await Publication.find().select("_id slug title").lean();
  if (publications.length === 0) {
    console.error("✖ No publications found. Seed publications first (npm run seed).");
    await disconnectDB();
    process.exit(1);
  }

  let updated = 0;
  for (const pub of publications) {
    const count = min + Math.floor(Math.random() * (max - min + 1));
    const authors = pickRandom(people, Math.min(count, people.length)).map((p) => p._id);
    await Publication.updateOne({ _id: pub._id }, { $set: { authors } });
    updated++;
    const names = authors
      .map((id) => people.find((p) => String(p._id) === String(id))?.name ?? "?")
      .join(", ");
    console.log(`  ✓ ${pub.slug}: ${names}`);
  }

  console.log(`\n[test-authors] done. ${updated} publication(s) now have ${min}-${max} random authors.`);
  await disconnectDB();
}

main().catch(async (err) => {
  console.error("[test-authors] failed:", err);
  await disconnectDB().catch(() => undefined);
  process.exit(1);
});
