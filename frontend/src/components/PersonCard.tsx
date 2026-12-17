import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { FolderGit2, BookOpen } from "lucide-react";
import type { Person } from "@/lib/api";
import { useProjects, usePublications } from "@/lib/useContent";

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
function isAuthorOf(fullName: string, author: string): boolean {
  if (NOISE.test(author.trim())) return false;
  const { surname, initials } = nameParts(fullName);
  const authorTokens = author.trim().split(/\s+/);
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

/**
 * Shared people card used across the site.
 *
 * The image stays stationary; the text block is anchored to the bottom, so the
 * stats line (projects, publications) expanding below it pushes the text upward
 * instead of resizing the card.
 */
export function PersonCard({ person, delay = 0, className = "" }: PersonCardProps) {
  const projects = useProjects();
  const publications = usePublications();
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setImageFailed(false);
  }, [person.image]);

  const projectCount = projects.filter((p) => p.teamMembers.includes(person.id)).length;
  const publicationCount = publications.filter((p) =>
    p.authors.some((author) => isAuthorOf(person.name, author))
  ).length;

  const imageSrc = !person.image || imageFailed ? PLACEHOLDER_IMAGE : person.image;
  const institution = person.education?.[0]?.institution || person.office || "Smart Lab";

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.5, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={className}
    >
      <Link
        to={`/people/${person.id}`}
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)]/50 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-secondary)]"
        aria-label={`View profile of ${person.name}`}
      >
        {/* Image fills the card; it never moves */}
        <div className="absolute inset-0 overflow-hidden bg-[var(--bg-tertiary)]">
          <img
            src={imageSrc}
            alt={person.name}
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04] group-focus-within:scale-[1.04] motion-reduce:transform-none motion-reduce:transition-none"
          />
        </div>

        {/* Text panel hugs its content and is pinned to the bottom, so when the
            stats line expands the panel (background + text) rises as one unit:
            the image → text spacing is identical before and after hovering. */}
        <div className="absolute inset-x-0 bottom-0 bg-[var(--bg-primary)] px-5 pt-4 pb-5 text-center">
          <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
            {person.name}
          </h3>
          <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-[var(--accent-primary)]">
            {person.isAlumni ? person.currentPosition || person.position : person.position}
          </p>
          <p className="mt-1 text-xs italic text-[var(--text-tertiary)] line-clamp-1">
            {institution}
          </p>

          {/* Stats: expands below the text; card height stays fixed */}
          <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 ease-out group-hover:grid-rows-[1fr] group-focus-within:grid-rows-[1fr]">
            <div className="overflow-hidden">
              <div className="mt-3 flex items-center justify-center gap-5 border-t border-[var(--border-primary)] pt-3 text-xs font-medium text-[var(--text-secondary)] opacity-0 translate-y-1 transition-all duration-300 delay-75 group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:opacity-100 group-focus-within:translate-y-0">
                <span className="inline-flex items-center gap-1.5">
                  <FolderGit2 className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-mono text-[var(--text-primary)]">{projectCount}</span>
                  {projectCount === 1 ? "Project" : "Projects"}
                </span>
                <span aria-hidden="true" className="h-3 w-px bg-[var(--border-primary)]" />
                <span className="inline-flex items-center gap-1.5">
                  <BookOpen className="h-3.5 w-3.5 text-[var(--accent-primary)]" aria-hidden="true" />
                  <span className="font-mono text-[var(--text-primary)]">{publicationCount}</span>
                  {publicationCount === 1 ? "Publication" : "Publications"}
                </span>
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  );
}
