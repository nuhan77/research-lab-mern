import type { Model } from "mongoose";
import type { Request, Response } from "express";
import { ApiError, asyncHandler } from "../utils/errors";
import { resolveBySlug, uniqueSlug } from "../utils/resolve";
import { slugify } from "../utils/slugify";
import { cleanupManagedImages, collectImageUrls, removedImageUrls } from "../services/imageCleanup";

/**
 * Generic CRUD handlers for the slug-identified collections.
 *
 * Public endpoints only ever see published documents and are serialized
 * into the exact frontend shapes. Admin endpoints can see drafts and get
 * the full field set (plus ordering / isPublished / _id).
 *
 * Document payloads are plain JSON coming through Zod validation.
 */
export interface CrudConfig {
  model: Model<any>;
  serialize: (doc: any, mode: "public" | "admin") => unknown;
  searchFields: string[];
  /** Derive a slug when the client did not provide one. */
  slugSource: (body: Record<string, any>) => string;
  defaultSort: Record<string, 1 | -1>;
  sortableFields?: string[];
  populate?: string[];
  /** Convert slug-string relationships into ObjectId refs before save. */
  mapRefs?: (body: Record<string, any>) => Promise<Record<string, unknown>>;
  /** Hook run after a successful delete. Receives the deleted document
   *  snapshot so cascade cleanup can use its `_id`. */
  afterDelete?: (slug: string, snapshot?: any) => Promise<void>;
  /** Hooks run after create/update, before the response is populated. */
  afterCreate?: (doc: any) => Promise<void> | void;
  afterUpdate?: (doc: any) => Promise<void> | void;
  /** Extra fields set on create (e.g. news `code`). */
  beforeCreate?: (body: Record<string, any>, slug: string) => Promise<Record<string, unknown>> | Record<string, unknown>;
  /** Hook run before update; return modified body or throw to abort. */
  beforeUpdate?: (body: Record<string, any>, doc: any) => Promise<Record<string, unknown>> | Record<string, unknown>;
  /** Image URL fields managed by the admin uploader (cleaned up when replaced/removed/deleted). */
  imageFields?: string[];
}

function parseBool(v: unknown): boolean | undefined {
  if (v === "true") return true;
  if (v === "false") return false;
  return undefined;
}

