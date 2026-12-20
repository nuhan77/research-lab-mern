/**
 * Public content hooks.
 *
 * These are thin wrappers over the shared <ContentProvider> so that every page
 * reads from a single, centrally-fetched data source instead of issuing its
 * own requests. The provider (src/context/ContentContext.tsx) loads all
 * collections once and falls back to the bundled static data when the API is
 * unreachable, so the site works with or without the backend.
 */
import {
  useContent,
  type ContentValue,
} from "@/contexts/ContentContext";

export { useContent };
export type { ContentValue };

import type {
  Person,
  Project,
  Publication,
  NewsItem,
  ResearchArea,
  SiteSettings,
  AboutContent,
  HomeContent,
} from "@/api";
import type { GalleryItem } from "@/data/gallery";

// ── Lists ─────────────────────────────────────────────────
export function usePeople(): Person[] {
  return useContent().people;
}

export function useProjects(): Project[] {
  return useContent().projects;
}

export function usePublications(): Publication[] {
  return useContent().publications;
}

export function useNews(): NewsItem[] {
  return useContent().news;
}

export function useGallery(): GalleryItem[] {
  return useContent().gallery;
}

export function useResearchAreas(): ResearchArea[] {
  return useContent().researchAreas;
}

// ── Single lookups (by id / slug) ─────────────────────────
export function usePerson(id?: string): Person | undefined {
  return useContent().getPerson(id);
}

export function useProject(id?: string): Project | undefined {
  return useContent().getProject(id);
}

export function usePublication(id?: string): Publication | undefined {
  return useContent().getPublication(id);
}

export function useNewsItem(idOrSlug?: string): NewsItem | undefined {
  return useContent().getNewsItem(idOrSlug);
}

export function useResearchArea(id?: string): ResearchArea | undefined {
  return useContent().getResearchArea(id);
}

// ── Single documents (settings / about / home) ───────────
export function useSettings(): SiteSettings {
  return useContent().settings;
}

export function useAbout(): AboutContent {
  return useContent().about;
}

export function useHome(): HomeContent {
  return useContent().home;
}
