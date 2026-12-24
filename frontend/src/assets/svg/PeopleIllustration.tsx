import peopleSvgUrl from "./people-page.svg";

type PeopleIllustrationProps = {
  className?: string;
  ariaLabel?: string;
};

/**
 * People page illustration (people-page.svg).
 *
 * Rendered as an image to preserve the original artwork.
 * The SVG is static (no CSS animations), so no special handling needed.
 */
export function PeopleIllustration({
  className = "h-auto w-full",
  ariaLabel = "Illustration of researchers collaborating in a modern lab environment",
}: PeopleIllustrationProps) {
  return (
    <img
      src={peopleSvgUrl}
      alt={ariaLabel}
      className={className}
      loading="eager"
      decoding="async"
      draggable={false}
    />
  );
}

export default PeopleIllustration;