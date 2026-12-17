import type { Request, Response } from "express";
import { SiteSettings } from "../models/SiteSettings";
import { About } from "../models/About";
import { HomeContent } from "../models/HomeContent";
import { ApiError, asyncHandler } from "../utils/errors";
import {
  serializeSettings,
  serializeAbout,
  serializeHome,
} from "../utils/serialize";
import { cleanupManagedImages, collectImageUrls, removedImageUrls } from "../services/imageCleanup";

/**
 * Single-document collections are managed through upserts: the first
 * PUT creates the document, subsequent PUTs update it. Public GETs only
 * return the document when it exists and is published; otherwise 404 so
 * the client can fall back to its bundled defaults.
 */

// ── SiteSettings ─────────────────────────────────────────

export const getSettingsPublic = asyncHandler(async (_req: Request, res: Response) => {
  const doc = await SiteSettings.findOne({ isPublished: true });
  if (!doc) throw ApiError.notFound("Site settings not found");
  res.json(serializeSettings(doc, "public"));
});

export const getSettingsAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const doc = await SiteSettings.findOne();
  if (!doc) throw ApiError.notFound("Site settings not found");
  res.json(serializeSettings(doc, "admin"));
});

export const saveSettings = asyncHandler(async (req: Request, res: Response) => {
  const data = req.body;
  const [doc, created] = await upsertSingle(SiteSettings, data, [
    "logoUrl",
    "faviconUrl",
    "ogImage",
  ]);
  res.status(created ? 201 : 200).json(serializeSettings(doc, "admin"));
});

// ── About ────────────────────────────────────────────────

export const getAboutPublic = asyncHandler(async (_req: Request, res: Response) => {
  const doc = await About.findOne({ isPublished: true });
  if (!doc) throw ApiError.notFound("About content not found");
  res.json(serializeAbout(doc, "public"));
});

export const getAboutAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const doc = await About.findOne();
  if (!doc) throw ApiError.notFound("About content not found");
  res.json(serializeAbout(doc, "admin"));
});

export const saveAbout = asyncHandler(async (req: Request, res: Response) => {
  const [doc, created] = await upsertSingle(About, req.body, ["image", "coverImage"]);
  res.status(created ? 201 : 200).json(serializeAbout(doc, "admin"));
});

// ── HomeContent ──────────────────────────────────────────

export const getHomePublic = asyncHandler(async (_req: Request, res: Response) => {
  const doc = await HomeContent.findOne({ isPublished: true });
  if (!doc) throw ApiError.notFound("Home content not found");
  res.json(serializeHome(doc, "public"));
});

export const getHomeAdmin = asyncHandler(async (_req: Request, res: Response) => {
  const doc = await HomeContent.findOne();
  if (!doc) throw ApiError.notFound("Home content not found");
  res.json(serializeHome(doc, "admin"));
});

export const saveHome = asyncHandler(async (req: Request, res: Response) => {
  const [doc, created] = await upsertSingle(HomeContent, req.body, ["heroImage"]);
  res.status(created ? 201 : 200).json(serializeHome(doc, "admin"));
});

// ── helper ───────────────────────────────────────────────

async function upsertSingle(
  model: any,
  data: Record<string, unknown>,
  imageFields: string[] = []
): Promise<[any, boolean]> {
  const existing = await model.findOne();
  if (!existing) {
    const created = await model.create(data);
    return [created, true];
  }
  const previousImages = collectImageUrls(existing, imageFields);
  const { _id, ...rest } = data as { _id?: unknown };
  Object.assign(existing, rest);
  await existing.save();
  if (previousImages.length > 0) {
    const removed = removedImageUrls(previousImages, collectImageUrls(existing, imageFields));
    if (removed.length > 0) await cleanupManagedImages(removed, existing._id);
  }
  return [existing, false];
}
