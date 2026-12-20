"use client";

/**
 * Public content provider — the site's own data layer.
 *
 * Mirrors `admin/contexts/AdminContentContext.tsx`: the provider fetches every
 * public collection ONCE when the app boots and shares the result through
 * context, so visiting any page afterwards reads from memory and never issues
 * a per-page request. It keeps the bundled static data (`src/data/*`) as a
 * fallback so the site still renders when the backend is down.
 *
 * Only JSON metadata is loaded here. Image fields are plain URLs; their bytes
 * are fetched by the `<img>` elements on the page that actually renders them,
 * so Cloudinary images only load when the user visits that page.
 */
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import {
  contentApi,
  type AboutContent,
  type HomeContent,
  type NewsItem,
  type Person,
  type Project,
  type Publication,
  type ResearchArea,
  type SiteSettings,
} from "@/api";
import { people as peopleFallback } from "@/data/people";
import { projects as projectsFallback } from "@/data/projects";
import { publications as publicationsFallback } from "@/data/publications";
import { news as newsFallback } from "@/data/news";
import { galleryData as galleryFallback } from "@/data/gallery";
import type { GalleryItem } from "@/data/gallery";
import researchAreasFallback from "@/data/research-areas.json";
import { labInfo } from "@/data/lab";
import {
  categories as basePersonCategories,
  categoryOrder as baseCategoryOrder,
} from "@/data/people";
import { newsCategories as baseNewsCategories } from "@/data/news";

function settingsFallback(): SiteSettings {
  return {
    name: labInfo.name,
    university: labInfo.university,
    department: labInfo.department,
    pi: labInfo.pi,
    location: labInfo.location,
    established: labInfo.established,
    email: labInfo.email,
    phone: labInfo.phone,
    address: labInfo.address,
    website: labInfo.website,
    stats: labInfo.stats,
    affiliations: labInfo.affiliations,
    socialLinks: [],
    disclaimer: labInfo.disclaimer,
    logoUrl: "",
    faviconUrl: "",
    ogImage: "",
    metaTitle: labInfo.name,
    metaDescription: labInfo.mission,
  };
}

function aboutFallback(): AboutContent {
  return {
    mission: labInfo.mission,
    vision: labInfo.vision,
    philosophy: labInfo.philosophy,
    history: labInfo.history,
    image: "",
    coverImage: "",
    timeline: [],
    highlights: [],
  };
}

function homeFallback(): HomeContent {
  return {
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
  };
}

/** Preserve a base ordering, then append any live-only values in live order. */
function mergeOrdered(base: readonly string[], live: string[]): string[] {
  const baseSet = new Set(base);
  const seen = new Set<string>();
  const result: string[] = [];
  for (const b of base) {
    if (!seen.has(b)) {
      result.push(b);
      seen.add(b);
    }
  }
  for (const l of live) {
    if (!baseSet.has(l) && !seen.has(l)) {
      result.push(l);
      seen.add(l);
    }
  }
  return result;
}

function unique<T>(items: T[]): T[] {
  return [...new Set(items)];
}

/** The raw snapshot loaded from the backend (with static fallbacks applied). */
interface ContentSnapshot {
  people: Person[];
  projects: Project[];
  publications: Publication[];
  news: NewsItem[];
  gallery: GalleryItem[];
  researchAreas: ResearchArea[];
  settings: SiteSettings;
  about: AboutContent;
  home: HomeContent;
  usingFallback: boolean;
}

/**
 * In-flight load shared across mounts. React StrictMode mounts the provider
 * twice in development; this makes sure the second mount awaits the first
 * request batch instead of issuing duplicates. Cleared once settled so a true
 * remount (e.g. returning from /admin) can pick up fresh edits.
 */
let pendingLoad: Promise<ContentSnapshot> | null = null;

function loadSnapshot(): Promise<ContentSnapshot> {
  if (!pendingLoad) {
    pendingLoad = (async () => {
      const [p, pr, pub, n, g, ra, s, a, h] = await Promise.allSettled([
        contentApi.people(),
        contentApi.projects(),
        contentApi.publications(),
        contentApi.news(),
        contentApi.gallery(),
        contentApi.researchAreas(),
        contentApi.settings(),
        contentApi.about(),
        contentApi.home(),
      ]);

      let anyFallback = false;
      const take = <T,>(res: PromiseSettledResult<T>, fallback: () => T): T => {
        if (res.status === "fulfilled") return res.value;
        anyFallback = true;
        return fallback();
      };

      return {
        people: take(p, () => peopleFallback),
        projects: take(pr, () => projectsFallback),
        publications: take(pub, () => publicationsFallback),
        news: take(n, () => newsFallback),
        gallery: take<GalleryItem[]>(g, () => galleryFallback),
        researchAreas: take(ra, () => (researchAreasFallback ?? []) as ResearchArea[]),
        settings: take(s, settingsFallback),
        about: take(a, aboutFallback),
        home: take(h, homeFallback),
        usingFallback: anyFallback,
      };
    })().finally(() => {
      pendingLoad = null;
    });
  }
  return pendingLoad;
}

