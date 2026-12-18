import { useEffect, useRef, useState, type ReactNode } from "react";
import { SmartLabLoader } from "@/utils/SmartLabLoader";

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
 *
 * While Cloudinary bytes are still in flight, the Smart Lab loader plays on
 * top of the container's own "no image" background (the overlay is
 * transparent, so the caller's fallback background shows through) and the
 * image fades in only once fully loaded.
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
  const [isLoading, setIsLoading] = useState(!!src);
  const imgRef = useRef<HTMLImageElement>(null);
  const url = typeof src === "string" ? src.trim() : "";

  useEffect(() => {
    setFailed(false);
    // A cached image is already complete at mount, in which case onLoad will
    // never fire — only show the loader for a URL that is actually fetching.
    const img = imgRef.current;
    const alreadyLoaded = !!img && img.complete && img.naturalWidth > 0;
    setIsLoading(!!url && !alreadyLoaded);
  }, [url]);

  if (!url || failed) {
    return <div className={fallbackClassName}>{fallback}</div>;
  }

  return (
    <div className="relative h-full w-full">
      {isLoading && (
        <div aria-hidden="true" className={fallbackClassName + " z-10 flex items-center justify-center"}>
          <SmartLabLoader width="min(40%, 150px)" />
        </div>
      )}
      <img
        ref={imgRef}
        src={url}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setIsLoading(false)}
        onError={() => {
          setFailed(true);
          setIsLoading(false);
        }}
        className={`${zoomOnHover ? "transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none" : ""} ${imgClassName} ${isLoading ? "opacity-0" : "opacity-100 transition-opacity duration-300"}`}
      />
    </div>
  );
}
