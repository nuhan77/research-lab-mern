import type { LabInfo } from "@/data/lab";
import type { Person } from "@/data/people";
import type { Project } from "@/data/projects";
import type { Publication } from "@/data/publications";
import type { NewsItem } from "@/data/news";
import researchAreasData from "@/data/research-areas.json";

/**
 * Public API types. The backend is written to return exactly the shapes of
 * the existing static data files, so those types are reused directly.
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

export interface GalleryImage {
  id: string;
  src: string;
  caption: string;
}
