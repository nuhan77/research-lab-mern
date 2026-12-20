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
import { makeCrud } from "./crud";
import type { Request, Response } from "express";
import { asyncHandler, ApiError } from "../utils/errors";

function orderingBeforeUpdate(Model: any) {
  return async (body: Record<string, any>, doc: any) => {
    const newOrderRaw = body.ordering;
    if (newOrderRaw === undefined || newOrderRaw === null || newOrderRaw === "") return body;

    const total = await Model.countDocuments();
    const maxOrder = Math.max(0, total - 1);
    const targetOrder = Math.min(Math.max(0, Math.floor(Number(newOrderRaw))), maxOrder);
    const currentOrder = Number(doc.ordering ?? 0);

    if (targetOrder === currentOrder) {
      body.ordering = targetOrder;
      return body;
    }

    if (targetOrder < currentOrder) {
      await Model.updateMany(
        { ordering: { $gte: targetOrder, $lt: currentOrder }, slug: { $ne: doc.slug } },
        { $inc: { ordering: 1 } }
      );
    } else {
      await Model.updateMany(
        { ordering: { $gt: currentOrder, $lte: targetOrder }, slug: { $ne: doc.slug } },
        { $inc: { ordering: -1 } }
      );
    }

    body.ordering = targetOrder;
    return body;
  };
}

// ── People (TeamMember) ─────────────────────────────────
export const people = makeCrud({
  model: TeamMember,
  serialize: serializeTeamMember,
  searchFields: ["name", "email", "category", "position"],
  slugSource: (b) => String(b.name ?? "member"),
  populate: ["supervisor", "supervisedStudents"],
  mapRefs: (b) => mapPersonRefs(b),
  afterDelete: cleanupOnPersonDelete,
  imageFields: ["image"],
  defaultSort: { ordering: 1 },
  sortableFields: ["name", "category", "ordering", "joinedDate"],
  beforeUpdate: orderingBeforeUpdate(TeamMember),
});

// ── Projects ────────────────────────────────────────────
export const projects = makeCrud({
  model: Project,
  serialize: serializeProject,
  searchFields: ["title", "category", "funding"],
  slugSource: (b) => String(b.title ?? "project"),
  populate: ["supervisor", "teamMembers", "publications", "researchArea"],
  mapRefs: (b) => mapProjectRefs(b),
  afterCreate: async () => {
    await syncResearchAreaLinks();
  },
  afterUpdate: async () => {
    await syncResearchAreaLinks();
  },
  afterDelete: async (slug, snapshot) => {
    await cleanupOnProjectDelete(slug, snapshot);
  },
  imageFields: ["thumbnail", "images"],
  defaultSort: { ordering: 1 },
  sortableFields: ["title", "status", "startDate", "ordering"],
  beforeUpdate: orderingBeforeUpdate(Project),
});

// ── Publications ────────────────────────────────────────
export const publications = makeCrud({
  model: Publication,
  serialize: serializePublication,
  searchFields: ["title", "journal", "authors", "keywords", "doi"],
  slugSource: (b) => String(b.title ?? "publication"),
  populate: ["researchArea", "projectId", "relatedPublications", "authors"],
  mapRefs: (b) => mapPublicationRefs(b),
  afterCreate: async () => {
    await syncResearchAreaLinks();
  },
  afterUpdate: async () => {
    await syncResearchAreaLinks();
  },
  afterDelete: async (slug, snapshot) => {
    await cleanupOnPublicationDelete(slug, snapshot);
  },
  defaultSort: { ordering: 1, year: -1 },
  sortableFields: ["title", "year", "journal", "ordering"],
  beforeUpdate: orderingBeforeUpdate(Publication),
});

// ── Research areas ──────────────────────────────────────
const areaOrdering = orderingBeforeUpdate(ResearchArea);

