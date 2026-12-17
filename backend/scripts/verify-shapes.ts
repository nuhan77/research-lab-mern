/**
 * Verifies that the public API responses match the static frontend data
 * shapes (frontend/src/data/*). Run from backend/:  npx tsx scripts/verify-shapes.ts
 */
import { people } from "../../frontend/src/data/people";
import { projects } from "../../frontend/src/data/projects";
import { publications } from "../../frontend/src/data/publications";
import { news } from "../../frontend/src/data/news";
import researchAreas from "../../frontend/src/data/research-areas.json";
import { labInfo } from "../../frontend/src/data/lab";

const BASE = "http://localhost:5174/api";

type Any = Record<string, any>;

async function get<T>(path: string): Promise<T[]> {
  const res = await fetch(BASE + path);
  if (!res.ok) throw new Error(`${path} -> ${res.status}`);
  return (await res.json()) as T[];
}

function eq(a: unknown, b: unknown): boolean {
  return JSON.stringify(a) === JSON.stringify(b);
}

let failures = 0;

function checkItem(collection: string, staticItem: Any, apiItem: Any) {
  for (const [key, value] of Object.entries(staticItem)) {
    if (!(key in apiItem)) {
      console.log(`FAIL ${collection} "${staticItem.id ?? staticItem.slug}": missing key "${key}"`);
      failures++;
      continue;
    }
    if (!eq(apiItem[key], value)) {
      console.log(
        `FAIL ${collection} "${staticItem.id ?? staticItem.slug}": key "${key}" differs`
      );
      console.log(`  expected: ${JSON.stringify(value).slice(0, 120)}`);
      console.log(`  actual:   ${JSON.stringify(apiItem[key]).slice(0, 120)}`);
      failures++;
    }
  }
}

async function verifyCollection(
  collection: string,
  staticItems: Any[],
  apiItems: Any[]
) {
  if (staticItems.length !== apiItems.length) {
    console.log(`FAIL ${collection}: count ${apiItems.length} != ${staticItems.length}`);
    failures++;
  }
  const byId = new Map(apiItems.map((a) => [String(a.id ?? a.slug), a]));
  for (const item of staticItems) {
    const apiItem = byId.get(String(item.id ?? item.slug));
    if (!apiItem) {
      console.log(`FAIL ${collection}: no API item for id "${item.id ?? item.slug}"`);
      failures++;
      continue;
    }
    checkItem(collection, item, apiItem);
  }
}

async function main() {
  // People
  const peopleApi = await get("/people");
  await verifyCollection("people", people as Any[], peopleApi);

  // Projects
  const projectsApi = await get("/projects");
  await verifyCollection("projects", projects as Any[], projectsApi);

  // Publications
  const pubsApi = await get("/publications");
  await verifyCollection("publications", publications as Any[], pubsApi);

  // News
  const newsApi = await get("/news");
  await verifyCollection("news", news as Any[], newsApi);

  // Research areas (json import)
  const areasApi = await get("/research-areas");
  await verifyCollection("research-areas", (researchAreas as Any[]) ?? [], areasApi);

  // Settings / about / home (from labInfo)
  const sRes = await fetch(BASE + "/settings");
  const s = await sRes.json();
  for (const key of [
    "name", "university", "department", "pi", "location", "established",
    "email", "phone", "address", "website", "stats", "affiliations",
    "socialLinks", "disclaimer", "logoUrl", "faviconUrl", "ogImage",
    "metaTitle", "metaDescription",
  ]) {
    if (key in labInfo ? !eq(s[key], labInfo[key]) : !(key in s)) {
      console.log(`FAIL settings: key "${key}" missing or differs`);
      failures++;
    }
  }

  const aRes = await fetch(BASE + "/about");
  const about = await aRes.json();
  for (const key of ["mission", "vision", "philosophy", "history"]) {
    if (!eq(about[key], (labInfo as Any)[key])) {
      console.log(`FAIL about: key "${key}" differs`);
      failures++;
    }
  }

  const hRes = await fetch(BASE + "/home");
  const home = await hRes.json();
  for (const key of [
    "heroTitle", "heroSubtitle", "heroDescription", "heroImage", "videoUrl",
    "featuredResearchAreas", "featuredProjects", "featuredPublications",
    "latestNews", "calloutTitle", "calloutDescription", "calloutButtonLabel",
    "calloutButtonLink",
  ]) {
    if (!(key in home)) {
      console.log(`FAIL home: missing key "${key}"`);
      failures++;
    }
  }

  console.log(failures === 0 ? "ALL SHAPE CHECKS PASSED" : `${failures} FAILURES`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
