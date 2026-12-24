"use client";

import { motion } from "motion/react";
import {
  FolderGit2,
  BookOpen,
  ChevronUp,
  ChevronDown,
  Pencil,
  Trash2,
  EyeOff,
  Globe,
} from "lucide-react";
import type { AdminRow } from "../api/adminApi";
import { useAdminContent } from "../contexts/AdminContentContext";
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
  row: AdminRow;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
  className?: string;
  onEdit: () => void;
  onTogglePublish: () => void;
  onDelete: () => void;
  /** Move the person up (-1) or down (1) in the ordering. */
  onMove?: (direction: -1 | 1) => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  moving?: boolean;
}

/**
 * Admin variant of the public people card.
 *
 * Visuals and hover motion are copied from `@/components/PersonCard`, with
 * admin actions revealed on hover/focus: reorder, edit, publish/draft toggle
 * and delete.
 */
export function PersonCard({
  row,
  delay = 0,
  className = "",
  onEdit,
  onTogglePublish,
  onDelete,
  onMove,
  canMoveUp = false,
  canMoveDown = false,
  moving = false,
}: PersonCardProps) {
  const content = useAdminContent();
  const projects = content.projects;
  const publications = content.publications;

  const personId = String(row.id ?? row.slug ?? row._id ?? "");
  const name = String(row.name ?? "Untitled");
  const position = String(row.position ?? "");
  const isAlumni = Boolean(row.isAlumni);
  const currentPosition = String(row.currentPosition ?? "");
  const isPublished = Boolean(row.isPublished);
  const orderNumber = Number(row.ordering ?? 0) + 1;

  const projectCount = projects.filter(
    (p) => Array.isArray(p.teamMembers) && p.teamMembers.includes(personId)
  ).length;

  const publicationCount = publications.filter(
    (p) => Array.isArray(p.authors) && (p.authors as unknown[]).some((author) => isAuthorOf(name, author))
  ).length;

  const education = Array.isArray(row.education)
    ? (row.education as Array<{ institution?: string }>)
    : [];
  const institution = education[0]?.institution || String(row.office ?? "") || "Smart Lab";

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
      <div
        className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)] transition-colors duration-300 hover:border-[var(--accent-primary)]/50 hover:shadow-lg focus-within:border-[var(--accent-primary)]/50"
        aria-label={name}
      >
        {/* Image fills the card; it never moves */}
        <div className="absolute inset-0 overflow-hidden bg-[var(--bg-tertiary)]">
          <ContentImage
            src={String(row.image ?? "")}
            alt={name}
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

    transition-all duration-500
    ease-[cubic-bezier(0.22,1,0.36,1)]

    group-hover:-translate-y-9
    group-focus-within:-translate-y-9

    group-hover:rounded-t-[1.5rem]
    group-focus-within:rounded-t-[1.5rem]
  "
>
  <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent-primary)]">
    {name}
  </h3>

  <p className="mt-0.5 text-xs font-medium uppercase tracking-wide text-[var(--accent-primary)]">
    {isAlumni ? currentPosition || position : position}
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

        {/* Admin actions - revealed on hover / keyboard focus */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-start justify-between gap-1.5 p-2.5 opacity-0 -translate-y-2 transition-all duration-300 ease-out group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
          {/* Order control */}
          <div className="inline-flex items-center rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)]/95 p-0.5 shadow-md backdrop-blur">
            <button
              type="button"
              onClick={() => onMove?.(-1)}
              disabled={!onMove || !canMoveUp || moving}
              className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-primary)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[var(--text-secondary)]"
              aria-label={`Move ${name} up`}
              title="Move up"
            >
              <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <span
              className="px-0.5 text-[11px] font-semibold uppercase tracking-wide text-[var(--text-primary)] whitespace-nowrap"
              title="Display order"
            >
              Order {orderNumber}
            </span>
            <button
              type="button"
              onClick={() => onMove?.(1)}
              disabled={!onMove || !canMoveDown || moving}
              className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-primary)] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:bg-transparent disabled:hover:text-[var(--text-secondary)]"
              aria-label={`Move ${name} down`}
              title="Move down"
            >
              <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Edit / Draft-Publish / Delete */}
          <div className="inline-flex items-center rounded-full border border-[var(--border-primary)] bg-[var(--bg-primary)]/95 p-0.5 shadow-md backdrop-blur">
            <button
              type="button"
              onClick={onEdit}
              className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-primary)]"
              aria-label={`Edit ${name}`}
              title="Edit"
            >
              <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onTogglePublish}
              className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-amber-500/10 hover:text-amber-600"
              aria-label={isPublished ? `Move ${name} to draft` : `Publish ${name}`}
              title={isPublished ? "Move to draft" : "Publish"}
            >
              {isPublished ? (
                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-red-500/10 hover:text-red-500"
              aria-label={`Delete ${name}`}
              title="Delete"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
