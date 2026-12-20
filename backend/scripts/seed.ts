/**
 * Seed the database from the site's existing static content.
 *
 * Source of truth: frontend/src/data/* — exactly the data the public
 * site renders today. Nothing is invented. The script is idempotent and
 * non-destructive: it only inserts documents that do not exist yet
 * ($setOnInsert), so running it again never overwrites CMS edits.
 *
 * Run from backend/:  npm run seed
 */
import type { Types } from "mongoose";
import { connectDB, disconnectDB } from "../src/config/db";
import { missingRequired } from "../src/config/env";

import { SiteSettings } from "../src/models/SiteSettings";
import { About } from "../src/models/About";
import { HomeContent } from "../src/models/HomeContent";
import { TeamMember } from "../src/models/TeamMember";
import { Project } from "../src/models/Project";
import { Publication } from "../src/models/Publication";
import { ResearchArea } from "../src/models/ResearchArea";
import { Announcement } from "../src/models/Announcement";
import {
  normalizeLegacyReferences,
  syncResearchAreaLinks,
} from "../src/services/refs";

import { labInfo } from "../../frontend/src/data/lab";
import { people } from "../../frontend/src/data/people";
import { projects } from "../../frontend/src/data/projects";
import { publications } from "../../frontend/src/data/publications";
import { news } from "../../frontend/src/data/news";
import researchAreas from "../../frontend/src/data/research-areas.json";

type Any = Record<string, any>;

const created = { settings: 0, about: 0, home: 0, areas: 0, people: 0, publications: 0, projects: 0, news: 0 };

async function insertIfMissing(model: any, filter: Any, data: Any): Promise<boolean> {
  const res = await model.updateOne(filter, { $setOnInsert: data }, { upsert: true });
  return Boolean(res.upsertedCount);
}

async function seedSettings() {
  const s = labInfo as Any;
  const ok = await insertIfMissing(
    SiteSettings,
    {},
    {
      name: s.name,
      university: s.university,
      department: s.department,
      pi: s.pi,
      location: s.location,
      established: s.established,
      email: s.email,
      phone: s.phone,
      address: s.address,
      website: s.website,
      stats: s.stats,
      affiliations: s.affiliations,
      socialLinks: [],
      disclaimer: s.disclaimer,
      logoUrl: "",
      faviconUrl: "",
      ogImage: "",
      metaTitle: s.name,
      metaDescription: s.mission,
      isPublished: true,
    }
  );
  if (ok) created.settings++;

  const aboutOk = await insertIfMissing(
    About,
    {},
    {
      mission: s.mission,
      vision: s.vision,
      philosophy: s.philosophy,
      history: s.history,
      image: "",
      coverImage: "",
      timeline: [],
      highlights: [],
      isPublished: true,
    }
  );
  if (aboutOk) created.about++;

  const homeOk = await insertIfMissing(
    HomeContent,
    {},
    {
      heroTitle: "",
      heroSubtitle: "",
      heroDescription: "",
      heroImage: "",
      videoUrl: "",
      featuredResearchAreas: [],
      featuredProjects: [],
      featuredPublications: [],
      latestNews: [],
      calloutTitle: "",
      calloutDescription: "",
      calloutButtonLabel: "",
      calloutButtonLink: "",
      isPublished: true,
    }
  );
  if (homeOk) created.home++;
}

async function seedPeople() {
  const list = people as Any[];

  // Pass 1: documents without refs so every slug exists.
  for (const [index, p] of list.entries()) {
    const ok = await insertIfMissing(
      TeamMember,
      { slug: p.id },
      {
        slug: p.id,
        name: p.name,
        position: p.position ?? "",
        category: p.category,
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
        graduationDate: p.graduationDate ? new Date(p.graduationDate) : undefined,
        currentPosition: p.currentPosition ?? "",
        featured: p.featured ?? false,
        supervisedStudents: [],
        ordering: index,
        isPublished: true,
      }
    );
    if (ok) created.people++;
  }

  // Pass 2: resolve slug refs to ObjectIds.
  const docs = await TeamMember.find().select("_id slug");
  const idBySlug = new Map(docs.map((d) => [d.slug, d._id]));

  for (const p of list) {
    const supervisorId = p.supervisor ? idBySlug.get(p.supervisor) : undefined;
    const supervisedIds = (p.supervisedStudents ?? [])
      .map((slug: string) => idBySlug.get(slug))
      .filter(Boolean);
    await TeamMember.updateOne(
      { slug: p.id, $and: [
        { $or: [{ supervisor: { $exists: false } }, { supervisor: null }] },
        { supervisedStudents: { $size: 0 } },
      ] },
      {
        $set: {
          ...(supervisorId ? { supervisor: supervisorId } : {}),
          ...(supervisedIds.length ? { supervisedStudents: supervisedIds } : {}),
        },
      }
    );
  }
}

