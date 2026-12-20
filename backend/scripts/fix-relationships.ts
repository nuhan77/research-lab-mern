/**
 * Sync the database to match the static frontend data exactly.
 * Updates ALL fields (text, relationships, counts) so that
 * verify-shapes.ts reports zero failures.
 *
 * Run from backend/:  npx tsx scripts/fix-relationships.ts
 */
import { Types } from "mongoose";
import { connectDB, disconnectDB } from "../src/config/db";
import { missingRequired } from "../src/config/env";

import { TeamMember } from "../src/models/TeamMember";
import { Project } from "../src/models/Project";
import { Publication } from "../src/models/Publication";
import { ResearchArea } from "../src/models/ResearchArea";
import { About } from "../src/models/About";
import { SiteSettings } from "../src/models/SiteSettings";
import {
  normalizeLegacyReferences,
  syncResearchAreaLinks,
} from "../src/services/refs";

import { projects } from "../../frontend/src/data/projects";
import { publications } from "../../frontend/src/data/publications";
import { people } from "../../frontend/src/data/people";
import { labInfo } from "../../frontend/src/data/lab";
import researchAreas from "../../frontend/src/data/research-areas.json";

type Any = Record<string, any>;

async function main() {
  const missing = missingRequired();
  if (missing.length) {
    console.error(`✖ Missing env vars: ${missing.join(", ")} — configure backend/.env first.`);
    process.exit(1);
  }

  await connectDB();
  console.log("[sync] connected…");

  // ── Build slug → ObjectId maps ──────────────────────────
  const personDocs = await TeamMember.find().select("_id slug name");
  const personIdBySlug = new Map(personDocs.map((d) => [d.slug, d._id]));
  const personIdByName = new Map(personDocs.map((d) => [d.name, d._id]));

  const pubDocs = await Publication.find().select("_id slug");
  const pubIdBySlug = new Map(pubDocs.map((d) => [d.slug, d._id]));

  const projDocs = await Project.find().select("_id slug");
  const projIdBySlug = new Map(projDocs.map((d) => [d.slug, d._id]));

  const areaDocs = await ResearchArea.find().select("_id slug");
  const areaIdBySlug = new Map(areaDocs.map((d) => [d.slug, d._id]));

  // ── 1) Sync publications (full field update) ───────────
  for (const pub of publications as Any[]) {
    // Convert legacy author name strings to TeamMember ObjectId refs.
    let authorRefs: Types.ObjectId[] = [];
    if (Array.isArray(pub.authors)) {
      for (const name of pub.authors) {
        const oid = personIdByName.get(name);
        if (oid) authorRefs.push(oid);
      }
    }
    await Publication.updateOne(
      { slug: pub.id },
      {
        $set: {
          title: pub.title ?? "",
          authors: authorRefs,
          journal: pub.journal ?? "",
          year: pub.year,
          type: pub.type ?? "Journal Article",
          volume: pub.volume ?? "",
          issue: pub.issue ?? "",
          pages: pub.pages ?? "",
          doi: pub.doi ?? "",
          abstract: pub.abstract ?? "",
          keywords: pub.keywords ?? [],
          pdfAvailable: pub.pdfAvailable ?? false,
          featured: pub.featured ?? false,
          researchArea: pub.researchArea ? areaIdBySlug.get(pub.researchArea) ?? null : null,
          projectId: pub.projectId ? projIdBySlug.get(pub.projectId) ?? null : null,
        },
      }
    );
  }
  console.log(`[sync] updated ${publications.length} publications`);

  // ── 2) Sync projects (full field update) ───────────────
  for (const p of projects as Any[]) {
    const supervisorId = p.supervisor ? personIdByName.get(p.supervisor) : undefined;
    const teamIds = (p.teamMembers ?? [])
      .map((s: string) => personIdBySlug.get(s))
      .filter(Boolean);
    const pubIds = (p.publications ?? [])
      .map((s: string) => pubIdBySlug.get(s))
      .filter(Boolean);

    await Project.updateOne(
      { slug: p.id },
      {
        $set: {
          title: p.title ?? "",
          shortDescription: p.shortDescription ?? "",
          description: p.description ?? "",
          category: p.category ?? "",
          researchArea: p.researchArea ? areaIdBySlug.get(p.researchArea) ?? null : null,
          status: p.status ?? "Ongoing",
          startDate: new Date(p.startDate),
          ...(p.endDate ? { endDate: new Date(p.endDate) } : {}),
          ...(supervisorId ? { supervisor: supervisorId } : {}),
          teamMembers: teamIds,
          objectives: p.objectives ?? [],
          technologies: p.technologies ?? [],
          outcomes: p.outcomes ?? [],
          funding: p.funding ?? "",
          fundingAmount: p.fundingAmount ?? "",
          publications: pubIds,
          featured: p.featured ?? false,
        },
      }
    );
  }
  console.log(`[sync] updated ${projects.length} projects`);

  // ── 2b) Sync people (full field update) ──────────────────
  for (const p of people as Any[]) {
    const supervisedIds = (p.supervisedStudents ?? [])
      .map((s: string) => personIdBySlug.get(s))
      .filter(Boolean);

    await TeamMember.updateOne(
      { slug: p.id },
      {
        $set: {
          name: p.name ?? "",
          position: p.position ?? "",
          category: p.category ?? "",
          email: p.email ?? "",
          phone: p.phone ?? "",
          office: p.office ?? "",
          biography: p.biography ?? "",
          researchInterests: p.researchInterests ?? [],
          education: p.education ?? [],
          experience: p.experience ?? [],
          awards: p.awards ?? [],
          googleScholar: p.googleScholar ?? "",
          orcid: p.orcid ?? "",
          researchGate: p.researchGate ?? "",
          linkedin: p.linkedin ?? "",
          github: p.github ?? "",
          website: p.website ?? "",
          image: p.image ?? "",
          joinedDate: p.joinedDate ? new Date(p.joinedDate) : new Date(),
          isActive: p.isActive ?? true,
          isAlumni: p.isAlumni ?? false,
          featured: p.featured ?? false,
          supervisedStudents: supervisedIds,
        },
      }
    );
  }
  console.log(`[sync] updated ${people.length} people`);

  // ── 3) Sync research areas (full field update) ─────────
  for (const a of researchAreas as Any[]) {
    const relatedPubIds = (a.relatedPublications ?? [])
      .map((s: string) => pubIdBySlug.get(s))
      .filter(Boolean);
    const relatedProjIds = (a.relatedProjects ?? [])
      .map((s: string) => projIdBySlug.get(s))
      .filter(Boolean);
    const teamIds = (a.teamMembers ?? [])
      .map((s: string) => personIdBySlug.get(s))
      .filter(Boolean);

    await ResearchArea.updateOne(
      { slug: a.id },
      {
        $set: {
          name: a.name ?? "",
          svg: a.svg ?? "",
          shortDescription: a.shortDescription ?? "",
          keywords: a.keywords ?? [],
          description: a.description ?? "",
          researchObjectives: a.researchObjectives ?? [],
          problemsAddressed: a.problemsAddressed ?? [],
          relatedPublications: relatedPubIds,
          publicationsCount: a.publicationsCount ?? relatedPubIds.length,
          publicationsReference: a.publicationsReference ?? "/publications",
          relatedProjects: relatedProjIds,
          projectsCount: a.projectsCount ?? relatedProjIds.length,
          projectsReference: a.projectsReference ?? "/projects",
          teamMembers: teamIds,
        },
      }
    );
  }
  console.log(`[sync] updated ${(researchAreas as Any[]).length} research areas`);

  await normalizeLegacyReferences();
  await syncResearchAreaLinks();

  // ── 4) Sync about (from labInfo) ───────────────────────
  const s = labInfo as Any;
  await About.updateOne(
    {},
    {
      $set: {
        mission: s.mission ?? "",
        vision: s.vision ?? "",
        philosophy: s.philosophy ?? "",
        history: s.history ?? "",
      },
    }
  );
  console.log("[sync] updated about");

  // ── 5) Sync settings (from labInfo) ────────────────────────
  const s2 = labInfo as Any;
  await SiteSettings.updateOne(
    {},
    {
      $set: {
        name: s2.name ?? "",
        university: s2.university ?? "",
        department: s2.department ?? "",
        pi: s2.pi ?? "",
        location: s2.location ?? "",
        established: s2.established ?? 2019,
        email: s2.email ?? "",
        phone: s2.phone ?? "",
        address: s2.address ?? "",
        website: s2.website ?? "",
        stats: s2.stats ?? {},
        affiliations: s2.affiliations ?? [],
        socialLinks: [],
        disclaimer: s2.disclaimer ?? "",
        logoUrl: "",
        faviconUrl: "",
        ogImage: "",
        metaTitle: s2.name ?? "",
        metaDescription: s2.mission ?? "",
        isPublished: true,
      },
    }
  );
  console.log("[sync] updated settings");

  console.log("[sync] done.");
  await disconnectDB();
}

main().catch(async (err) => {
  console.error("[sync] failed:", err);
  await disconnectDB().catch(() => undefined);
  process.exit(1);
});
