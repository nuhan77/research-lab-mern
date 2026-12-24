
"use client";

import type {
  AboutContent,
  HomeContent,
  SiteSettings,
} from "@/api";

import {
  adminRequest,
  request,
} from "./client";

/* ============================================================
   TYPES
   ============================================================ */

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: "superadmin" | "admin";
  isActive?: boolean;
  lastLoginAt?: string;
}

export interface DashboardData {
  people: {
    total: number;
    published: number;
  };

  projects: {
    total: number;
    published: number;
  };

  publications: {
    total: number;
    published: number;
  };

  researchAreas: {
    total: number;
    published: number;
  };

  news: {
    total: number;
    published: number;
  };

  gallery: {
    total: number;
    published: number;
  };

  messages: {
    unread: number;
  };
}

export interface ContactMessageItem {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  isRead: boolean;
  readAt?: string;
  createdAt: string;
}

export interface UploadedImage {
  url: string;
  publicId: string;
  width?: number;
  height?: number;
  format?: string;
  bytes?: number;
}

export type AdminResource =
  | "research-areas"
  | "projects"
  | "publications"
  | "people"
  | "news"
  | "gallery";

export interface AdminRow {
  _id: string;
  id?: string;
  slug?: string;
  title?: string;
  name?: string;
  isPublished: boolean;
  ordering?: number;
  [key: string]: unknown;
}


/* ============================================================
   REORDER TYPES
   ============================================================ */

export interface ReorderRequest {
  ordering: number;
  expectedCount: number;
}

export interface ReorderResponse {
  success: boolean;

  // Final zero-based position.
  ordering: number;

  // Total records after the reorder.
  total: number;
}


/* ============================================================
   ADMIN API
   ============================================================ */

export const adminApi = {

  /* ==========================================================
     AUTHENTICATION
     ========================================================== */

  login: (
    email: string,
    password: string
  ) =>
    request<{
      token: string;
      admin: AdminUser;
    }>("/auth/login", {
      method: "POST",
      body: JSON.stringify({
        email,
        password,
      }),
    }),

  me: () =>
    adminRequest<AdminUser>("/me"),

  dashboard: () =>
    adminRequest<DashboardData>("/dashboard"),


  /* ==========================================================
     GENERIC CRUD
     ========================================================== */

  list: <T = AdminRow>(
    resource: AdminResource
  ) =>
    adminRequest<T[]>(
      `/${resource}`
    ),

  get: <T = AdminRow>(
    resource: AdminResource,
    idOrSlug: string
  ) =>
    adminRequest<T>(
      `/${resource}/${encodeURIComponent(idOrSlug)}`
    ),

  create: <T = AdminRow>(
    resource: AdminResource,
    body: unknown
  ) =>
    adminRequest<T>(
      `/${resource}`,
      {
        method: "POST",
        body: JSON.stringify(body),
      }
    ),

  update: <T = AdminRow>(
    resource: AdminResource,
    idOrSlug: string,
    body: unknown
  ) =>
    adminRequest<T>(
      `/${resource}/${encodeURIComponent(idOrSlug)}`,
      {
        method: "PUT",
        body: JSON.stringify(body),
      }
    ),

  remove: (
    resource: AdminResource,
    idOrSlug: string
  ) =>
    adminRequest<void>(
      `/${resource}/${encodeURIComponent(idOrSlug)}`,
      {
        method: "DELETE",
      }
    ),

  setPublished: <T = AdminRow>(
    resource: AdminResource,
    idOrSlug: string,
    isPublished: boolean
  ) =>
    adminRequest<T>(
      `/${resource}/${encodeURIComponent(idOrSlug)}/publish`,
      {
        method: "PATCH",
        body: JSON.stringify({
          isPublished,
        }),
      }
    ),


  /* ==========================================================
     SHARED REORDER SYSTEM
     ========================================================== */

  /**
   * Performs a database-backed swap.
   *
   * resource:
   *   The collection being reordered.
   *
   * id:
   *   MongoDB document _id of the selected record.
   *
   * ordering:
   *   Destination position (zero-based).
   *
   * expectedCount:
   *   Total number of records currently loaded by the frontend.
   *
   * The backend checks expectedCount against MongoDB before
   * allowing the reorder.
   *
   * Example:
   *
   * adminApi.reorder(
   *   "people",
   *   person._id,
   *   4,
   *   12
   * );
   *
   * The person moves to position 5, swapping with the
   * record currently occupying position 5.
   */

  reorder: (
    resource: AdminResource,
    id: string,
    ordering: number,
    expectedCount: number
  ) =>
    adminRequest<ReorderResponse>(
      `/${resource}/${encodeURIComponent(id)}/reorder`,
      {
        method: "PATCH",

        body: JSON.stringify({
          ordering,
          expectedCount,
        }),
      }
    ),


  /* ==========================================================
     SETTINGS
     ========================================================== */

  settings: {
    get: () =>
      adminRequest<
        SiteSettings & {
          isPublished?: boolean;
        }
      >("/settings"),

    save: (body: unknown) =>
      adminRequest<SiteSettings>(
        "/settings",
        {
          method: "PUT",
          body: JSON.stringify(body),
        }
      ),
  },


  /* ==========================================================
     ABOUT
     ========================================================== */

  about: {
    get: () =>
      adminRequest<
        AboutContent & {
          isPublished?: boolean;
        }
      >("/about"),

    save: (body: unknown) =>
      adminRequest<AboutContent>(
        "/about",
        {
          method: "PUT",
          body: JSON.stringify(body),
        }
      ),
  },


  /* ==========================================================
     HOME
     ========================================================== */

  home: {
    get: () =>
      adminRequest<
        HomeContent & {
          isPublished?: boolean;
        }
      >("/home"),

    save: (body: unknown) =>
      adminRequest<HomeContent>(
        "/home",
        {
          method: "PUT",
          body: JSON.stringify(body),
        }
      ),
  },


  /* ==========================================================
     IMAGE UPLOADS
     ========================================================== */

  uploads: {
    image: (
      file: File,
      scope: string
    ) => {
      const form = new FormData();

      form.append("file", file);
      form.append("scope", scope);

      return adminRequest<UploadedImage>(
        "/uploads/image",
        {
          method: "POST",
          body: form,
        }
      );
    },
  },


  /* ==========================================================
     CONTACT MESSAGES
     ========================================================== */

  messages: {
    list: () =>
      adminRequest<ContactMessageItem[]>(
        "/messages"
      ),

    update: (
      id: string,
      isRead: boolean
    ) =>
      adminRequest<ContactMessageItem>(
        `/messages/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify({
            isRead,
          }),
        }
      ),

    remove: (id: string) =>
      adminRequest<void>(
        `/messages/${id}`,
        {
          method: "DELETE",
        }
      ),
  },


  /* ==========================================================
     ADMIN USERS
     ========================================================== */

  admins: {
    list: () =>
      adminRequest<AdminUser[]>(
        "/admins"
      ),

    create: (body: {
      name: string;
      email: string;
      password: string;
      role?: string;
    }) =>
      adminRequest<AdminUser>(
        "/admins",
        {
          method: "POST",
          body: JSON.stringify(body),
        }
      ),

    update: (
      id: string,
      body: {
        name?: string;
        role?: string;
        isActive?: boolean;
        password?: string;
      }
    ) =>
      adminRequest<AdminUser>(
        `/admins/${id}`,
        {
          method: "PATCH",
          body: JSON.stringify(body),
        }
      ),

    remove: (id: string) =>
      adminRequest<void>(
        `/admins/${id}`,
        {
          method: "DELETE",
        }
      ),
  },
};
