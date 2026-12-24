
import {
  Router,
  type NextFunction,
  type Request,
  type Response,
} from "express";

import rateLimit from "express-rate-limit";
import type { ZodTypeAny } from "zod";

import { validate } from "../middleware/validate";
import { requireAuth } from "../middleware/auth";

import {
  aboutBody,
  adminUpdateBody,
  contactBody,
  homeBody,
  loginSchema,
  newsBody,
  personBody,
  publicationBody,
  galleryBody,
  settingsBody,
} from "../validation/schemas";

import {
  createAdminHandler,
  updateAdmin,
  deleteAdmin,
  listAdmins,
  login,
  logout,
  meFull,
} from "../controllers/auth";

import { dashboard } from "../controllers/dashboard";

import {
  imageUploadMiddleware,
  uploadImage,
} from "../controllers/uploads";

import {
  getSettingsPublic,
  getSettingsAdmin,
  saveSettings,
  getAboutPublic,
  getAboutAdmin,
  saveAbout,
  getHomePublic,
  getHomeAdmin,
  saveHome,
} from "../controllers/singleDoc";

import {
  people,
  projects,
  publications,
  areas,
  news,
  gallery,

  // Shared ordering controllers
  reorderPeople,
  reorderProjects,
  reorderPublications,
  reorderAreas,
  reorderNews,
  reorderGallery,

  // Contact messages
  listMessages,
  updateMessage,
  deleteMessage,
  submitContact,
} from "../controllers/resources";


/* ============================================================
   MAIN API ROUTER
   ============================================================ */

export const apiRouter = Router();


/* ============================================================
   GLOBAL RATE LIMITING
   ============================================================ */

apiRouter.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 600,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  })
);


/* ============================================================
   HEALTH CHECK
   ============================================================ */

apiRouter.get("/health", (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: "research-lab-api",
    time: new Date().toISOString(),
  });
});


/* ============================================================
   AUTHENTICATION
   ============================================================ */

apiRouter.post(
  "/auth/login",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 20,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
  login
);

apiRouter.post("/auth/logout", logout);


/* ============================================================
   PUBLIC CONTACT FORM
   ============================================================ */

apiRouter.post(
  "/contact",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 8,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
  validate({ body: contactBody }),
  submitContact
);


/* ============================================================
   PUBLIC SINGLE DOCUMENTS
   ============================================================ */

apiRouter.get("/settings", getSettingsPublic);
apiRouter.get("/about", getAboutPublic);
apiRouter.get("/home", getHomePublic);


/* ============================================================
   PUBLIC COLLECTIONS
   ============================================================ */

// Research Areas
apiRouter.get("/research-areas", areas.publicList);
apiRouter.get("/research-areas/:id", areas.publicGet);

// Projects
apiRouter.get("/projects", projects.publicList);
apiRouter.get("/projects/:id", projects.publicGet);

// Publications
apiRouter.get("/publications", publications.publicList);
apiRouter.get("/publications/:id", publications.publicGet);

// People
apiRouter.get("/people", people.publicList);
apiRouter.get("/people/:id", people.publicGet);

// News
apiRouter.get("/news", news.publicList);
apiRouter.get("/news/:id", news.publicGet);

// Gallery
apiRouter.get("/gallery", gallery.publicList);


/* ============================================================
   ADMIN ROUTER
   ============================================================ */

const adminRouter = Router();

// All routes below this point require authentication.
adminRouter.use(requireAuth);


/* ============================================================
   ADMIN DASHBOARD
   ============================================================ */

adminRouter.get("/dashboard", dashboard);
adminRouter.get("/me", meFull);


/* ============================================================
   IMAGE UPLOADS
   ============================================================ */

adminRouter.post(
  "/uploads/image",
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 120,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  }),
  imageUploadMiddleware,
  uploadImage
);


/* ============================================================
   ADMIN SINGLE DOCUMENTS
   ============================================================ */