export interface ContentValue {
  // raw collections (API data, or static fallback when the API is down)
  people: Person[];
  projects: Project[];
  publications: Publication[];
  news: NewsItem[];
  gallery: GalleryItem[];
  researchAreas: ResearchArea[];
  settings: SiteSettings;
  about: AboutContent;
  home: HomeContent;

  // processed / derived values, computed from the live data above
  projectCategories: string[];
  newsCategories: string[];
  personCategories: string[];
  categoryOrder: Record<string, number>;
  publicationTypes: string[];
  publicationYears: number[];

  // single-item lookups (by public id / slug)
  getPerson: (id?: string) => Person | undefined;
  getProject: (id?: string) => Project | undefined;
  getPublication: (id?: string) => Publication | undefined;
  getNewsItem: (idOrSlug?: string) => NewsItem | undefined;
  getResearchArea: (id?: string) => ResearchArea | undefined;

  // meta
  loading: boolean;
  ready: boolean;
  usingFallback: boolean;
  refresh: () => void;
}

const ContentContext = createContext<ContentValue | null>(null);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [people, setPeople] = useState<Person[]>(peopleFallback);
  const [projects, setProjects] = useState<Project[]>(projectsFallback);
  const [publications, setPublications] = useState<Publication[]>(publicationsFallback);
  const [news, setNews] = useState<NewsItem[]>(newsFallback);
  const [gallery, setGallery] = useState<GalleryItem[]>(galleryFallback);
  const [researchAreas, setResearchAreas] = useState<ResearchArea[]>(
    (researchAreasFallback ?? []) as ResearchArea[]
  );
  const [settings, setSettings] = useState<SiteSettings>(settingsFallback());
  const [about, setAbout] = useState<AboutContent>(aboutFallback());
  const [home, setHome] = useState<HomeContent>(homeFallback());
  const [ready, setReady] = useState(false);
  const [usingFallback, setUsingFallback] = useState(false);

  const load = useCallback(() => {
    let active = true;

    void loadSnapshot().then((snapshot) => {
      if (!active) return;
      setPeople(snapshot.people);
      setProjects(snapshot.projects);
      setPublications(snapshot.publications);
      setNews(snapshot.news);
      setGallery(snapshot.gallery);
      setResearchAreas(snapshot.researchAreas);
      setSettings(snapshot.settings);
      setAbout(snapshot.about);
      setHome(snapshot.home);
      setUsingFallback(snapshot.usingFallback);
      setReady(true);
    });

    return () => {
      active = false;
    };
  }, []);

  useEffect(load, [load]);

  // ── Derived, live options ────────────────────────────────
  const projectCategories = useMemo(
    () => unique(projects.map((p) => p.category)),
    [projects]
  );
  const newsCategories = useMemo(
    () =>
      ["All", ...mergeOrdered(baseNewsCategories, unique(news.map((n) => n.category)))],
    [news]
  );
  const personCategories = useMemo(
    () => mergeOrdered(basePersonCategories, unique(people.map((p) => p.category))),
    [people]
  );
  const categoryOrder = useMemo(() => {
    const map: Record<string, number> = { ...baseCategoryOrder };
    personCategories.forEach((cat, i) => {
      if (map[cat] === undefined) map[cat] = i + 1;
    });
    return map;
  }, [personCategories]);
  const publicationTypes = useMemo(
    () => unique(publications.map((p) => p.type)),
    [publications]
  );
  const publicationYears = useMemo(
    () => unique(publications.map((p) => p.year)).sort((a, b) => b - a),
    [publications]
  );

  // ── Single-item lookups ──────────────────────────────────
  const value = useMemo<ContentValue>(
    () => ({
      people,
      projects,
      publications,
      news,
      gallery,
      researchAreas,
      settings,
      about,
      home,
      projectCategories,
      newsCategories,
      personCategories,
      categoryOrder,
      publicationTypes,
      publicationYears,
      getPerson: (id?: string) => (id ? people.find((p) => p.id === id) : undefined),
      getProject: (id?: string) => (id ? projects.find((p) => p.id === id) : undefined),
      getPublication: (id?: string) =>
        (id ? publications.find((p) => p.id === id) : undefined),
      getNewsItem: (idOrSlug?: string) =>
        idOrSlug
          ? news.find((n) => n.id === idOrSlug || n.slug === idOrSlug)
          : undefined,
      getResearchArea: (id?: string) =>
        id ? researchAreas.find((a) => a.id === id) : undefined,
      loading: !ready,
      ready,
      usingFallback,
      refresh: () => load(),
    }),
    [
      people,
      projects,
      publications,
      news,
      gallery,
      researchAreas,
      settings,
      about,
      home,
      projectCategories,
      newsCategories,
      personCategories,
      categoryOrder,
      publicationTypes,
      publicationYears,
      ready,
      usingFallback,
      load,
    ]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent(): ContentValue {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error("useContent must be used within a <ContentProvider>");
  }
  return ctx;
}
