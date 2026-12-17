"use client";

/**
 * Global content layer for the public site.
 *
 * The provider fetches every public collection ONCE and shares it through
 * context, so a page never triggers its own duplicate fetch. It keeps the
 * bundled static data (`src/data/*`) as a fallback so the site still renders
 * when the backend is down. It also exposes the "processed" values (filter
 * categories, types, years, single-item lookups) that the pages need, all
 * computed from live data instead of the hard-coded static lists.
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
  type SiteSettings,
  type AboutContent,
  type HomeContent,
  type ResearchArea,
  type Person,
  type Project,
  type Publication,
  type NewsItem,
} from "@/lib/api";
import { people as peopleFallback } from "@/data/people";
import { projects as projectsFallback } from "@/data/projects";
import { publications as publicationsFallback } from "@/data/publications";
import { news as newsFallback } from "@/data/news";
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

export interface ContentValue {
  // raw collections (API data, or static fallback when the API is down)
  people: Person[];
  projects: Project[];
  publications: Publication[];
  news: NewsItem[];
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

    Promise.allSettled([
      contentApi.people(),
      contentApi.projects(),
      contentApi.publications(),
      contentApi.news(),
      contentApi.researchAreas(),
      contentApi.settings(),
      contentApi.about(),
      contentApi.home(),
    ]).then((results) => {
      if (!active) return;
      const [p, pr, pub, n, ra, s, a, h] = results;
      let anyFallback = false;

      const take = <T,>(res: PromiseSettledResult<T>, fallback: () => T): T => {
        if (res.status === "fulfilled") return res.value;
        anyFallback = true;
        return fallback();
      };

      setPeople(take(p, () => peopleFallback));
      setProjects(take(pr, () => projectsFallback));
      setPublications(take(pub, () => publicationsFallback));
      setNews(take(n, () => newsFallback));
      setResearchAreas(take(ra, () => (researchAreasFallback ?? []) as ResearchArea[]));
      setSettings(take(s, settingsFallback));
      setAbout(take(a, aboutFallback));
      setHome(take(h, homeFallback));
      setUsingFallback(anyFallback);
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
      getPublication: (id?: string) => (id ? publications.find((p) => p.id === id) : undefined),
      getNewsItem: (idOrSlug?: string) =>
        idOrSlug
          ? news.find((n) => n.id === idOrSlug || n.slug === idOrSlug)
          : undefined,
      getResearchArea: (id?: string) =>
        id ? researchAreas.find((a) => a.id === id) : undefined,
      ready,
      usingFallback,
      refresh: () => load(),
    }),
    [
      people,
      projects,
      publications,
      news,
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
