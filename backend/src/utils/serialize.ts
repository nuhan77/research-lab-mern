/**
 * Serializers turn Mongoose documents into the exact JSON shapes the
 * existing frontend components already consume (the shapes of
 * frontend/src/data/*). Nothing on the client has to change:
 *
 * - ids are the stable slugs (`member-1`, `project-1`, …)
 * - dates are "YYYY-MM-DD" strings
 * - relationship refs are reduced to slug strings
 *   (people supervisor / supervisedStudents, project teamMembers /
 *   publications, area teamMembers / relatedProjects / relatedPublications)
 * - project.supervisor is the *name* of the supervising person
 *
 * Admin ("full") mode additionally exposes `_id`, `ordering` and
 * `isPublished` so the admin UI can edit drafts.
 */

export type SerialMode = "public" | "admin";

type AnyDoc = Record<string, any>;

function toPlain(doc: any): AnyDoc {
  if (!doc) return {};
  if (typeof doc.toObject === "function") return doc.toObject() as AnyDoc;
  return doc as AnyDoc;
}

function day(value: unknown): string {
  if (!value) return "";
  const d = new Date(value as string | number | Date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toISOString().slice(0, 10);
}

/** A relationship may be a raw slug string, a raw ObjectId, or a
 *  populated document. We only care about the slug/name. */
function refSlug(ref: unknown): string | undefined {
  if (!ref) return undefined;
  if (typeof ref === "string") return ref;
  if (typeof ref === "object") {
    const r = ref as AnyDoc;
    if (typeof r.slug === "string") return r.slug;
  }
  return undefined;
}

function refName(ref: unknown): string | undefined {
  if (!ref) return undefined;
  if (typeof ref === "string") return ref;
  if (typeof ref === "object") {
    const r = ref as AnyDoc;
    if (typeof r.name === "string") return r.name;
    if (typeof r.slug === "string") return r.slug;
  }
  return undefined;
}

function slugList(refs: unknown[]): string[] {
  return (refs ?? [])
    .map((r) => refSlug(r))
    .filter((s): s is string => typeof s === "string");
}

function withAdminExtras(
  out: Record<string, unknown>,
  doc: any,
  base: AnyDoc
): Record<string, unknown> {
  out._id = String(doc?._id ?? "");
  if (typeof base?.slug === "string") out.slug = base.slug;
  out.ordering = base?.ordering;
  out.isPublished = base?.isPublished;
  return out;
}

// ── People (TeamMember) ───────────────────────────────────

export function serializeTeamMember(
  doc: any,
  mode: SerialMode = "public"
): Record<string, unknown> {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    id: base.slug,
    name: base.name,
    position: base.position,
    category: base.category,
    email: base.email,
    phone: base.phone,
    office: base.office,
    biography: base.biography,
    researchInterests: base.researchInterests ?? [],
    education: (base.education ?? []).map((e: any) => {
      const o: Record<string, unknown> = { degree: e.degree, institution: e.institution, year: e.year };
      if (e.status) o.status = e.status;
      return o;
    }),
    experience: base.experience ?? [],
    awards: base.awards ?? [],
    googleScholar: base.googleScholar ?? "",
    orcid: base.orcid ?? "",
    researchGate: base.researchGate ?? "",
    linkedin: base.linkedin ?? "",
    github: base.github ?? "",
    website: base.website ?? "",
    facebook: base.facebook ?? "",
    instagram: base.instagram ?? "",
    youtube: base.youtube ?? "",
    whatsapp: base.whatsapp ?? "",
    telegram: base.telegram ?? "",
    image: base.image ?? "",
    joinedDate: day(base.joinedDate),
    isActive: base.isActive,
    isAlumni: base.isAlumni,
  };
  if (base.graduationDate) out.graduationDate = day(base.graduationDate);
  if (base.currentPosition) out.currentPosition = base.currentPosition;
  out.featured = base.featured;
  if (base.supervisor) out.supervisor = refSlug(base.supervisor);
  out.supervisedStudents = slugList(base.supervisedStudents ?? []);
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

// ── Projects ──────────────────────────────────────────────

export function serializeProject(
  doc: any,
  mode: SerialMode = "public"
): Record<string, unknown> {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    id: base.slug,
    title: base.title,
    shortDescription: base.shortDescription,
    description: base.description,
    category: base.category,
    // Populated ResearchArea document -> its slug; raw ObjectId -> "".
    researchArea: refSlug(base.researchArea) ?? "",
    status: base.status,
    startDate: day(base.startDate),
  };
  if (base.endDate) out.endDate = day(base.endDate);
  // The frontend expects the supervisor's *name*.
  out.supervisor = refName(base.supervisor);
  out.teamMembers = slugList(base.teamMembers ?? []);
  out.objectives = base.objectives ?? [];
  out.technologies = base.technologies ?? [];
  out.outcomes = base.outcomes ?? [];
  out.funding = base.funding ?? "";
  out.fundingAmount = base.fundingAmount ?? "";
  out.publications = slugList(base.publications ?? []);
  out.thumbnail = base.thumbnail ?? "";
  out.images = base.images ?? [];
  out.featured = base.featured;
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

// ── Publications ──────────────────────────────────────────

export function serializePublication(
  doc: any,
  mode: SerialMode = "public"
): Record<string, unknown> {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    id: base.slug,
    title: base.title,
    authors: (base.authors ?? [])
      .map((a: unknown) => refName(a) ?? (typeof a === "string" ? a : ""))
      .filter((s: string) => s.length > 0),
    journal: base.journal ?? "",
    year: base.year,
    type: base.type,
    volume: base.volume ?? "",
    issue: base.issue ?? "",
    pages: base.pages ?? "",
    doi: base.doi ?? "",
    additionalInformation: base.additionalInformation ?? "",
    abstract: base.abstract ?? "",
    keywords: base.keywords ?? [],
    pdfAvailable: base.pdfAvailable,
    pdfUrl: base.pdfUrl ?? "",
    documentUrl: base.documentUrl ?? "",
    featured: base.featured,
    // Populated refs -> slug strings (frontend compares against area/project ids).
    researchArea: refSlug(base.researchArea) ?? "",
    projectId: refSlug(base.projectId) ?? "",
    relatedPublications: slugList(base.relatedPublications ?? []),
  };
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

// ── Research areas ────────────────────────────────────────

export function serializeResearchArea(
  doc: any,
  mode: SerialMode = "public"
): Record<string, unknown> {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    id: base.slug,
    name: base.name,
    svg: base.svg,
    shortDescription: base.shortDescription,
    keywords: base.keywords ?? [],
    images: base.images ?? [],
    coverImage: base.coverImage ?? "",
    description: base.description,
    researchObjectives: base.researchObjectives ?? [],
    problemsAddressed: base.problemsAddressed ?? [],
    relatedPublications: slugList(base.relatedPublications ?? []),
    publicationsCount: base.publicationsCount ?? 0,
    publicationsReference: base.publicationsReference ?? "/publications",
    relatedProjects: slugList(base.relatedProjects ?? []),
    projectsCount: base.projectsCount ?? 0,
    projectsReference: base.projectsReference ?? "/projects",
    teamMembers: slugList(base.teamMembers ?? []),
    featured: base.featured ?? false,
  };
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

// ── News / announcements ──────────────────────────────────

export function serializeAnnouncement(
  doc: any,
  mode: SerialMode = "public"
): Record<string, unknown> {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    // The frontend uses `code` as the item id.
    id: base.code ?? base.slug,
    slug: base.slug,
    title: base.title,
    category: base.category,
    date: day(base.date),
    author: base.author ?? "",
    shortDescription: base.shortDescription,
    content: base.content,
    featured: base.featured,
    image: base.image ?? "",
    coverImage: base.coverImage ?? "",
    tags: base.tags ?? [],
    relatedProjects: slugList(base.relatedProjects ?? []),
    relatedPublications: slugList(base.relatedPublications ?? []),
    relatedPeople: slugList(base.relatedPeople ?? []),
    relatedResearchAreas: slugList(base.relatedResearchAreas ?? []),
    ordering: base.ordering,
  };
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

// ── Gallery images ────────────────────────────────────────

export function serializeGalleryImage(
  doc: any,
  mode: SerialMode = "public"
): Record<string, unknown> {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    id: base.slug,
    src: base.image ?? "",
    caption: base.caption ?? "",
  };
  if (mode === "admin") {
    // `image` mirrors `src` so the admin form's `image` field hydrates on edit.
    out.image = base.image ?? "";
    return withAdminExtras(out, doc, base);
  }
  return out;
}

