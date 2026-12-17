import type { Model, Types } from "mongoose";
import { isObjectId } from "./slugify";
import { ApiError } from "./errors";

/**
 * Look up a document by its immutable public `slug`, or by ObjectId when
 * an admin passes the internal id. The `slugField` defaults to "slug".
 */
export async function resolveBySlug<T extends { _id: unknown }>(
  model: Model<T>,
  param: string,
  slugField = "slug"
): Promise<T> {
  const filter: Record<string, unknown> = isObjectId(param)
    ? { _id: param }
    : { [slugField]: param };

  const doc = await model.findOne(filter);
  if (!doc) throw ApiError.notFound("Resource not found");
  return doc;
}

/** Suggest a unique slug for a new document (slug, slug-2, slug-3…). */
export async function uniqueSlug<T extends { _id: unknown }>(
  model: Model<T>,
  base: string,
  slugField = "slug"
): Promise<string> {
  let candidate = base;
  for (let i = 2; await model.exists({ [slugField]: candidate }); i++) {
    candidate = `${base}-${i}`;
  }
  return candidate;
}

export type { Types };