async function seedAreas() {
  const personDocs = await TeamMember.find().select("_id slug");
  const personIdBySlug = new Map(personDocs.map((d) => [d.slug, d._id]));
  const pubDocs = await Publication.find().select("_id slug");
  const pubIdBySlug = new Map(pubDocs.map((d) => [d.slug, d._id]));
  const projDocs = await Project.find().select("_id slug");
  const projIdBySlug = new Map(projDocs.map((d) => [d.slug, d._id]));

  for (const [index, a] of (researchAreas as Any[]).entries()) {
    const relatedPubIds = (a.relatedPublications ?? [])
      .map((s: string) => pubIdBySlug.get(s))
      .filter(Boolean);
    const relatedProjIds = (a.relatedProjects ?? [])
      .map((s: string) => projIdBySlug.get(s))
      .filter(Boolean);
    const teamIds = (a.teamMembers ?? [])
      .map((s: string) => personIdBySlug.get(s))
      .filter(Boolean);

    const ok = await insertIfMissing(
      ResearchArea,
      { slug: a.id },
      {
        slug: a.id,
        name: a.name,
        svg: a.svg,
        shortDescription: a.shortDescription,
        keywords: a.keywords,
        images: a.images ?? [],
        coverImage: "",
        description: a.description,
        researchObjectives: a.researchObjectives,
        problemsAddressed: a.problemsAddressed,
        relatedPublications: relatedPubIds,
        publicationsCount: relatedPubIds.length,
        publicationsReference: a.publicationsReference ?? "/publications",
        relatedProjects: relatedProjIds,
        projectsCount: relatedProjIds.length,
        projectsReference: a.projectsReference ?? "/projects",
        teamMembers: teamIds,
        featured: a.featured ?? false,
        ordering: index,
        isPublished: true,
      }
    );
    if (ok) created.areas++;
  }
}

async function seedPublications() {
  const areaDocs = await ResearchArea.find().select("_id slug");
  const areaIdBySlug = new Map(areaDocs.map((d) => [d.slug, d._id]));
  const personDocs = await TeamMember.find().select("_id slug name");
  const personIdByName = new Map(personDocs.map((d) => [d.name, d._id]));
  const projectDocs = await Project.find().select("_id slug");
  const projectIdBySlug = new Map(projectDocs.map((d) => [d.slug, d._id]));

  for (const [index, pub] of (publications as Any[]).entries()) {
    // Convert legacy author name strings to TeamMember ObjectId refs.
    let authorRefs: Types.ObjectId[] = [];
    if (Array.isArray(pub.authors)) {
      for (const name of pub.authors) {
        const oid = personIdByName.get(name);
        if (oid) authorRefs.push(oid);
        // If name not found in people, skip (external co-author, not a lab member).
      }
    }
    const ok = await insertIfMissing(
      Publication,
      { slug: pub.id },
      {
        slug: pub.id,
        title: pub.title,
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
        pdfUrl: "",
        documentUrl: "",
        featured: pub.featured ?? false,
        researchArea: areaIdBySlug.get(pub.researchArea) ?? null,
        projectId: pub.projectId ? projectIdBySlug.get(pub.projectId) ?? null : null,
        ordering: index,
        isPublished: true,
      }
    );
    if (ok) created.publications++;
  }
}

async function seedProjects() {
  const personDocs = await TeamMember.find().select("_id slug name");
  const pubDocs = await Publication.find().select("_id slug");
  const areaDocs = await ResearchArea.find().select("_id slug");
  const personIdBySlug = new Map(personDocs.map((d) => [d.slug, d._id]));
  const personIdByName = new Map(personDocs.map((d) => [d.name, d._id]));
  const pubIdBySlug = new Map(pubDocs.map((d) => [d.slug, d._id]));
  const areaIdBySlug = new Map(areaDocs.map((d) => [d.slug, d._id]));

  for (const [index, p] of (projects as Any[]).entries()) {
    const supervisorId = personIdByName.get(p.supervisor);
    const teamIds = (p.teamMembers ?? []).map((s: string) => personIdBySlug.get(s)).filter(Boolean);
    const pubIds = (p.publications ?? []).map((s: string) => pubIdBySlug.get(s)).filter(Boolean);
    const areaId = areaIdBySlug.get(p.researchArea);

    const ok = await insertIfMissing(
      Project,
      { slug: p.id },
      {
        slug: p.id,
        title: p.title,
        shortDescription: p.shortDescription ?? "",
        description: p.description ?? "",
        category: p.category ?? "",
        ...(areaId ? { researchArea: areaId } : {}),
        status: p.status ?? "Ongoing",
        startDate: new Date(p.startDate),
        endDate: p.endDate ? new Date(p.endDate) : new Date(p.startDate),
        ...(supervisorId ? { supervisor: supervisorId } : {}),
        teamMembers: teamIds,
        objectives: p.objectives ?? [],
        technologies: p.technologies ?? [],
        outcomes: p.outcomes ?? [],
        funding: p.funding ?? "",
        fundingAmount: p.fundingAmount ?? "",
        publications: pubIds,
        thumbnail: p.thumbnail ?? "",
        images: p.images ?? [],
        featured: p.featured ?? false,
        ordering: index,
        isPublished: true,
      }
    );
    if (ok) created.projects++;
  }
}

