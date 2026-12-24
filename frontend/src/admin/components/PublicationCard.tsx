"use client";

import { motion } from "motion/react";
import {
  ArrowUpRight,
  ChevronUp,
  ChevronDown,
  Pencil,
  Trash2,
  EyeOff,
  Globe,
} from "lucide-react";
import type { AdminRow } from "../api/adminApi";
import { useAdminContent } from "../contexts/AdminContentContext";
import { getAuthorNames } from "@/utils/authors";

interface PublicationCardProps {
  row: AdminRow;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
  className?: string;
  onEdit: () => void;
  onTogglePublish: () => void;
  onDelete: () => void;
  /** Move the publication up (-1) or down (1) in the ordering. */
  onMove?: (direction: -1 | 1) => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  moving?: boolean;
}

/**
 * Admin variant of the public publication card.
 *
 * Visuals and hover motion are copied from `@/components/PublicationCard`,
 * with admin actions revealed on hover/focus: reorder, edit, publish/draft
 * toggle and delete.
 */
export function PublicationCard({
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
}: PublicationCardProps) {
  const content = useAdminContent();

  const title = String(row.title ?? "Untitled");
  const type = String(row.type ?? "");
  const year = String(row.year ?? "");
  const journal = String(row.journal ?? "");
  const authors = Array.isArray(row.authors) ? (row.authors as unknown[]) : [];
  const isPublished = Boolean(row.isPublished);
  const orderNumber = Number(row.ordering ?? 0) + 1;

  // Resolve the research area against the admin area options (by ref value
  // or by name), falling back to the journal — same as the public card.
  const areaRef = String(row.researchArea ?? "");
  const areaOption = (content.refOptions.areas ?? []).find(
    (o) => o.value === areaRef || o.label === areaRef
  );

  return (
    <motion.article
      initial={{ opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{
        duration: 0.6,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={`
        group relative overflow-hidden
        rounded-xl
        border border-[var(--border-primary)]
        bg-[var(--bg-primary)]
        transition-all duration-500
        ease-[cubic-bezier(0.22,1,0.36,1)]
        hover:-translate-y-1
        hover:border-[var(--accent-primary)]/35
        hover:shadow-[0_12px_35px_rgba(0,0,0,0.07)]
        dark:hover:shadow-[0_12px_35px_rgba(0,0,0,0.2)]
        focus-within:border-[var(--accent-primary)]/35
        ${className}
      `}
      aria-label={title}
    >
      {/* Subtle left accent */}
      <div className="absolute left-0 top-5 bottom-5 w-[2px] rounded-full bg-[var(--accent-primary)] scale-y-0 origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />

      <div className="flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-7 md:p-6">
        {/* Main content */}
        <div className="min-w-0 flex-1">
          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              {type}
            </span>

            <span className="h-1 w-1 rounded-full bg-[var(--border-secondary)]" />

            <time
              dateTime={year}
              className="font-mono text-xs tabular-nums text-[var(--text-tertiary)]"
            >
              {year}
            </time>
          </div>

          {/* Title */}
          <h3
            className="
              mt-2.5 font-serif font-medium
              leading-snug tracking-[-0.02em]
              text-[var(--text-primary)]
              transition-colors duration-300
              group-hover:text-[var(--accent-primary)]
            "
          >
            {title}
          </h3>

          {/* Authors */}
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-secondary)]">
            {getAuthorNames(authors).join(", ") || "—"}
          </p>

          {/* Research area */}
          <div className="mt-3">
            {areaOption ? (
              <span
                className="inline-flex items-center gap-2 text-xs text-[var(--text-tertiary)] transition-colors duration-300 hover:text-[var(--accent-primary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]/60" />
                <span>{areaOption.label}</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 transition-all duration-300 group-hover:opacity-70 group-hover:translate-y-0" />
              </span>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-secondary)]" />
                <span>{journal}</span>
              </span>
            )}
          </div>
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
            aria-label={`Move ${title} up`}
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
            aria-label={`Move ${title} down`}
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
            aria-label={`Edit ${title}`}
            title="Edit"
          >
            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={onTogglePublish}
            className="cursor-pointer rounded-full p-1.5 text-[var(--text-secondary)] transition-colors hover:bg-amber-500/10 hover:text-amber-600"
            aria-label={isPublished ? `Move ${title} to draft` : `Publish ${title}`}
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
            aria-label={`Delete ${title}`}
            title="Delete"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}