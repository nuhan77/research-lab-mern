
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { FolderGit2, BookOpen } from "lucide-react";
import type { Person } from "@/api";
import { useProjects, usePublications } from "@/lib/useContent";
import { ContentImage } from "@/components/ContentImage";

const PLACEHOLDER_IMAGE = "/placeholder-avatar.svg";
const HONORIFIC = /^(dr|prof|mr|mrs|ms|eng)\.?$/i;
const NOISE = /^(et al\.?|and)$/i;

/** Strips honorifics: "Dr. Md. Jalal Uddin" → surname "uddin", initials {M, J} */
function nameParts(fullName: string): { surname: string; initials: Set<string> } {
  const tokens = fullName.split(/\s+/).filter((t) => t && !HONORIFIC.test(t));
  const surname = tokens[tokens.length - 1] ?? "";
  const initials = new Set(tokens.slice(0, -1).map((t) => t[0].toUpperCase()));
  return { surname: surname.toLowerCase(), initials };
}

/**
 * Publication authors are stored abbreviated ("J. Uddin"), so match on
 * surname + initials instead of the full display name.
 */
function isAuthorOf(fullName: string, author: unknown): boolean {
  const name =
    typeof author === "string"
      ? author
      : author && typeof author === "object" && "name" in author && typeof (author as { name: unknown }).name === "string"
        ? (author as { name: string }).name
        : null;

  if (!name) return false;

  const trimmed = name.trim();
  if (!trimmed || NOISE.test(trimmed)) return false;

  const { surname, initials } = nameParts(fullName);
  const authorTokens = trimmed.split(/\s+/);
  const authorSurname = (authorTokens[authorTokens.length - 1] ?? "").toLowerCase();

  if (!surname || authorSurname !== surname) return false;

  const authorInitials = authorTokens
    .slice(0, -1)
    .map((t) => t[0].toUpperCase())
    .filter((i) => /[A-Z]/.test(i));

  return authorInitials.length > 0 && authorInitials.every((i) => initials.has(i));
}

interface PersonCardProps {
  person: Person;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
  className?: string;
}

export function PersonCard({
  person,
  delay = 0,
  className = "",
}: PersonCardProps) {
  const projects = useProjects();
  const publications = usePublications();

  const projectCount = projects.filter(
    (p) =>
      Array.isArray(p.teamMembers) && p.teamMembers.includes(person.id)
  ).length;

  const publicationCount = publications.filter(
    (p) =>
      Array.isArray(p.authors) &&
      p.authors.some((author) => isAuthorOf(person.name, author))
  ).length;

  const institution =
    person.education?.[0]?.institution || person.office || "Smart Lab";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={className}
    >
      <Link
        to={`/people/${person.id}`}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)]/50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-secondary)]"
        aria-label={`View profile of ${person.name}`}
      >
        {/* Image fills the card; it never moves */}
        <div className="absolute inset-0 overflow-hidden bg-[var(--bg-tertiary)]">
          <ContentImage
            src={person.image}
            alt={person.name}
            zoomOnHover
            imgClassName="h-full w-full object-cover"
            fallback={
              <img
                src={PLACEHOLDER_IMAGE}
                alt=""
                className="h-full w-full object-cover"
              />
            }
          />
        </div>

        {/* Text panel slides upward over the image */}
        <div
          className="
            absolute inset-x-0 bottom-0 z-10
            bg-[var(--bg-primary)]
            px-5 pt-4 pb-5 text-center
            transition-all duration-300 ease-out
            group-hover:-translate-y-9
            group-focus-within:-translate-y-9
            group-hover:rounded-t-[1.5rem]
            group-focus-within:rounded-t-[1.5rem]
          "
        >
          <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
            {person.name}
          </h3>

          <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-[var(--accent-primary)]">
            {person.isAlumni
              ? person.currentPosition || person.position
              : person.position}
          </p>

          <p className="mt-1 -mb-2 text-xs italic text-[var(--text-tertiary)] line-clamp-1">
            {institution}
          </p>
        </div>

        {/* Bottom stats - slides upward from below the card */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-9 bg-[var(--bg-primary)] px-5 flex items-center justify-center translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
          <div className="flex pb-2 items-center justify-center gap-5 text-xs font-medium text-[var(--text-secondary)]">
            <span className="inline-flex items-center gap-1.5">
              <FolderGit2
                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[var(--text-primary)]">
                {projectCount}
              </span>
              {projectCount === 1 ? "Project" : "Projects"}
            </span>

            <span
              aria-hidden="true"
              className="h-3 w-px bg-[var(--border-primary)]"
            />

            <span className="inline-flex items-center gap-1.5">
              <BookOpen
                className="h-3.5 w-3.5 text-[var(--accent-primary)]"
                aria-hidden="true"
              />
              <span className="font-mono text-[var(--text-primary)]">
                {publicationCount}
              </span>
              {publicationCount === 1 ? "Publication" : "Publications"}
            </span>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
