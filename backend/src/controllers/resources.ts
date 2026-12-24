
import { TeamMember } from "../models/TeamMember";
import { Project } from "../models/Project";
import { Publication } from "../models/Publication";
import { ResearchArea } from "../models/ResearchArea";
import { Announcement } from "../models/Announcement";
import { GalleryImage } from "../models/GalleryImage";
import { ContactMessage } from "../models/ContactMessage";

import {
  serializeTeamMember,
  serializeProject,
  serializePublication,
  serializeResearchArea,
  serializeAnnouncement,
  serializeGalleryImage,
} from "../utils/serialize";

import {
  mapPersonRefs,
  mapProjectRefs,
  mapAreaRefs,
  mapPublicationRefs,
  mapNewsRefs,
  applyAreaRelations,
  syncResearchAreaLinks,
  cleanupOnPersonDelete,
  cleanupOnProjectDelete,
  cleanupOnPublicationDelete,
  cleanupOnAreaDelete,
} from "../services/refs";

import {
  makeCrud,
  createReorderHandler,
} from "./crud";

import type { Request, Response } from "express";
import { asyncHandler, ApiError } from "../utils/errors";

/* ============================================================
   SHARED REORDER CONTROLLERS
   ============================================================ */

/**
 * These handlers all use the same implementation from crud.ts.
 *
 * Reordering is performed using MongoDB _id.
 *
 * Request:
 * PATCH /admin/:resource/:id/reorder
 *
 * Body:
 * {
 *   "ordering": 4,
 *   "expectedCount": 12
 * }
 *
 * ordering      = zero-based destination
 * expectedCount = number of records currently loaded by frontend
 *
 * The backend validates expectedCount against MongoDB.
 *
 * If the collection changed since the frontend loaded it,
 * the operation is rejected and the frontend must reload.
 */

export const reorderPeople =
  createReorderHandler(TeamMember);

export const reorderProjects =
  createReorderHandler(Project);

export const reorderPublications =
  createReorderHandler(Publication);

export const reorderAreas =
  createReorderHandler(ResearchArea);

export const reorderNews =
  createReorderHandler(Announcement);

export const reorderGallery =
  createReorderHandler(GalleryImage);


/* ============================================================
   NORMAL UPDATE PROTECTION
   ============================================================ */

/**
 * Ordering is managed exclusively by the reorder endpoint.
 *
 * Normal PUT requests must not change ordering.
 */
function stripOrderingFromUpdate(
  body: Record<string, any>
) {
  const {
    ordering: _ignoredOrdering,
    ...safeBody
  } = body ?? {};

  return safeBody;
}


/* ============================================================
   PEOPLE
   ============================================================ */

export const people = makeCrud({
  model: TeamMember,

  serialize: serializeTeamMember,

  searchFields: [
    "name",
    "email",
    "category",
    "position",
  ],

  slugSource: (body) =>
    String(body.name ?? "member"),

  populate: [
    "supervisor",
    "supervisedStudents",
  ],

  mapRefs: (body) =>
    mapPersonRefs(body),

  imageFields: ["image"],

  defaultSort: {
    ordering: 1,
    _id: 1,
  },

  sortableFields: [
    "name",
    "category",
    "ordering",
    "joinedDate",
  ],

  beforeUpdate: stripOrderingFromUpdate,

  // Cleanup related references after successful deletion.
  // Ordering normalization is handled by crud.ts.
  afterDelete: cleanupOnPersonDelete,
});


/* ============================================================
   PROJECTS
   ============================================================ */

export const projects = makeCrud({
  model: Project,

  serialize: serializeProject,

  searchFields: [
    "title",
    "category",
    "funding",
  ],

  slugSource: (body) =>
    String(body.title ?? "project"),

  populate: [
    "supervisor",
    "teamMembers",
    "publications",
    "researchArea",
  ],

  mapRefs: (body) =>
    mapProjectRefs(body),

  imageFields: [
    "thumbnail",
    "images",
  ],

  defaultSort: {
    ordering: 1,
    _id: 1,
  },

  sortableFields: [
    "title",
    "status",
    "startDate",
    "ordering",
  ],

  beforeUpdate: stripOrderingFromUpdate,

  afterCreate: async () => {
    await syncResearchAreaLinks();
  },

  afterUpdate: async () => {
    await syncResearchAreaLinks();
  },

  afterDelete: cleanupOnProjectDelete,
});


/* ============================================================
   PUBLICATIONS
   ============================================================ */

export const publications = makeCrud({
  model: Publication,

  serialize: serializePublication,

  searchFields: [
    "title",
    "journal",
    "authors",
    "keywords",
    "doi",
  ],

  slugSource: (body) =>
    String(body.title ?? "publication"),

  populate: [
    "researchArea",
    "projectId",
    "relatedPublications",
    "authors",
  ],

  mapRefs: (body) =>
    mapPublicationRefs(body),

  defaultSort: {
    ordering: 1,
    year: -1,
    _id: 1,
  },

  sortableFields: [
    "title",
    "year",
    "journal",
    "ordering",
  ],

  beforeUpdate: stripOrderingFromUpdate,

  afterCreate: async () => {
    await syncResearchAreaLinks();
  },

  afterUpdate: async () => {
    await syncResearchAreaLinks();
  },

  afterDelete: cleanupOnPublicationDelete,
});


/* ============================================================
   RESEARCH AREAS
   ============================================================ */

