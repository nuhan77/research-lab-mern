"use client";

/**
 * Admin content provider — the admin panel's own data layer.
 *
 * Loads every collection the panel works with once (the five slug-based
 * resources, the three single documents, admin accounts, contact messages
 * and dashboard stats), stores them in context, and exposes mutators that
 * keep the stored data in sync after each API call. Admin pages read from
 * this context instead of fetching on their own.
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
  adminApi,
  type AdminRow,
  type AdminUser,
  type ContactMessageItem,
  type DashboardData,
} from "../api/adminApi";
import type { AboutContent, HomeContent, SiteSettings } from "@/api";
import type { RefOption } from "../utils/fields";

export type ResourceKey =
  | "people"
  | "projects"
  | "publications"
  | "research-areas"
  | "news"
  | "gallery";

export type ReloadTarget =
  | "all"
  | ResourceKey
  | "settings"
  | "about"
  | "home"
  | "admins"
  | "messages"
  | "dashboard";

export type { RefOption } from "../utils/fields";

export type SettingsDoc = SiteSettings & AdminRow;
export type AboutDoc = AboutContent & AdminRow;
export type HomeDoc = HomeContent & AdminRow;

export interface AdminContentValue {
  /** True while the initial (or targeted) load is in flight. */
  loading: boolean;
  /** Error from the last failed load, if any. */
  error: string | null;

  people: AdminRow[];
  projects: AdminRow[];
  publications: AdminRow[];
  researchAreas: AdminRow[];
  news: AdminRow[];
  gallery: AdminRow[];

  settings: SettingsDoc | null;
  about: AboutDoc | null;
  home: HomeDoc | null;

  admins: AdminUser[];
  messages: ContactMessageItem[];
  dashboard: DashboardData | null;

  /** Rows for a generic resource, from the stored context state. */
  rowsFor: (resource: ResourceKey) => AdminRow[];
  /** Slug → label option lists for ref / refList form fields. */
  refOptions: Record<string, RefOption[]>;

  /** Re-fetch one slice, or everything. */
  reload: (target?: ReloadTarget) => Promise<void>;

  // ── Resource CRUD ───────────────────────────────────────
  createResource: (
    resource: ResourceKey,
    body: Record<string, unknown>
  ) => Promise<AdminRow>;
  updateResource: (
    resource: ResourceKey,
    idOrSlug: string,
    body: Record<string, unknown>
  ) => Promise<void>;
  deleteResource: (resource: ResourceKey, idOrSlug: string) => Promise<void>;
  setResourcePublished: (
    resource: ResourceKey,
    idOrSlug: string,
    isPublished: boolean
  ) => Promise<void>;

  // ── Single documents ────────────────────────────────────
  saveSettings: (body: Record<string, unknown>) => Promise<void>;
  saveAbout: (body: Record<string, unknown>) => Promise<void>;
  saveHome: (body: Record<string, unknown>) => Promise<void>;

  // ── Admin accounts ──────────────────────────────────────
  createAdmin: (body: {
    name: string;
    email: string;
    password: string;
    role?: string;
  }) => Promise<void>;
  updateAdmin: (
    id: string,
    body: { name?: string; role?: string; isActive?: boolean; password?: string }
  ) => Promise<void>;
  removeAdmin: (id: string) => Promise<void>;

  // ── Messages ────────────────────────────────────────────
  markMessage: (id: string, isRead: boolean) => Promise<void>;
  deleteMessage: (id: string) => Promise<void>;
}

const AdminContentContext = createContext<AdminContentValue | null>(null);

/** Stable key used to resolve a row against the admin API. */
export function rowKey(row: AdminRow): string {
  return String(row.slug ?? row.id ?? row._id);
}

