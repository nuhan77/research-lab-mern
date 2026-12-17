import { useEffect, useState, type ReactNode } from "react";

interface ContentImageProps {
  /** Image URL from the API/MongoDB (may be empty or stale). */
  src?: string | null;
  alt: string;
  /** Classes for the <img> itself. */
  imgClassName?: string;
  /** Rendered when there is no URL or the image fails to load. */
  fallback: ReactNode;
  /** Classes for the fallback wrapper. */
  fallbackClassName?: string;
  loading?: "lazy" | "eager";
  /** Subtle zoom when an ancestor has the `group` class (cards). */
  zoomOnHover?: boolean;
}

/**
 * Renders an admin-managed image URL with a graceful fallback.
 *
 * The public frontend may receive an empty string, a legacy path that no
 * longer exists, or a Cloudinary URL whose asset was removed. In every one of
 * those cases we show the caller's fallback instead of a broken image, and we
 * reset the failure state when the URL changes (e.g. after a re-upload).
 */
export function ContentImage({
  src,
  alt,
  imgClassName = "",
  fallback,
  fallbackClassName = "absolute inset-0 flex items-center justify-center",
  loading = "lazy",
  zoomOnHover = false,
}: ContentImageProps) {
  const [failed, setFailed] = useState(false);
  const url = typeof src === "string" ? src.trim() : "";

  useEffect(() => {
    setFailed(false);
  }, [url]);

  if (!url || failed) {
    return <div className={fallbackClassName}>{fallback}</div>;
  }

  return (
    <img
      src={url}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={`${zoomOnHover ? "transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" : ""} ${imgClassName}`}
    />
  );
}
