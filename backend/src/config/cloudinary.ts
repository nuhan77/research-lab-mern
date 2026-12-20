import crypto from "crypto";
import { v2 as cloudinary, type UploadApiResponse } from "cloudinary";
import { env } from "./env";

/** Allowlisted upload destinations. Never accept an arbitrary folder from the client. */
export const UPLOAD_SCOPES = {
  people: "people",
  news: "news",
  "project-thumbnail": "projects/thumbnails",
  "project-gallery": "projects/gallery",
  "area-gallery": "research-areas/gallery",
  gallery: "gallery",
  home: "home",
  about: "about",
} as const;

export type UploadScope = keyof typeof UPLOAD_SCOPES;

export const MAX_IMAGE_BYTES = 8 * 1024 * 1024;

export const ALLOWED_IMAGE_MIME = new Set([
  "image/jpeg",
  "image/png",
  "image/webp",
  "image/gif",
  "image/avif",
]);

export function isCloudinaryConfigured(): boolean {
  const c = env.cloudinary;
  return Boolean(c.cloudName && c.apiKey && c.apiSecret);
}

/** Sanitized root folder from CLOUDINARY_PROJECT_FOLDER (no leading/trailing slashes). */
export function rootFolder(): string {
  const cleaned = env.cloudinary.projectFolder
    .split("/")
    .map((part) => part.trim().replace(/[^a-zA-Z0-9_-]/g, ""))
    .filter(Boolean)
    .join("/");
  return cleaned || "research-lab";
}

export function isValidScope(scope: string): scope is UploadScope {
  return Object.prototype.hasOwnProperty.call(UPLOAD_SCOPES, scope);
}

export function resolveScopeFolder(scope: UploadScope): string {
  return `${rootFolder()}/${UPLOAD_SCOPES[scope]}`;
}

function configureSdk(): void {
  cloudinary.config({
    cloud_name: env.cloudinary.cloudName,
    api_key: env.cloudinary.apiKey,
    api_secret: env.cloudinary.apiSecret,
    secure: true,
  });
}

/** Basic magic-byte verification so a renamed non-image cannot slip through. */
export function looksLikeAllowedImage(buffer: Buffer): boolean {
  if (!buffer || buffer.length < 12) return false;
  // JPEG: FF D8 FF
  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) return true;
  // PNG: 89 50 4E 47 0D 0A 1A 0A
  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47 &&
    buffer[4] === 0x0d &&
    buffer[5] === 0x0a &&
    buffer[6] === 0x1a &&
    buffer[7] === 0x0a
  ) {
    return true;
  }
  // GIF: GIF87a / GIF89a
  const head6 = buffer.subarray(0, 6).toString("ascii");
  if (head6 === "GIF87a" || head6 === "GIF89a") return true;
  // WEBP: RIFF....WEBP
  if (
    buffer.subarray(0, 4).toString("ascii") === "RIFF" &&
    buffer.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return true;
  }
  // AVIF: ....ftypavif / avis
  if (buffer.subarray(4, 8).toString("ascii") === "ftyp") {
    const brand = buffer.subarray(8, 12).toString("ascii");
    if (brand === "avif" || brand === "avis") return true;
  }
  return false;
}

/**
 * Upload an in-memory image to Cloudinary inside the project's scope folder.
 * Returns the plain secure URL (no transformation suffix) so it can be stored
 * in MongoDB and parsed back for cleanup.
 */
export async function uploadImageBuffer(
  buffer: Buffer,
  scope: UploadScope
): Promise<UploadApiResponse> {
  configureSdk();
  const folder = resolveScopeFolder(scope);
  const publicId = `${Date.now()}-${crypto.randomBytes(6).toString("hex")}`;

  return new Promise<UploadApiResponse>((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        public_id: publicId,
        resource_type: "image",
        overwrite: false,
        // Every upload is re-encoded to WebP by compressImageToWebp first.
        allowed_formats: ["webp"],
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error("Cloudinary returned no result"));
          return;
        }
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

function cloudinaryUrlPrefix(): string {
  return `https://res.cloudinary.com/${env.cloudinary.cloudName}/image/upload/`;
}

/**
 * Extract a managed public id from a stored Cloudinary URL.
 * Returns null for external URLs or anything outside CLOUDINARY_PROJECT_FOLDER.
 */
export function managedPublicIdFromUrl(url: unknown): string | null {
  if (typeof url !== "string" || !env.cloudinary.cloudName) return null;
  const prefix = cloudinaryUrlPrefix();
  if (!url.startsWith(prefix)) return null;

  let rest = url.slice(prefix.length).split("?")[0].split("#")[0];
  rest = rest.replace(/^v\d+\//, "");
  const lastSlash = rest.lastIndexOf("/");
  const lastDot = rest.lastIndexOf(".");
  if (lastDot > lastSlash) rest = rest.slice(0, lastDot);

  let publicId: string;
  try {
    publicId = decodeURIComponent(rest);
  } catch {
    publicId = rest;
  }

  const root = rootFolder();
  if (!publicId.startsWith(`${root}/`)) return null;
  return publicId;
}

/** Best-effort destroy of a single managed Cloudinary image. Never throws. */
export async function destroyManagedImageUrl(url: string): Promise<void> {
  if (!isCloudinaryConfigured()) return;
  const publicId = managedPublicIdFromUrl(url);
  if (!publicId) return;
  configureSdk();
  try {
    const result = await cloudinary.uploader.destroy(publicId, {
      resource_type: "image",
      invalidate: true,
    });
    if (result?.result && result.result !== "ok" && result.result !== "not found") {
      console.warn(`[cloudinary] unexpected cleanup result for ${publicId}: ${result.result}`);
    }
  } catch (err) {
    console.warn(
      `[cloudinary] cleanup failed for ${publicId}:`,
      err instanceof Error ? err.message : err
    );
  }
}