// Settings
adminRouter.get("/settings", getSettingsAdmin);

adminRouter.put(
  "/settings",
  validate({ body: settingsBody }),
  saveSettings
);

// About
adminRouter.get("/about", getAboutAdmin);

adminRouter.put(
  "/about",
  validate({ body: aboutBody }),
  saveAbout
);

// Home
adminRouter.get("/home", getHomeAdmin);

adminRouter.put(
  "/home",
  validate({ body: homeBody }),
  saveHome
);


/* ============================================================
   SHARED ADMIN COLLECTION ROUTES
   ============================================================ */

interface CrudHandlers {
  publicList: unknown;
  publicGet: unknown;
  adminList: unknown;
  adminGet: unknown;
  adminCreate: unknown;
  adminUpdate: unknown;
  setPublished: unknown;
  adminDelete: unknown;
}

type ReorderHandler = unknown;

/**
 * Mounts standard admin CRUD endpoints and, optionally,
 * the dedicated reorder endpoint.
 *
 * All endpoints inherit requireAuth from adminRouter.
 */
function mountAdminCollection(
  path: string,
  collection: CrudHandlers,
  bodySchema?: ZodTypeAny,
  reorderHandler?: ReorderHandler
) {
  const validators = bodySchema
    ? [
        validate({ body: bodySchema }) as (
          req: Request,
          res: Response,
          next: NextFunction
        ) => void,
      ]
    : [];

  // List
  adminRouter.get(
    `/${path}`,
    collection.adminList as never
  );

  // Create
  adminRouter.post(
    `/${path}`,
    ...validators,
    collection.adminCreate as never
  );

  // Get one
  adminRouter.get(
    `/${path}/:id`,
    collection.adminGet as never
  );

  // Update content
  adminRouter.put(
    `/${path}/:id`,
    ...validators,
    collection.adminUpdate as never
  );

  // Reorder (dedicated swap operation)
  if (reorderHandler) {
    adminRouter.patch(
      `/${path}/:id/reorder`,
      reorderHandler as never
    );
  }

  // Publish / draft
  adminRouter.patch(
    `/${path}/:id/publish`,
    collection.setPublished as never
  );

  // Delete
  adminRouter.delete(
    `/${path}/:id`,
    collection.adminDelete as never
  );
}


/* ============================================================
   REGISTER ALL ADMIN COLLECTIONS
   ============================================================ */

// Research Areas
mountAdminCollection(
  "research-areas",
  areas,
  undefined,
  reorderAreas
);

// Projects
mountAdminCollection(
  "projects",
  projects,
  undefined,
  reorderProjects
);

// Publications
mountAdminCollection(
  "publications",
  publications,
  publicationBody,
  reorderPublications
);

// People
mountAdminCollection(
  "people",
  people,
  personBody,
  reorderPeople
);

// News
mountAdminCollection(
  "news",
  news,
  newsBody,
  reorderNews
);

// Gallery
mountAdminCollection(
  "gallery",
  gallery,
  galleryBody,
  reorderGallery
);


/* ============================================================
   CONTACT MESSAGE MANAGEMENT
   ============================================================ */

adminRouter.get("/messages", listMessages);

adminRouter.patch(
  "/messages/:id",
  updateMessage
);

adminRouter.delete(
  "/messages/:id",
  deleteMessage
);


/* ============================================================
   ADMIN USER MANAGEMENT
   ============================================================ */

// Superadmin permissions are enforced inside these controllers.

adminRouter.get(
  "/admins",
  ...(listAdmins as never[])
);

adminRouter.post(
  "/admins",
  ...createAdminHandler
);

adminRouter.patch(
  "/admins/:id",
  ...(updateAdmin as never[])
);

adminRouter.delete(
  "/admins/:id",
  ...(deleteAdmin as never[])
);


/* ============================================================
   MOUNT ADMIN ROUTER
   ============================================================ */

apiRouter.use("/admin", adminRouter);
