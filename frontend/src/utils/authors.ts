export function getAuthorName(author: unknown): string {
  if (typeof author === "string") return author;
  if (author && typeof author === "object" && "name" in author) {
    const name = (author as { name: unknown }).name;
    return typeof name === "string" ? name : "";
  }
  return "";
}

export function getAuthorNames(authors: unknown): string[] {
  if (!Array.isArray(authors)) return [];
  return authors.map(getAuthorName).filter(Boolean);
}
