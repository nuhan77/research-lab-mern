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

/**
 * Which of `urls` are still referenced by any document? One query per model
 * for the whole batch instead of one per URL, run in parallel.
 */
async function referencedUrls(urls: string[], excludeDocId?: unknown): Promise<Set<string>> {
  const referenced = new Set<string>();
  if (urls.length === 0) return referenced;

  await Promise.all(
    IMAGE_REFERENCES.map(async ({ model, fields }) => {
      const filter: Record<string, unknown> = {
        $or: fields.flatMap((field) => urls.map((url) => ({ [field]: url }))),
      };
      if (excludeDocId) filter._id = { $ne: excludeDocId };

      const docs: Record<string, any>[] = await model
        .find(filter)
        .select(fields.join(" "))
        .lean();

      for (const doc of docs) {
        for (const field of fields) {
          const raw = doc[field];
          if (typeof raw === "string") referenced.add(raw);
          else if (Array.isArray(raw)) {
            for (const item of raw) {
              if (typeof item === "string") referenced.add(item);
            }
          }
        }
      }
    })
  );

  return referenced;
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
  if (managed.length === 0) return;

  let referenced: Set<string>;
  try {
    referenced = await referencedUrls(managed, excludeDocId);
  } catch (err) {
    // Never destroy images if reference verification failed.
    console.warn(
      "[cloudinary] image cleanup skipped:",
      err instanceof Error ? err.message : err
    );
    return;
  }

  const toDestroy = managed.filter((url) => !referenced.has(url));
  await Promise.all(
    toDestroy.map(async (url) => {
      try {
        await destroyManagedImageUrl(url);
      } catch (err) {
        console.warn(
          "[cloudinary] image cleanup skipped:",
          err instanceof Error ? err.message : err
        );
      }
    })
  );
}
