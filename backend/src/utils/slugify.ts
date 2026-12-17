/** Convert a label into a URL-safe slug (lowercase, dashes). */
export function slugify(input: string): string {
  return input
    .toString()
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** True when `value` looks like a MongoDB ObjectId (24 hex chars). */
export function isObjectId(value: unknown): boolean {
  return typeof value === "string" && /^[a-f0-9]{24}$/i.test(value);
}
