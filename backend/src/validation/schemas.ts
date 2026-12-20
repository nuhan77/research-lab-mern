import { z } from "zod";

/** Shared building blocks. */
const str = z.string().max(5000).optional().default("");
const strReq = z.string({ required_error: "required" }).min(1, "required").max(5000);
const num = z.number().int().min(0).max(1_000_000).optional();
const bool = z.boolean().optional();
const dateStr = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "expected YYYY-MM-DD")
  .optional();
const dateReq = z
  .string({
    required_error: "required",
    invalid_type_error: "expected YYYY-MM-DD",
  })
  .regex(/^\d{4}-\d{2}-\d{2}$/, "expected YYYY-MM-DD");
const strArray = z.array(z.string().max(500)).max(500).optional();
const urlStr = z
  .string()
  .max(2000)
  .url("must be a valid URL")
  .or(z.literal(""))
  .optional();

/** Slug rules: URL-safe, immutable after creation (enforced by the schema
 * via the DB `immutable` flag; the controllers also strip changes). */
export const slugSchema = z
  .string()
  .min(1)
  .max(200)
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "lowercase letters, numbers and dashes only")
  .optional();

// ── Auth ─────────────────────────────────────────────────
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

// ── SiteSettings (single document) ───────────────────────
export const settingsBody = z.object({
  name: strReq,
  university: str,
  department: str,
  pi: str,
  location: str,
  established: z.number().int().min(1900).max(2100).optional(),
  email: str,
  phone: str,
  address: str,
  website: urlStr,
  stats: z
    .object({
      researchers: num,
      publications: num,
      projects: num,
      collaborations: num,
      mscGraduates: num,
      patents: num,
    })
    .optional(),
  affiliations: z
    .array(z.object({ name: strReq, type: str, logo: urlStr }))
    .max(50)
    .optional(),
  socialLinks: z
    .array(z.object({ name: strReq, url: urlStr }))
    .max(20)
    .optional(),
  disclaimer: str,
  logoUrl: urlStr,
  faviconUrl: urlStr,
  ogImage: urlStr,
  metaTitle: str,
  metaDescription: str,
  isPublished: bool,
});

// ── About / HomeContent (single documents) ───────────────
export const aboutBody = z.object({
  mission: str,
  vision: str,
  philosophy: str,
  history: str,
  image: urlStr,
  coverImage: urlStr,
  timeline: z
    .array(z.object({ year: str, title: str, description: str }))
    .max(100)
    .optional(),
  highlights: z.array(z.object({ label: str, value: str })).max(50).optional(),
  isPublished: bool,
});

export const homeBody = z.object({
  heroTitle: str,
  heroSubtitle: str,
  heroDescription: str,
  heroImage: urlStr,
  videoUrl: urlStr,
  featuredResearchAreas: strArray,
  featuredProjects: strArray,
  featuredPublications: strArray,
  latestNews: strArray,
  calloutTitle: str,
  calloutDescription: str,
  calloutButtonLabel: str,
  calloutButtonLink: str,
  isPublished: bool,
});

// ── TeamMember ───────────────────────────────────────────
export const personBody = z.object({
  slug: slugSchema,
  name: strReq,
  position: str,
  category: strReq,
  email: str,
  phone: str,
  office: str,
  biography: z.string().trim().min(1, "Biography is required").max(5000),
  researchInterests: strArray,
  education: z
    .array(z.object({ degree: strReq, institution: str, year: num, status: str }))
    .max(50)
    .optional(),
  experience: z
    .array(z.object({ role: strReq, institution: str, period: str }))
    .max(50)
    .optional(),
  awards: strArray,
  googleScholar: urlStr,
  orcid: str,
  researchGate: urlStr,
  linkedin: urlStr,
  github: urlStr,
  website: urlStr,
  facebook: urlStr,
  instagram: urlStr,
  youtube: urlStr,
  whatsapp: urlStr,
  telegram: urlStr,
  image: urlStr,
  joinedDate: dateStr,
  isActive: bool,
  isAlumni: bool,
  graduationDate: dateStr,
  currentPosition: str,
  featured: bool,
  supervisor: z.string().nullable().optional(), // team member slug
  supervisedStudents: strArray, // team member slugs
  ordering: num,
  isPublished: bool,
});

// ── ResearchArea ─────────────────────────────────────────
export const areaBody = z.object({
  slug: slugSchema,
  name: strReq,
  svg: str,
  shortDescription: str,
  keywords: strArray,
  images: z.array(urlStr).max(100).optional(),
  coverImage: urlStr,
  description: str,
  researchObjectives: strArray,
  problemsAddressed: strArray,
  relatedPublications: strArray, // publication slugs
  publicationsCount: num,
  publicationsReference: str,
  relatedProjects: strArray, // project slugs
  projectsCount: num,
  projectsReference: str,
  teamMembers: strArray, // team member slugs
  featured: bool,
  ordering: num,
  isPublished: bool,
});

