import multer from "multer";
import type { NextFunction, Request, Response } from "express";
import { asyncHandler, ApiError } from "../utils/errors";
import {
  ALLOWED_IMAGE_MIME,
  MAX_IMAGE_BYTES,
  isCloudinaryConfigured,
  isValidScope,
  looksLikeAllowedImage,
  uploadImageBuffer,
} from "../config/cloudinary";
import { compressImageToWebp } from "../utils/compressImage";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_IMAGE_BYTES, files: 1 },
  fileFilter: (_req, file, cb) => {
    if (!ALLOWED_IMAGE_MIME.has(file.mimetype.toLowerCase())) {
      cb(
        new ApiError(
          400,
          "Unsupported image type. Use JPG, PNG, WEBP, GIF or AVIF.",
          "invalid_file_type"
        )
      );
      return;
    }
    cb(null, true);
  },
});

const singleImage = upload.single("file");

/** Wrap multer so its errors use the API's standard error response shape. */
export function imageUploadMiddleware(req: Request, res: Response, next: NextFunction) {
  singleImage(req, res, (err: any) => {
    if (!err) {
      next();
      return;
    }
    if (err instanceof ApiError) {
      next(err);
      return;
    }
    if (err?.code === "LIMIT_FILE_SIZE") {
      next(new ApiError(400, "Image must be 8 MB or smaller.", "file_too_large"));
      return;
    }
    if (err?.code === "LIMIT_FILE_COUNT" || err?.code === "LIMIT_UNEXPECTED_FILE") {
      next(new ApiError(400, "Upload one image file in the 'file' field.", "invalid_upload"));
      return;
    }
    next(new ApiError(400, err?.message || "Invalid upload", "invalid_upload"));
  });
}

/** POST /api/admin/uploads/image (multipart: file, scope) */
export const uploadImage = asyncHandler(async (req: Request, res: Response) => {
  const file = req.file;
  if (!file) {
    throw ApiError.badRequest("No image file provided.", "file_required");
  }

  const scopeRaw = String((req.body as Record<string, unknown>)?.scope ?? "").trim();
  if (!isValidScope(scopeRaw)) {
    throw ApiError.badRequest("Invalid upload destination.", "invalid_scope");
  }

  if (!looksLikeAllowedImage(file.buffer)) {
    throw ApiError.badRequest(
      "File content is not a supported image.",
      "invalid_file_type"
    );
  }

  if (!isCloudinaryConfigured()) {
    throw new ApiError(
      503,
      "Image uploads are not configured on the server.",
      "uploads_unavailable"
    );
  }

  // Downscale + re-encode to WebP before the bytes leave the server.
  // Outside the try below so a 400 (corrupt image) is not remapped to 502.
  const compressed = await compressImageToWebp(file.buffer);
  if (compressed.bytes < file.buffer.length) {
    console.log(
      `[uploads] ${scopeRaw}: ${(file.buffer.length / 1024).toFixed(0)} KB → ${(compressed.bytes / 1024).toFixed(0)} KB webp (${compressed.width}×${compressed.height})`
    );
  }

  try {
    const result = await uploadImageBuffer(compressed.buffer, scopeRaw);
    res.status(201).json({
      url: result.secure_url,
      publicId: result.public_id,
      width: result.width,
      height: result.height,
      format: result.format,
      bytes: result.bytes,
    });
  } catch (err) {
    console.error(
      "[uploads] Cloudinary upload failed:",
      err instanceof Error ? err.message : err
    );
    throw new ApiError(502, "Image upload failed. Please try again.", "upload_failed");
  }
});
