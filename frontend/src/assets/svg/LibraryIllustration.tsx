import librarySvgUrl from "./Library-bro-animated.svg";

type LibraryIllustrationProps = {
  className?: string;
  ariaLabel?: string;
};

/**
 * Animated library artwork (Library-bro-animated.svg).
 *
 * The SVG carries its own keyframe animations and a
 * `prefers-reduced-motion` guard, so it is rendered as an image document
 * to keep those animations intact.
 */
export function LibraryIllustration({
  className = "h-auto w-full",
  ariaLabel = "Animated illustration of people reading in a library",
}: LibraryIllustrationProps) {
  return (
    <img
      src={librarySvgUrl}
      alt={ariaLabel}
      className={className}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  );
}

export default LibraryIllustration;