export function makeCrud(cfg: CrudConfig) {
  const model = cfg.model;

  async function populate(doc: any) {
    if (cfg.populate) await doc.populate(cfg.populate);
  }

  /** GET /api/<resource> */
  const publicList = asyncHandler(async (_req: Request, res: Response) => {
    let q = model.find({ isPublished: true }).sort(cfg.defaultSort as any);
    if (cfg.populate) q = q.populate(cfg.populate);
    const docs = await q;
    res.json(docs.map((d: any) => cfg.serialize(d, "public")));
  });

  /** GET /api/<resource>/:id */
  const publicGet = asyncHandler(async (req: Request, res: Response) => {
    const doc: any = await resolveBySlug(model, req.params.id);
    if (!doc.isPublished) throw ApiError.notFound("Resource not found");
    await populate(doc);
    res.json(cfg.serialize(doc, "public"));
  });

  /** GET /api/admin/<resource> */
  const adminList = asyncHandler(async (req: Request, res: Response) => {
    const { q, published, featured, sort } = req.query as Record<string, string>;
    const filter: Record<string, unknown> = {};

    if (q && cfg.searchFields.length) {
      filter.$or = cfg.searchFields.map((field) => ({
        [field]: { $regex: q, $options: "i" },
      }));
    }
    const pub = parseBool(published);
    if (pub !== undefined) filter.isPublished = pub;
    const feat = parseBool(featured);
    if (feat !== undefined) filter.featured = feat;

    let sortOpt: Record<string, 1 | -1> = cfg.defaultSort;
    if (sort && cfg.sortableFields?.includes(sort.replace(/^-/, ""))) {
      sortOpt = { [sort.replace(/^-/, "")]: sort.startsWith("-") ? -1 : 1 };
    }

    let query = model.find(filter).sort(sortOpt as any);
    if (cfg.populate) query = query.populate(cfg.populate);
    const docs = await query;
    res.json(docs.map((d: any) => cfg.serialize(d, "admin")));
  });

  /** GET /api/admin/<resource>/:id */
  const adminGet = asyncHandler(async (req: Request, res: Response) => {
    const doc: any = await resolveBySlug(model, req.params.id);
    await populate(doc);
    res.json(cfg.serialize(doc, "admin"));
  });

  /** POST /api/admin/<resource> */
  const adminCreate = asyncHandler(async (req: Request, res: Response) => {
    const body: Record<string, any> = { ...req.body };

    // Slug is immutable/public: use the provided one or derive a unique one.
    let slug = typeof body.slug === "string" ? body.slug : "";
    if (!slug) slug = await uniqueSlug(model, slugify(cfg.slugSource(body)));
    body.slug = slug;

    if (cfg.mapRefs) Object.assign(body, await cfg.mapRefs(body));
    if (cfg.beforeCreate) Object.assign(body, await cfg.beforeCreate(body, slug));

    // Ordering: allow insert at 0..total (append when == total or unspecified).
    if (body.ordering !== undefined && body.ordering !== null && body.ordering !== "") {
      const total = await model.countDocuments();
      const target = Math.min(Math.max(0, Math.floor(Number(body.ordering))), total);
      await model.updateMany({ ordering: { $gte: target } }, { $inc: { ordering: 1 } });
      body.ordering = target;
    } else {
      const last: any = await model.findOne().sort({ ordering: -1 }).select("ordering");
      body.ordering = last ? (Number(last.ordering ?? 0) + 1) : 0;
    }

    const doc = await model.create(body);
    if (cfg.afterCreate) await cfg.afterCreate(doc);
    await populate(doc);
    res.status(201).json(cfg.serialize(doc, "admin"));
  });

  /** PUT /api/admin/<resource>/:id — full update; slug cannot change. */
  const adminUpdate = asyncHandler(async (req: Request, res: Response) => {
    const doc: any = await resolveBySlug(model, req.params.id);
    const body: Record<string, any> = { ...req.body };
    delete body.slug;
    delete body._id;

    if (cfg.mapRefs) Object.assign(body, await cfg.mapRefs(body));
    if (cfg.beforeUpdate) Object.assign(body, await cfg.beforeUpdate(body, doc));
    const previousImages = collectImageUrls(doc, cfg.imageFields);

    Object.assign(doc, body);
    await doc.save();
    if (cfg.afterUpdate) await cfg.afterUpdate(doc);
    if (previousImages.length > 0) {
      const removed = removedImageUrls(previousImages, collectImageUrls(doc, cfg.imageFields));
      if (removed.length > 0) await cleanupManagedImages(removed, doc._id);
    }
    await populate(doc);
    res.json(cfg.serialize(doc, "admin"));
  });

  /** PATCH /api/admin/<resource>/:id/publish */
  const setPublished = asyncHandler(async (req: Request, res: Response) => {
    const doc: any = await resolveBySlug(model, req.params.id);
    const { isPublished } = req.body as { isPublished?: unknown };
    if (typeof isPublished !== "boolean") {
      throw ApiError.badRequest("isPublished must be a boolean");
    }
    doc.isPublished = isPublished;
    await doc.save();
    await populate(doc);
    res.json(cfg.serialize(doc, "admin"));
  });

  /** DELETE /api/admin/<resource>/:id */
  const adminDelete = asyncHandler(async (req: Request, res: Response) => {
    const doc: any = await resolveBySlug(model, req.params.id);
    const slug: string = doc.slug;
    const snapshot = { _id: doc._id };
    const previousImages = collectImageUrls(doc, cfg.imageFields);
    await doc.deleteOne();
    if (cfg.afterDelete) await cfg.afterDelete(slug, snapshot);
    if (previousImages.length > 0) {
      // Best-effort Cloudinary cleanup runs after the response is sent so the
      // delete isn't held up by external image-hosting calls.
      void cleanupManagedImages(previousImages).catch((err) =>
        console.warn(
          "[cloudinary] background delete cleanup failed:",
          err instanceof Error ? err.message : err
        )
      );
    }
    res.status(204).end();
  });

  return {
    publicList,
    publicGet,
    adminList,
    adminGet,
    adminCreate,
    adminUpdate,
    setPublished,
    adminDelete,
  };
}