export function AdminContentProvider({
  children,
  enabled = true,
}: {
  children: ReactNode;
  /** When false, the initial load waits (e.g. until auth is resolved). */
  enabled?: boolean;
}) {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [people, setPeople] = useState<AdminRow[]>([]);
  const [projects, setProjects] = useState<AdminRow[]>([]);
  const [publications, setPublications] = useState<AdminRow[]>([]);
  const [researchAreas, setResearchAreas] = useState<AdminRow[]>([]);
  const [news, setNews] = useState<AdminRow[]>([]);
  const [gallery, setGallery] = useState<AdminRow[]>([]);

  const [settings, setSettings] = useState<SettingsDoc | null>(null);
  const [about, setAbout] = useState<AboutDoc | null>(null);
  const [home, setHome] = useState<HomeDoc | null>(null);

  const [admins, setAdmins] = useState<AdminUser[]>([]);
  const [messages, setMessages] = useState<ContactMessageItem[]>([]);
  const [dashboard, setDashboard] = useState<DashboardData | null>(null);

  const loadAll = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [p, pr, pu, ra, n, g] = await Promise.all([
        adminApi.list("people"),
        adminApi.list("projects"),
        adminApi.list("publications"),
        adminApi.list("research-areas"),
        adminApi.list("news"),
        adminApi.list("gallery"),
      ]);
      setPeople(p);
      setProjects(pr);
      setPublications(pu);
      setResearchAreas(ra);
      setNews(n);
      setGallery(g);
    } catch (e: any) {
      setError(e.message || "Failed to load");
    }
    // Secondary slices: failures never block the panel, they just stay empty.
    await Promise.allSettled([
      adminApi
        .settings.get()
        .then((d) => setSettings(d as unknown as SettingsDoc)),
      adminApi.about.get().then((d) => setAbout(d as unknown as AboutDoc)),
      adminApi.home.get().then((d) => setHome(d as unknown as HomeDoc)),
      adminApi.admins.list().then(setAdmins),
      adminApi.messages.list().then(setMessages),
      adminApi.dashboard().then(setDashboard),
    ]);
    setLoading(false);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    void loadAll();
  }, [enabled, loadAll]);

  const reload = useCallback(
    async (target: ReloadTarget = "all") => {
      if (target === "all") {
        await loadAll();
        return;
      }
      try {
        switch (target) {
          case "people":
            setPeople(await adminApi.list("people"));
            break;
          case "projects":
            setProjects(await adminApi.list("projects"));
            break;
          case "publications":
            setPublications(await adminApi.list("publications"));
            break;
          case "research-areas":
            setResearchAreas(await adminApi.list("research-areas"));
            break;
          case "news":
            setNews(await adminApi.list("news"));
            break;
          case "gallery":
            setGallery(await adminApi.list("gallery"));
            break;
          case "settings":
            setSettings((await adminApi.settings.get()) as unknown as SettingsDoc);
            break;
          case "about":
            setAbout((await adminApi.about.get()) as unknown as AboutDoc);
            break;
          case "home":
            setHome((await adminApi.home.get()) as unknown as HomeDoc);
            break;
          case "admins":
            setAdmins(await adminApi.admins.list());
            break;
          case "messages":
            setMessages(await adminApi.messages.list());
            break;
          case "dashboard":
            setDashboard(await adminApi.dashboard());
            break;
        }
      } catch {
        /* targeted reloads surface through their own pages */
      }
    },
    [loadAll]
  );

  const refreshDashboard = useCallback(async () => {
    try {
      setDashboard(await adminApi.dashboard());
    } catch {
      /* mutation itself succeeded; dashboard can refresh on targeted reload */
    }
  }, []);

  // ── Resource mutators (API call + local state sync) ─────

  const applyRow = useCallback(
    (resource: ResourceKey, key: string, mode: "insert" | "update" | "delete", row?: AdminRow) => {
      const apply = (prev: AdminRow[]) => {
        switch (mode) {
          case "insert":
            return [...prev, row!];
          case "update":
            return prev.map((r) => (rowKey(r) === key ? row! : r));
          case "delete":
            return prev.filter((r) => rowKey(r) !== key);
        }
      };
      switch (resource) {
        case "people":
          setPeople(apply);
          break;
        case "projects":
          setProjects(apply);
          break;
        case "publications":
          setPublications(apply);
          break;
        case "research-areas":
          setResearchAreas(apply);
          break;
        case "news":
          setNews(apply);
          break;
        case "gallery":
          setGallery(apply);
          break;
      }
    },
    []
  );

  const createResource = useCallback(
    async (resource: ResourceKey, body: Record<string, unknown>) => {
      const created = await adminApi.create(resource, body);
      applyRow(resource, rowKey(created), "insert", created);
      await reload(resource);
      await refreshDashboard();
      return created;
    },
    [applyRow, reload, refreshDashboard]
  );

  const updateResource = useCallback(
    async (resource: ResourceKey, idOrSlug: string, body: Record<string, unknown>) => {
      const updated = await adminApi.update(resource, idOrSlug, body);
      applyRow(resource, rowKey(updated), "update", updated);
      await reload(resource);
      await refreshDashboard();
    },
    [applyRow, reload, refreshDashboard]
  );

  const deleteResource = useCallback(
    async (resource: ResourceKey, idOrSlug: string) => {
      await adminApi.remove(resource, idOrSlug);
      // The row is gone on the server — drop it locally right away so the UI
      // updates instantly, then re-sync ordering + dashboard in the background.
      applyRow(resource, idOrSlug, "delete");
      void Promise.allSettled([reload(resource), refreshDashboard()]);
    },
    [applyRow, reload, refreshDashboard]
  );

  const setResourcePublished = useCallback(
    async (resource: ResourceKey, idOrSlug: string, isPublished: boolean) => {
      const updated = await adminApi.setPublished(resource, idOrSlug, isPublished);
      applyRow(resource, rowKey(updated), "update", updated);
      await refreshDashboard();
    },
    [applyRow, refreshDashboard]
  );

  // ── Single-document mutators ─────────────────────────────

  const saveSettings = useCallback(async (body: Record<string, unknown>) => {
    const saved = await adminApi.settings.save(body);
    setSettings((prev) => ({ ...(prev ?? ({} as SettingsDoc)), ...saved }) as SettingsDoc);
  }, []);

  const saveAbout = useCallback(async (body: Record<string, unknown>) => {
    const saved = await adminApi.about.save(body);
    setAbout((prev) => ({ ...(prev ?? ({} as AboutDoc)), ...saved }) as AboutDoc);
  }, []);

  const saveHome = useCallback(async (body: Record<string, unknown>) => {
    const saved = await adminApi.home.save(body);
    setHome((prev) => ({ ...(prev ?? ({} as HomeDoc)), ...saved }) as HomeDoc);
  }, []);

  // ── Admin-account mutators ──────────────────────────────

  const createAdmin: AdminContentValue["createAdmin"] = useCallback(
    async (body) => {
      const created = await adminApi.admins.create(body);
      setAdmins((prev) => [...prev, created]);
    },
    []
  );

  const updateAdmin: AdminContentValue["updateAdmin"] = useCallback(
    async (id, body) => {
      const updated = await adminApi.admins.update(id, body);
      setAdmins((prev) => prev.map((a) => (a.id === id ? { ...a, ...updated } : a)));
    },
    []
  );

  const removeAdmin = useCallback(async (id: string) => {
    await adminApi.admins.remove(id);
    setAdmins((prev) => prev.filter((a) => a.id !== id));
  }, []);

  // ── Message mutators ────────────────────────────────────

  const markMessage = useCallback(async (id: string, isRead: boolean) => {
    const updated = await adminApi.messages.update(id, isRead);
    setMessages((prev) => prev.map((m) => (m.id === id ? updated : m)));
    await refreshDashboard();
  }, [refreshDashboard]);

  const deleteMessage = useCallback(async (id: string) => {
    await adminApi.messages.remove(id);
    setMessages((prev) => prev.filter((m) => m.id !== id));
    // Dashboard totals refresh in the background; the inbox updates instantly.
    void refreshDashboard();
  }, [refreshDashboard]);

  // ── Derived helpers ─────────────────────────────────────

  const rowsFor = useCallback(
    (resource: ResourceKey): AdminRow[] => {
      switch (resource) {
        case "people":
          return people;
        case "projects":
          return projects;
        case "publications":
          return publications;
        case "research-areas":
          return researchAreas;
        case "news":
          return news;
        case "gallery":
          return gallery;
      }
    },
    [people, projects, publications, researchAreas, news, gallery]
  );

  const refOptions = useMemo<Record<string, RefOption[]>>(
    () => ({
      people: people.map((r) => ({
        value: rowKey(r),
        label: String(r.name ?? r.id ?? ""),
      })),
      projects: projects.map((r) => ({
        value: rowKey(r),
        label: String(r.title ?? r.id ?? ""),
      })),
      publications: publications.map((r) => ({
        value: rowKey(r),
        label: String(r.title ?? r.id ?? ""),
      })),
      areas: researchAreas.map((r) => ({
        value: rowKey(r),
        label: String(r.name ?? r.id ?? ""),
      })),
    }),
    [people, projects, publications, researchAreas]
  );

  const value: AdminContentValue = {
    loading,
    error,
    people,
    projects,
    publications,
    researchAreas,
    news,
    gallery,
    settings,
    about,
    home,
    admins,
    messages,
    dashboard,
    rowsFor,
    refOptions,
    reload,
    createResource,
    updateResource,
    deleteResource,
    setResourcePublished,
    saveSettings,
    saveAbout,
    saveHome,
    createAdmin,
    updateAdmin,
    removeAdmin,
    markMessage,
    deleteMessage,
  };

  return (
    <AdminContentContext.Provider value={value}>
      {children}
    </AdminContentContext.Provider>
  );
}

export function useAdminContent(): AdminContentValue {
  const ctx = useContext(AdminContentContext);
  if (!ctx) {
    throw new Error("useAdminContent must be used inside <AdminContentProvider>");
  }
  return ctx;
}