export const areas = makeCrud({
  model: ResearchArea,
  serialize: serializeResearchArea,
  searchFields: ["name", "shortDescription", "keywords"],
  slugSource: (b) => String(b.name ?? "research-area"),
  populate: ["teamMembers", "relatedProjects", "relatedPublications"],
  mapRefs: (b) => mapAreaRefs(b),
  afterCreate: async (doc) => {
    await applyAreaRelations(doc._id, doc.relatedProjects, doc.relatedPublications);
    await syncResearchAreaLinks();
  },
  afterUpdate: async () => {
    await syncResearchAreaLinks();
  },
  afterDelete: async (slug, snapshot) => {
    await cleanupOnAreaDelete(slug, snapshot);
  },
  imageFields: ["images"],
  defaultSort: { ordering: 1 },
  sortableFields: ["name", "ordering"],
  beforeUpdate: async (body, doc) => {
    const result = await areaOrdering(body, doc);
    await applyAreaRelations(doc._id, result.relatedProjects, result.relatedPublications);
    return result;
  },
});

// ── News / announcements ────────────────────────────────
export const news = makeCrud({
  model: Announcement,
  serialize: serializeAnnouncement,
  searchFields: ["title", "author", "category", "tags", "shortDescription"],
  slugSource: (b) => String(b.title ?? "news"),
  populate: ["relatedProjects", "relatedPublications", "relatedPeople", "relatedResearchAreas"],
  mapRefs: (b) => mapNewsRefs(b),
  // `code` is the stable internal id the frontend uses as `id`.
  beforeCreate: (_b, slug) => ({ code: slug }),
  imageFields: ["image"],
  defaultSort: { ordering: 1 },
  sortableFields: ["title", "date", "category", "ordering"],
  beforeUpdate: orderingBeforeUpdate(Announcement),
});

// ── Gallery images ────────────────────────────────────────
export const gallery = makeCrud({
  model: GalleryImage,
  serialize: serializeGalleryImage,
  searchFields: ["caption", "slug"],
  // Derive a readable slug from the caption; fall back to a plain name.
  slugSource: (b) => String(b.caption ?? "").trim() || "gallery-photo",
  imageFields: ["image"],
  defaultSort: { ordering: 1 },
  sortableFields: ["caption", "ordering"],
  beforeUpdate: orderingBeforeUpdate(GalleryImage),
});

// ── Contact messages (admin inbox) ──────────────────────

export const listMessages = asyncHandler(async (req: Request, res: Response) => {
  const { read } = req.query as Record<string, string>;
  const filter: Record<string, unknown> = {};
  if (read === "true") filter.isRead = true;
  if (read === "false") filter.isRead = false;

  const docs = await ContactMessage.find(filter).sort({ createdAt: -1 });
  res.json(
    docs.map((d) => ({
      id: String(d._id),
      name: d.name,
      email: d.email,
      subject: d.subject,
      message: d.message,
      isRead: d.isRead,
      readAt: d.readAt,
      createdAt: d.createdAt,
    }))
  );
});

export const updateMessage = asyncHandler(async (req: Request, res: Response) => {
  const doc = await ContactMessage.findById(req.params.id);
  if (!doc) throw ApiError.notFound("Message not found");
  const { isRead } = req.body as { isRead?: unknown };
  if (typeof isRead !== "boolean") throw ApiError.badRequest("isRead must be a boolean");
  doc.isRead = isRead;
  doc.readAt = isRead ? new Date() : undefined;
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
});

export const deleteMessage = asyncHandler(async (req: Request, res: Response) => {
  const doc = await ContactMessage.findByIdAndDelete(req.params.id);
  if (!doc) throw ApiError.notFound("Message not found");
  res.status(204).end();
});

/** POST /api/contact — public submission. */
export const submitContact = asyncHandler(async (req: Request, res: Response) => {
  const { name, email, subject, message } = req.body as {
    name: string;
    email: string;
    subject: string;
    message: string;
  };
  const doc = await ContactMessage.create({ name, email, subject, message });
  res.status(201).json({ ok: true, id: String(doc._id) });
});
