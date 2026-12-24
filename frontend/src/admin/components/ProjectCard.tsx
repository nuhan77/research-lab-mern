"use client";

import { motion } from "motion/react";
import {
  GitBranch,
  Users,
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

interface ProjectCardProps {
  row: AdminRow;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
  className?: string;
  onEdit: () => void;
  onTogglePublish: () => void;
  onDelete: () => void;
  /** Move the project up (-1) or down (1) in the ordering. */
  onMove?: (direction: -1 | 1) => void;
  canMoveUp?: boolean;
  canMoveDown?: boolean;
  moving?: boolean;
}

/**
 * Admin variant of the public project card.
 *
 * Visuals and hover motion are copied from `@/components/ProjectCard`, with
 * admin actions revealed on hover/focus: reorder, edit, publish/draft toggle
 * and delete.
 */
export function ProjectCard({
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
}: ProjectCardProps) {
  const content = useAdminContent();
  const publications = content.publications;

  const title = String(row.title ?? "Untitled");
  const status = String(row.status ?? "");
  const category = String(row.category ?? "");
  const startDate = String(row.startDate ?? "");
  const endDate = String(row.endDate ?? "");
  const shortDescription = String(row.shortDescription ?? "");
  const teamMembers = Array.isArray(row.teamMembers) ? (row.teamMembers as unknown[]) : [];
  const projectPublications = Array.isArray(row.publications)
    ? (row.publications as unknown[])
    : [];
  const isPublished = Boolean(row.isPublished);
  const orderNumber = Number(row.ordering ?? 0) + 1;

  const publicationCount = publications.filter((pub) => {
    const pubId = String(pub.id ?? pub.slug ?? pub._id ?? "");
    return projectPublications.some((id) => String(id) === pubId);
  }).length;

  const startYear = startDate ? new Date(startDate).getFullYear() : "";
  const endYear = endDate ? new Date(endDate).getFullYear() : "Present";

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
      className={`${className} group relative bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl overflow-hidden hover:border-[var(--accent-primary)]/50 hover:shadow-xl transition-all duration-300 flex flex-col h-full focus-within:border-[var(--accent-primary)]/50`}
      aria-label={title}
    >
      {/* Thumbnail */}
      <div className="aspect-video bg-[var(--bg-tertiary)] relative overflow-hidden shrink-0">
        <ContentImage
          src={String(row.thumbnail ?? "")}
          alt={`${title} thumbnail`}
          zoomOnHover
          imgClassName="absolute inset-0 h-full w-full object-cover"
          fallback={
            <GitBranch
              className="w-12 h-12 text-[var(--accent-primary)]/50"
              aria-hidden="true"
            />
          }
        />

        {/* Project status */}
        <div className="absolute top-4 right-4 transition-opacity duration-200 group-hover:opacity-0 group-focus-within:opacity-0">
          <span
            className={`px-2.5 py-1 text-xs font-medium rounded-full ${
              status === "Ongoing"
                ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] border border-[var(--accent-primary)]/20"
                : "bg-[var(--bg-tertiary)] text-[var(--text-tertiary)] border border-[var(--border-primary)]"
            }`}
          >
            {status}
          </span>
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
      </div>

      {/* Information panel */}
      <div
        className="
          relative z-10
          bg-[var(--bg-primary)]
          px-6 pt-5 pb-4
          flex flex-col flex-1 gap-4
          -mt-2
          
          transition-all duration-500
          ease-[cubic-bezier(0.22,1,0.36,1)]
          group-hover:-translate-y-9
          group-focus-within:-translate-y-9
          group-hover:rounded-t-[1.5rem]
          group-focus-within:rounded-t-[1.5rem]
        "
      >
        {/* Title */}
        <h3 className="mt-auto min-h-[3.5rem] line-clamp-2 leading-7 font-serif text-xl font-medium text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
          {title}
        </h3>

        {/* Category and duration */}
        <p className="min-h-[2.5rem] line-clamp-2 leading-5 text-sm text-[var(--text-tertiary)]">
          <span className="font-medium text-[var(--text-secondary)]">
            Area:
          </span>{" "}
          {category}
          <span className="mx-2" aria-hidden="true">
            •
          </span>
          <time dateTime={startDate}>
            {startYear}–
            {endYear}
          </time>
        </p>

        {/* Description */}
        <p className="min-h-[4.875rem] line-clamp-3 leading-relaxed text-[var(--text-secondary)]">
          {shortDescription}
        </p>
      </div>

      {/* Bottom stats */}
      <div className="absolute inset-x-0 pb-4 bottom-0 z-20 h-9 flex items-center justify-center gap-4 bg-[var(--bg-primary)] text-xs font-medium text-[var(--text-secondary)] translate-y-full transition-transform duration-300 ease-out group-hover:translate-y-0 group-focus-within:translate-y-0">
        {/* Team members */}
        <span className="inline-flex items-center gap-1.5">
          <Users
            className="h-3.5 w-3.5 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[var(--text-primary)]">
            {teamMembers.length}
          </span>
          {teamMembers.length === 1 ? "Member" : "Members"}
        </span>

        {/* Divider */}
        <span
          aria-hidden="true"
          className="h-3 w-px bg-[var(--border-primary)]"
        />

        {/* Publications */}
        <div
          className="inline-flex items-center gap-1.5"
          aria-label={`${publicationCount} ${publicationCount === 1 ? "publication" : "publications"}`}
        >
          <BookOpen
            className="h-3.5 w-3.5 text-[var(--accent-primary)]"
            aria-hidden="true"
          />
          <span className="font-mono text-[var(--text-primary)]">
            {publicationCount}
          </span>
          {publicationCount === 1 ? "Publication" : "Publications"}
        </div>
      </div>
    </motion.article>
  );
}
