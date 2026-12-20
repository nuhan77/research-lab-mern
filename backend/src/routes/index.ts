import { Router, type NextFunction, type Request, type Response } from "express";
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

import { createAdminHandler, updateAdmin, deleteAdmin, listAdmins, login, logout, meFull } from "../controllers/auth";
import { dashboard } from "../controllers/dashboard";
import { imageUploadMiddleware, uploadImage } from "../controllers/uploads";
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
  listMessages,
  updateMessage,
  deleteMessage,
  submitContact,
} from "../controllers/resources";

export const apiRouter = Router();

// Basic abuse protection for every API route.
apiRouter.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 600,
    standardHeaders: "draft-7",
    legacyHeaders: false,
  })
);

apiRouter.get("/health", (_req: Request, res: Response) => {
  res.json({
    ok: true,
    service: "research-lab-api",
    time: new Date().toISOString(),
  });
});

// ── Auth ─────────────────────────────────────────────────
apiRouter.post(
  "/auth/login",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 20, standardHeaders: "draft-7", legacyHeaders: false }),
  login
);
apiRouter.post("/auth/logout", logout);

// ── Public: contact form ─────────────────────────────────
apiRouter.post(
  "/contact",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 8, standardHeaders: "draft-7", legacyHeaders: false }),
  validate({ body: contactBody }),
  submitContact
);

// ── Public: single documents ─────────────────────────────
apiRouter.get("/settings", getSettingsPublic);
apiRouter.get("/about", getAboutPublic);
apiRouter.get("/home", getHomePublic);

// ── Public: collections (published only) ─────────────────
apiRouter.get("/research-areas", areas.publicList);
apiRouter.get("/research-areas/:id", areas.publicGet);

apiRouter.get("/projects", projects.publicList);
apiRouter.get("/projects/:id", projects.publicGet);

apiRouter.get("/publications", publications.publicList);
apiRouter.get("/publications/:id", publications.publicGet);

apiRouter.get("/people", people.publicList);
apiRouter.get("/people/:id", people.publicGet);

apiRouter.get("/news", news.publicList);
apiRouter.get("/news/:id", news.publicGet);

apiRouter.get("/gallery", gallery.publicList);

// ── Admin (JWT protected) ────────────────────────────────
const adminRouter = Router();
adminRouter.use(requireAuth);

adminRouter.get("/dashboard", dashboard);
adminRouter.get("/me", meFull);

// Image uploads (Cloudinary). Authenticated + modestly rate-limited.
adminRouter.post(
  "/uploads/image",
  rateLimit({ windowMs: 15 * 60 * 1000, limit: 120, standardHeaders: "draft-7", legacyHeaders: false }),
  imageUploadMiddleware,
  uploadImage
);

// Single documents
adminRouter.get("/settings", getSettingsAdmin);
adminRouter.put("/settings", validate({ body: settingsBody }), saveSettings);
adminRouter.get("/about", getAboutAdmin);
adminRouter.put("/about", validate({ body: aboutBody }), saveAbout);
adminRouter.get("/home", getHomeAdmin);
adminRouter.put("/home", validate({ body: homeBody }), saveHome);

// Collections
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

function mountAdminCollection(path: string, c: CrudHandlers, bodySchema?: ZodTypeAny) {
  const validators = bodySchema
    ? [validate({ body: bodySchema }) as (req: Request, res: Response, next: NextFunction) => void]
    : [];
  adminRouter.get(`/${path}`, c.adminList as never);
  adminRouter.post(`/${path}`, ...validators, c.adminCreate as never);
  adminRouter.get(`/${path}/:id`, c.adminGet as never);
  adminRouter.put(`/${path}/:id`, ...validators, c.adminUpdate as never);
  adminRouter.patch(`/${path}/:id/publish`, c.setPublished as never);
  adminRouter.delete(`/${path}/:id`, c.adminDelete as never);
}

mountAdminCollection("research-areas", areas);
mountAdminCollection("projects", projects);
mountAdminCollection("publications", publications, publicationBody);
mountAdminCollection("people", people, personBody);
mountAdminCollection("news", news, newsBody);
mountAdminCollection("gallery", gallery, galleryBody);

// Contact inbox
adminRouter.get("/messages", listMessages);
adminRouter.patch("/messages/:id", updateMessage);
adminRouter.delete("/messages/:id", deleteMessage);

// Admin management (superadmin actions enforced inside controllers)
adminRouter.get("/admins", ...(listAdmins as never[]));
adminRouter.post("/admins", ...createAdminHandler);
adminRouter.patch("/admins/:id", ...(updateAdmin as never[]));
adminRouter.delete("/admins/:id", ...(deleteAdmin as never[]));

apiRouter.use("/admin", adminRouter);