export const areas = makeCrud({
  model: ResearchArea,

  serialize: serializeResearchArea,

  searchFields: [
    "name",
    "shortDescription",
    "keywords",
  ],

  slugSource: (body) =>
    String(body.name ?? "research-area"),

  populate: [
    "teamMembers",
    "relatedProjects",
    "relatedPublications",
  ],

  mapRefs: (body) =>
    mapAreaRefs(body),

  imageFields: ["images"],

  defaultSort: {
    ordering: 1,
    _id: 1,
  },

  sortableFields: [
    "name",
    "ordering",
  ],

  beforeUpdate: async (body, doc) => {
    const safeBody =
      stripOrderingFromUpdate(body);

    await applyAreaRelations(
      doc._id,
      safeBody.relatedProjects,
      safeBody.relatedPublications
    );

    return safeBody;
  },

  afterCreate: async (doc) => {
    await applyAreaRelations(
      doc._id,
      doc.relatedProjects,
      doc.relatedPublications
    );

    await syncResearchAreaLinks();
  },

  afterUpdate: async () => {
    await syncResearchAreaLinks();
  },

  afterDelete: cleanupOnAreaDelete,
});


/* ============================================================
   NEWS / ANNOUNCEMENTS
   ============================================================ */

export const news = makeCrud({
  model: Announcement,

  serialize: serializeAnnouncement,

  searchFields: [
    "title",
    "author",
    "category",
    "tags",
    "shortDescription",
  ],

  slugSource: (body) =>
    String(body.title ?? "news"),

  populate: [
    "relatedProjects",
    "relatedPublications",
    "relatedPeople",
    "relatedResearchAreas",
  ],

  mapRefs: (body) =>
    mapNewsRefs(body),

  // Stable internal identifier used by the frontend.
  beforeCreate: (_body, slug) => ({
    code: slug,
  }),

  imageFields: ["image"],

  defaultSort: {
    ordering: 1,
    _id: 1,
  },

  sortableFields: [
    "title",
    "date",
    "category",
    "ordering",
  ],

  beforeUpdate: stripOrderingFromUpdate,
});


/* ============================================================
   GALLERY
   ============================================================ */

export const gallery = makeCrud({
  model: GalleryImage,

  serialize: serializeGalleryImage,

  searchFields: [
    "caption",
    "slug",
  ],

  slugSource: (body) =>
    String(body.caption ?? "").trim() ||
    "gallery-photo",

  imageFields: ["image"],

  defaultSort: {
    ordering: 1,
    _id: 1,
  },

  sortableFields: [
    "caption",
    "ordering",
  ],

  beforeUpdate: stripOrderingFromUpdate,
});


/* ============================================================
   CONTACT MESSAGES
   ============================================================ */

/**
 * GET /messages
 *
 * Optional query:
 * ?read=true
 * ?read=false
 */
export const listMessages = asyncHandler(
  async (req: Request, res: Response) => {
    const read = req.query.read;

    const filter: Record<string, unknown> = {};

    if (
      read !== undefined &&
      read !== "true" &&
      read !== "false"
    ) {
      throw ApiError.badRequest(
        "The read filter must be true or false."
      );
    }

    if (read === "true") {
      filter.isRead = true;
    }

    if (read === "false") {
      filter.isRead = false;
    }

    const docs = await ContactMessage.find(filter)
      .sort({
        createdAt: -1,
        _id: -1,
      });

    res.json(
      docs.map((doc) => ({
        id: String(doc._id),
        name: doc.name,
        email: doc.email,
        subject: doc.subject,
        message: doc.message,
        isRead: doc.isRead,
        readAt: doc.readAt,
        createdAt: doc.createdAt,
      }))
    );
  }
);


/**
 * PATCH /messages/:id
 *
 * Update read/unread status.
 */
export const updateMessage = asyncHandler(
  async (req: Request, res: Response) => {
    const doc = await ContactMessage.findById(
      req.params.id
    );

    if (!doc) {
      throw ApiError.notFound(
        "Message not found."
      );
    }

    const { isRead } = req.body as {
      isRead?: unknown;
    };

    if (typeof isRead !== "boolean") {
      throw ApiError.badRequest(
        "isRead must be a boolean."
      );
    }

    doc.isRead = isRead;
    doc.readAt = isRead
      ? new Date()
      : undefined;

    await doc.save();

    res.json({
      id: String(doc._id),
      name: doc.name,
      email: doc.email,
      subject: doc.subject,
      message: doc.message,
      isRead: doc.isRead,
      readAt: doc.readAt,
      createdAt: doc.createdAt,
    });
  }
);


/**
 * DELETE /messages/:id
 */
export const deleteMessage = asyncHandler(
  async (req: Request, res: Response) => {
    const doc = await ContactMessage.findByIdAndDelete(
      req.params.id
    );

    if (!doc) {
      throw ApiError.notFound(
        "Message not found."
      );
    }

    res.status(204).end();
  }
);


/**
 * POST /api/contact
 *
 * Public contact form submission.
 */
export const submitContact = asyncHandler(
  async (req: Request, res: Response) => {
    const body = req.body ?? {};

    const name =
      typeof body.name === "string"
        ? body.name.trim()
        : "";

    const email =
      typeof body.email === "string"
        ? body.email.trim()
        : "";

    const subject =
      typeof body.subject === "string"
        ? body.subject.trim()
        : "";

    const message =
      typeof body.message === "string"
        ? body.message.trim()
        : "";

    if (!name || !email || !subject || !message) {
      throw ApiError.badRequest(
        "Name, email, subject, and message are required."
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      throw ApiError.badRequest(
        "Please provide a valid email address."
      );
    }

    const doc = await ContactMessage.create({
      name,
      email,
      subject,
      message,
    });

    res.status(201).json({
      ok: true,
      id: String(doc._id),
    });
  }
);
