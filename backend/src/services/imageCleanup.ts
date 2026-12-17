import { TeamMember } from "../models/TeamMember";
import { Announcement } from "../models/Announcement";
import { Project } from "../models/Project";
import { ResearchArea } from "../models/ResearchArea";
import { HomeContent } from "../models/HomeContent";
import { About } from "../models/About";
import { SiteSettings } from "../models/SiteSettings";
import { destroyManagedImageUrl, managedPublicIdFromUrl } from "../config/cloudinary";

/**
 * Every collection/field that can hold an image URL. Used both for deciding
 * what to clean up and for avoiding deletion of an image that another document
 * still references.
 */
const IMAGE_REFERENCES: { model: any; fields: string[] }[] = [
  { model: TeamMember, fields: ["image"] },
  { model: Announcement, fields: ["image"] },
  { model: Project, fields: ["thumbnail", "images"] },
  { model: ResearchArea, fields: ["images"] },
  { model: HomeContent, fields: ["heroImage"] },
  { model: About, fields: ["image", "coverImage"] },
  { model: SiteSettings, fields: ["logoUrl", "faviconUrl", "ogImage"] },
];

/** Read image URL value(s) from a document for the given managed fields. */
export function collectImageUrls(doc: any, fields: string[] | undefined): string[] {
  if (!fields || fields.length === 0 || !doc) return [];
  const urls = new Set<string>();
  for (const field of fields) {
    const raw = typeof doc.get === "function" ? doc.get(field) : doc[field];
    if (typeof raw === "string") {
      const trimmed = raw.trim();
      if (trimmed) urls.add(trimmed);
    } else if (Array.isArray(raw)) {
      for (const item of raw) {
        if (typeof item === "string" && item.trim()) urls.add(item.trim());
      }
    }
  }
  return [...urls];
}

/** URLs present before a save but no longer present after it. */
export function removedImageUrls(previous: string[], current: string[]): string[] {
  const keep = new Set(current);
  return previous.filter((url) => !keep.has(url));
}

async function isReferencedElsewhere(url: string, excludeDocId?: unknown): Promise<boolean> {
  for (const entry of IMAGE_REFERENCES) {
    const filter: Record<string, unknown> = {
      $or: entry.fields.map((field) => ({ [field]: url })),
    };
    if (excludeDocId) filter._id = { $ne: excludeDocId };
    if (await entry.model.exists(filter)) return true;
  }
  return false;
}

/**
 * Destroy removed/replaced Cloudinary assets that belong to this project's
 * folder and are not referenced by any other document. Best-effort: failures
 * are logged and never fail the save/delete request.
 */
export async function cleanupManagedImages(
  urls: string[],
  excludeDocId?: unknown
): Promise<void> {
  const managed = [...new Set(urls.filter((url) => managedPublicIdFromUrl(url)))];
  for (const url of managed) {
    try {
      if (await isReferencedElsewhere(url, excludeDocId)) continue;
      await destroyManagedImageUrl(url);
    } catch (err) {
      console.warn(
        "[cloudinary] image cleanup skipped:",
        err instanceof Error ? err.message : err
      );
    }
  }
}
