import type { LabInfo } from "@/data/lab";
import type { Person } from "@/data/people";
import type { Project } from "@/data/projects";
import type { Publication } from "@/data/publications";
import type { NewsItem } from "@/data/news";
import researchAreasData from "@/data/research-areas.json";

/**
 * Public API types. The backend is written to return exactly the shapes of
 * the existing static data files, so these are reused directly.
 */
export type ResearchArea = (typeof researchAreasData)[number];

export interface SiteSettings {
  name: string;
  university: string;
  department: string;
  pi: string;
  location: string;
  established: number;
  email: string;
  phone: string;
  address: string;
  website: string;
  stats: LabInfo["stats"];
  affiliations: LabInfo["affiliations"];
  socialLinks: { name: string; url: string }[];
  disclaimer: string;
  logoUrl: string;
  faviconUrl: string;
  ogImage: string;
  metaTitle: string;
  metaDescription: string;
}

export interface AboutContent {
  mission: string;
  vision: string;
  philosophy: string;
  history: string;
  image: string;
  coverImage: string;
  timeline: { year: string; title: string; description: string }[];
  highlights: { label: string; value: string }[];
}

export interface HomeContent {
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  heroImage: string;
  videoUrl: string;
  featuredResearchAreas: string[];
  featuredProjects: string[];
  featuredPublications: string[];
  latestNews: string[];
  calloutTitle: string;
  calloutDescription: string;
  calloutButtonLabel: string;
  calloutButtonLink: string;
}

export type { Person, Project, Publication, NewsItem };

// ── HTTP plumbing ─────────────────────────────────────────

const API_BASE =
  (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/+$/, "") ||
  "/api";

export class ApiRequestError extends Error {
  status: number;
  code?: string;
  details?: unknown;

  constructor(status: number, message: string, code?: string, details?: unknown) {
    super(message);
    this.name = "ApiRequestError";
    this.status = status;
    this.code = code;
    this.details = details;
  }
}

async function request<T>(
  path: string,
  init: RequestInit = {},
  token: string | null = null
): Promise<T> {
  const headers = new Headers(init.headers);
  if (init.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  headers.set("Accept", "application/json");
  if (token) headers.set("Authorization", `Bearer ${token}`);

  let res: Response;
  try {
    res = await fetch(`${API_BASE}${path}`, { ...init, headers });
  } catch {
    throw new ApiRequestError(
      0,
      "Cannot reach the API server. Make sure the backend is running.",
      "network_error"
    );
  }

  if (res.status === 204) return undefined as T;

  const text = await res.text();
  let data: any = null;
  if (text) {
    try {
      data = JSON.parse(text);
    } catch {
      data = null;
    }
  }

  if (!res.ok) {
    throw new ApiRequestError(
      res.status,
      data?.error?.message || res.statusText || "Request failed",
      data?.error?.code,
      data?.error?.details
    );
  }

  return data as T;
}

// ── Public content API ────────────────────────────────────

export const contentApi = {
  settings: () => request<SiteSettings>("/settings"),
  about: () => request<AboutContent>("/about"),
  home: () => request<HomeContent>("/home"),
  researchAreas: () => request<ResearchArea[]>("/research-areas"),
  projects: () => request<Project[]>("/projects"),
  publications: () => request<Publication[]>("/publications"),
  people: () => request<Person[]>("/people"),
  news: () => request<NewsItem[]>("/news"),
  submitContact: (payload: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) =>
    request<{ ok: boolean; id: string }>("/contact", {
      method: "POST",
      body: JSON.stringify(payload),
    }),
};
