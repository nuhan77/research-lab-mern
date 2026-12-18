import sharp from "sharp";
import { ApiError } from "./errors";

/** Longest-edge cap for stored images. Smaller images are never enlarged. */
export const MAX_IMAGE_EDGE = 1920;
/** WebP quality used for every stored image (0–100). */
export const WEBP_QUALITY = 80;

export interface CompressedImage {
  buffer: Buffer;
  width: number;
  height: number;
  bytes: number;
}

/**
 * Convert any allowed image into a WebP buffer: EXIF auto-orient,
 * downscale so the longest edge fits MAX_IMAGE_EDGE, then re-encode
 * at WEBP_QUALITY. Animated inputs (GIF/WebP) keep every frame.
 *
 * Throws ApiError(400) when the buffer cannot be decoded as an image.
 */
export async function compressImageToWebp(input: Buffer): Promise<CompressedImage> {
  try {
    const meta = await sharp(input).metadata();
    const animated = (meta.pages ?? 1) > 1;

    const pipeline = sharp(input, { animated });
    // EXIF auto-orient only applies to static photos (JPEG/TIFF); animated
    // formats carry no orientation data and rotation is frame-sensitive.
    if (!animated) pipeline.rotate();

    const { data, info } = await pipeline
      .resize({
        width: MAX_IMAGE_EDGE,
        height: MAX_IMAGE_EDGE,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: WEBP_QUALITY })
      .toBuffer({ resolveWithObject: true });

    // Re-encoding an already-WebP file can grow it; keep the original bytes then.
    if (meta.format === "webp" && data.length >= input.length) {
      return {
        buffer: input,
        width: meta.width ?? info.width,
        height: meta.height ?? info.height,
        bytes: input.length,
      };
    }

    return { buffer: data, width: info.width, height: info.height, bytes: data.length };
  } catch {
    // sharp rejects corrupt or unsupported payloads (decompression bombs,
    // truncated files, renamed non-images that passed the magic-byte check).
    throw new ApiError(400, "File content is not a supported image.", "invalid_image");
  }
}