// ── Single documents (settings / about / home) ───────────

function serializeSettings(doc: any, mode: SerialMode = "public") {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    name: base.name,
    university: base.university,
    department: base.department,
    pi: base.pi,
    location: base.location,
    established: base.established,
    email: base.email,
    phone: base.phone,
    address: base.address,
    website: base.website,
    stats: base.stats ?? {},
    affiliations: base.affiliations ?? [],
    socialLinks: base.socialLinks ?? [],
    disclaimer: base.disclaimer,
    logoUrl: base.logoUrl ?? "",
    faviconUrl: base.faviconUrl ?? "",
    ogImage: base.ogImage ?? "",
    metaTitle: base.metaTitle ?? base.name,
    metaDescription: base.metaDescription ?? "",
  };
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

function serializeAbout(doc: any, mode: SerialMode = "public") {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    mission: base.mission,
    vision: base.vision,
    philosophy: base.philosophy,
    history: base.history,
    image: base.image ?? "",
    coverImage: base.coverImage ?? "",
    timeline: base.timeline ?? [],
    highlights: base.highlights ?? [],
  };
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

function serializeHome(doc: any, mode: SerialMode = "public") {
  const base = toPlain(doc);
  const out: Record<string, unknown> = {
    heroTitle: base.heroTitle,
    heroSubtitle: base.heroSubtitle,
    heroDescription: base.heroDescription,
    heroImage: base.heroImage,
    videoUrl: base.videoUrl ?? "",
    featuredResearchAreas: base.featuredResearchAreas ?? [],
    featuredProjects: base.featuredProjects ?? [],
    featuredPublications: base.featuredPublications ?? [],
    latestNews: base.latestNews ?? [],
    calloutTitle: base.calloutTitle,
    calloutDescription: base.calloutDescription,
    calloutButtonLabel: base.calloutButtonLabel,
    calloutButtonLink: base.calloutButtonLink,
  };
  if (mode === "admin") return withAdminExtras(out, doc, base);
  return out;
}

export { serializeSettings, serializeAbout, serializeHome };
