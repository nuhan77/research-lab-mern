"use client";

import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Pencil, Trash2, Power, Star } from "lucide-react";
import type { AdminRow } from "../api/adminApi";
import type { ColumnConfig, RefOption } from "../utils/fields";

export function ResourceCard({
  row,
  columns,
  singular,
  refOptions,
  onEdit,
  onTogglePublish,
  onDelete,
  avatarSrc,
}: {
  row: AdminRow;
  columns: ColumnConfig[];
  singular: string;
  refOptions: Record<string, RefOption[]>;
  onEdit: () => void;
  onTogglePublish: () => void;
  onDelete: () => void;
  /** Optional avatar image shown before the title (e.g. person photo). */
  avatarSrc?: string;
}) {
  const title = String(row.title ?? row.name ?? "Untitled");
  const initial = title.trim().charAt(0).toUpperCase() || "?";
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [avatarSrc]);

  const displayValue = (key: string, refModel?: string): string => {
    let v = row[key];
    if (key === "publicationsCount") {
      const pubs = row.relatedPublications;
      return String(Array.isArray(pubs) ? pubs.length : (v ?? 0));
    }
    if (key === "projectsCount") {
      const projs = row.relatedProjects;
      return String(Array.isArray(projs) ? projs.length : (v ?? 0));
    }
    if (refModel && typeof v === "string" && v) {
      const opt = (refOptions[refModel] ?? []).find((o) => o.value === v);
      if (opt) v = opt.label;
    }
    return String(v ?? "");
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)] p-5 transition-[border-color,box-shadow,background-color] duration-200 hover:border-[var(--accent-primary)]/40 hover:shadow-lg hover:shadow-black/5"
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {avatarSrc !== undefined && (
            avatarSrc && !imgError ? (
              <img
                src={avatarSrc}
                alt={title}
                className="w-10 h-10 rounded-full object-cover border border-[var(--border-primary)] bg-[var(--bg-tertiary)] shrink-0"
                loading="lazy"
                onError={() => setImgError(true)}
              />
            ) : (
              <div
                className="w-10 h-10 rounded-full border border-[var(--border-primary)] bg-[var(--bg-tertiary)] text-[var(--text-secondary)] flex items-center justify-center text-sm font-medium shrink-0"
                aria-hidden="true"
              >
                {initial}
              </div>
            )
          )}
          <h3 className="font-serif text-lg font-medium text-[var(--text-primary)] leading-snug truncate transition-colors duration-200 group-hover:text-[var(--accent-primary)]">
            {title}
          </h3>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          {row.isPublished ? (
            <span className="px-2 py-0.5 text-xs rounded-full bg-green-500/10 text-green-600">
              Published
            </span>
          ) : (
            <span className="px-2 py-0.5 text-xs rounded-full bg-red-500/10 text-red-600">
              Draft
            </span>
          )}
          {Boolean(row.featured) && (
            <span className="inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-full bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
              <Star className="w-3 h-3" /> Featured
            </span>
          )}
        </div>
      </div>

      <dl className="mt-3 flex-1 space-y-1.5 text-sm">
        {columns.map((c) => {
          const value = displayValue(c.key, c.refModel);
          if (!value) return null;
          return (
            <div key={c.key} className="flex gap-2">
              <dt className="w-28 shrink-0 text-[var(--text-tertiary)]">{c.label}</dt>
              <dd className={`flex-1 text-[var(--text-primary)] ${c.clamp ? "line-clamp-2" : ""}`}>
                {value}
              </dd>
            </div>
          );
        })}
      </dl>

      <div className="mt-4 flex items-center justify-between border-t border-[var(--border-primary)] pt-3">
        <span className="text-xs text-[var(--text-tertiary)]">
          {row.ordering !== undefined && row.ordering !== null
            ? `Order ${Number(row.ordering) + 1}`
            : "\u00A0"}
        </span>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={onEdit}
            className="group/edit p-1.5 rounded-lg text-[var(--text-tertiary)] cursor-pointer transition-all duration-200 hover:bg-[var(--accent-primary)]/10 hover:text-[var(--accent-primary)] hover:scale-110"
            aria-label={`Edit ${singular}`}
          >
            <Pencil className="w-4 h-4 transition-transform duration-200 group-hover/edit:scale-110" />
          </button>
          <button
            type="button"
            onClick={onTogglePublish}
            className="group/publish p-1.5 rounded-lg text-[var(--text-tertiary)] cursor-pointer transition-all duration-200 hover:bg-amber-500/10 hover:text-amber-600 hover:scale-110"
            aria-label={`Toggle publish for ${singular}`}
          >
            <Power className="w-4 h-4 transition-transform duration-200 group-hover/publish:scale-110" />
          </button>
          <button
            type="button"
            onClick={onDelete}
            className="group/delete p-1.5 rounded-lg text-[var(--text-tertiary)] cursor-pointer transition-all duration-200 hover:bg-red-500/10 hover:text-red-500 hover:scale-110"
            aria-label={`Delete ${singular}`}
          >
            <Trash2 className="w-4 h-4 transition-transform duration-200 group-hover/delete:scale-110" />
          </button>
        </div>
      </div>
    </motion.article>
  );
}