// ── Project ──────────────────────────────────────────────
export const projectBody = z.object({
  slug: slugSchema,
  title: strReq,
  shortDescription: str,
  description: str,
  category: str,
  researchArea: z.string().min(1, "research area is required"), // research area slug
  status: z.enum(["Ongoing", "Completed", "Planned"]).optional(),
  startDate: dateReq,
  endDate: dateReq,
  supervisor: z.string().nullable().optional(), // team member slug
  teamMembers: strArray, // team member slugs
  objectives: strArray,
  technologies: strArray,
  outcomes: strArray,
  funding: str,
  fundingAmount: str,
  publications: strArray, // publication slugs
  thumbnail: urlStr,
  images: z.array(urlStr).max(100).optional(),
  featured: bool,
  ordering: num,
  isPublished: bool,
});

// ── Publication ──────────────────────────────────────────
/** Publication types the public site and admin select know how to render. */
export const publicationTypes = [
  "Journal Article",
  "Conference Paper",
  "Book Chapter",
  "Conference Proceedings",
  "Patent",
  "Technical Report",
  "Thesis",
] as const;

const doiStr = z
  .string()
  .trim()
  .max(500)
  .regex(/^10\.\d{4,9}\/\S+$/, "must be a valid DOI (e.g. 10.1109/TRO.2024.123456)")
  .or(z.literal(""))
  .optional()
  .default("");

const httpUrl = z
  .string()
  .trim()
  .max(2000)
  .url("must be a valid URL")
  .refine((v) => /^https?:\/\//i.test(v), "must start with http:// or https://")
  .or(z.literal(""))
  .optional()
  .default("");

export const publicationBody = z
  .object({
    slug: slugSchema,
    title: z.string().trim().min(1, "Title is required").max(500),
    authors: z
      .array(z.string().trim().min(1, "Author name cannot be empty").max(200))
      .min(1, "At least one author is required")
      .max(100),
    journal: z.string().trim().min(1, "Journal / Conference is required").max(500),
    year: z
      .number({ required_error: "Year is required", invalid_type_error: "Year must be a number" })
      .int("Year must be a whole number")
      .min(1900, "Year must be between 1900 and 2100")
      .max(2100, "Year must be between 1900 and 2100"),
    type: z.enum(publicationTypes, {
      errorMap: () => ({ message: "Choose a valid publication type" }),
    }),
    volume: str,
    issue: str,
    pages: str,
    doi: doiStr,
    additionalInformation: z
      .string()
      .trim()
      .max(500, "Additional information is too long")
      .optional(),
    abstract: z.string().trim().min(1, "Abstract is required").max(10000),
    keywords: z
      .array(z.string().trim().min(1, "Keyword cannot be empty").max(200))
      .max(100)
      .optional(),
    pdfAvailable: z.boolean().optional().default(false),
    pdfUrl: httpUrl,
    documentUrl: httpUrl,
    featured: z.boolean().optional().default(false),
    researchArea: z.string().trim().min(1, "Research area is required").max(200), // research area slug (mapped to ObjectId ref)
    projectId: z.string().trim().min(1, "Project is required").max(200), // project slug (mapped to ObjectId ref)
    relatedPublications: strArray, // publication slugs (mapped to ObjectId refs; derived on frontend)
    ordering: num,
    isPublished: bool,
  });

// ── Announcement (news) ──────────────────────────────────
export const newsBody = z.object({
  slug: slugSchema,
  title: strReq,
  category: str,
  date: dateStr,
  author: str,
  shortDescription: str,
  content: str, // rich HTML
  featured: bool,
  image: urlStr,
  coverImage: urlStr,
  tags: strArray,
  relatedProjects: strArray,
  relatedPublications: strArray,
  relatedPeople: strArray,
  relatedResearchAreas: strArray,
  ordering: num,
  isPublished: bool,
});

// ── GalleryImage ──────────────────────────────────────────
export const galleryBody = z.object({
  slug: slugSchema,
  image: z
    .string({ required_error: "Image is required" })
    .trim()
    .min(1, "Image is required")
    .max(2000)
    .url("must be a valid image URL"),
  caption: str,
  ordering: num,
  isPublished: bool,
});

// ── Contact message (public POST) ────────────────────────
export const contactBody = z.object({
  name: z.string().min(2, "Name is required").max(200),
  email: z.string().email("Valid email required").max(200),
  subject: z.string().min(2, "Subject is required").max(200),
  message: z.string().min(10, "Message is too short").max(5000),
});

// ── Admin management ─────────────────────────────────────
export const adminCreateBody = z.object({
  name: z.string().min(2).max(200),
  email: z.string().email().max(200),
  password: z.string().min(8, "Password must be at least 8 characters").max(200),
  role: z.enum(["superadmin", "admin"]).optional(),
});

export const adminUpdateBody = z.object({
  name: z.string().min(2).max(200).optional(),
  role: z.enum(["superadmin", "admin"]).optional(),
  isActive: z.boolean().optional(),
  password: z.string().min(8).max(200).optional(),
});

// ── Generic query filters for admin lists ────────────────
export const listQuery = z.object({
  q: z.string().max(200).optional(),
  category: z.string().max(200).optional(),
  status: z.string().max(50).optional(),
  published: z.enum(["true", "false"]).optional(),
  featured: z.enum(["true", "false"]).optional(),
  sort: z.string().max(100).optional(),
  limit: z.coerce.number().int().min(1).max(500).optional(),
});