async function linkPublicationProjects() {
  const projDocs = await Project.find().select("_id slug");
  const projIdBySlug = new Map(projDocs.map((d) => [d.slug, d._id]));

  for (const pub of publications as Any[]) {
    const projectId = pub.projectId ? projIdBySlug.get(pub.projectId) : undefined;
    if (!projectId) continue;
    await Publication.updateOne(
      {
        slug: pub.id,
        $or: [{ projectId: { $exists: false } }, { projectId: null }],
      },
      { $set: { projectId } }
    );
  }
}

async function seedNews() {
  const personDocs = await TeamMember.find().select("_id slug");
  const pubDocs = await Publication.find().select("_id slug");
  const projDocs = await Project.find().select("_id slug");
  const areaDocs = await ResearchArea.find().select("_id slug");
  const personIdBySlug = new Map(personDocs.map((d) => [d.slug, d._id]));
  const pubIdBySlug = new Map(pubDocs.map((d) => [d.slug, d._id]));
  const projIdBySlug = new Map(projDocs.map((d) => [d.slug, d._id]));
  const areaIdBySlug = new Map(areaDocs.map((d) => [d.slug, d._id]));

  for (const [index, n] of (news as Any[]).entries()) {
    const ok = await insertIfMissing(
      Announcement,
      { code: n.id },
      {
        code: n.id,
        slug: n.slug,
        title: n.title,
        category: n.category ?? "",
        date: new Date(n.date),
        author: n.author ?? "",
        shortDescription: n.shortDescription ?? "",
        content: n.content ?? "",
        featured: n.featured ?? false,
        image: n.image ?? "",
        coverImage: "",
        tags: n.tags ?? [],
        relatedProjects: (n.relatedProjects ?? []).map((s: string) => projIdBySlug.get(s)).filter(Boolean),
        relatedPublications: (n.relatedPublications ?? []).map((s: string) => pubIdBySlug.get(s)).filter(Boolean),
        relatedPeople: (n.relatedPeople ?? []).map((s: string) => personIdBySlug.get(s)).filter(Boolean),
        relatedResearchAreas: (n.relatedResearchAreas ?? []).map((s: string) => areaIdBySlug.get(s)).filter(Boolean),
        ordering: index,
        isPublished: true,
      }
    );
    if (ok) created.news++;
  }
}

/** Existing DBs seeded before team members were resolved may have empty area teams. */
async function repairAreaTeamMembers() {
  const personDocs = await TeamMember.find().select("_id slug");
  const personIdBySlug = new Map(personDocs.map((d) => [d.slug, d._id]));

  for (const a of researchAreas as Any[]) {
    const teamIds = (a.teamMembers ?? [])
      .map((s: string) => personIdBySlug.get(s))
      .filter(Boolean);
    if (!teamIds.length) continue;
    await ResearchArea.updateOne(
      {
        slug: a.id,
        $or: [{ teamMembers: { $size: 0 } }, { teamMembers: { $exists: false } }],
      },
      { $set: { teamMembers: teamIds } }
    );
  }
}

async function main() {
  const missing = missingRequired();
  if (missing.length) {
    console.error(`✖ Missing env vars: ${missing.join(", ")} — configure backend/.env first.`);
    process.exit(1);
  }

  await connectDB();
  console.log("[seed] connected, importing existing static content…");

  await seedSettings();
  await seedPeople();
  await seedAreas();
  await seedPublications();
  await seedProjects();
  await seedNews();

  await normalizeLegacyReferences();
  await linkPublicationProjects();
  await repairAreaTeamMembers();
  await syncResearchAreaLinks();

  console.log("[seed] done. newly inserted:", created);
  await disconnectDB();
}

main().catch(async (err) => {
  console.error("[seed] failed:", err);
  await disconnectDB().catch(() => undefined);
  process.exit(1);
});
