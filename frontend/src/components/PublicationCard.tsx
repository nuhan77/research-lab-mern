import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { Publication } from "@/lib/api";
import { useResearchArea } from "@/lib/useContent";

interface PublicationCardProps {
  publication: Publication;
  /** Stagger delay for the entrance animation, in seconds. */
  delay?: number;
  /** Compact layout for sidebars / dense contexts. */
  variant?: "default" | "compact";
  className?: string;
}

/**
 * Shared publication card used across the site.
 *
 * Layout: action button (left, vertically centered) + content (type/date, title, authors, research area).
 */
export function PublicationCard({
  publication: pub,
  delay = 0,
  variant = "default",
  className = "",
}: PublicationCardProps) {
  const area = useResearchArea(pub.researchArea);
  const compact = variant === "compact";

  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={`group bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-xl transition-all duration-300 hover:border-[var(--accent-primary)]/35 hover:shadow-lg hover:shadow-black/[0.06] dark:hover:shadow-black/20 ${className}`}
    >
      <div
        className={`flex flex-col sm:flex-row sm:items-center ${
          compact ? "gap-4 p-4" : "gap-4 sm:gap-6 p-4 md:p-5"
        }`}
      >
        {/* Content */}
        <div className="flex-1 min-w-0">
          {/* Type + date */}
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[11px] tracking-[0.04em]">
            <span className="font-semibold text-[var(--accent-primary)] uppercase">
              {pub.type}
            </span>
            <span className="w-1 h-1 rounded-full bg-[var(--border-secondary)]" aria-hidden="true" />
            <time dateTime={String(pub.year)} className="text-[var(--text-tertiary)] font-mono tabular-nums">
              {pub.year}
            </time>
          </div>

          {/* Title */}
          <h3
            className={`font-serif font-medium text-[var(--text-primary)] leading-snug mt-1.5 ${
              compact ? "text-[15px] md:text-base" : "text-lg md:text-[1.2rem]"
            }`}
          >
            <Link
              to={`/publications/${pub.id}`}
              className="transition-colors duration-200 group-hover:text-[var(--accent-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
            >
              {pub.title}
            </Link>
          </h3>

          {/* Authors */}
          <p
            className={`mt-1.5 text-[var(--text-secondary)] leading-relaxed ${
              compact ? "text-[13px] line-clamp-2" : "text-sm"
            }`}
          >
            {pub.authors.join(", ")}
          </p>

          {/* Research area */}
          <div className="mt-2.5">
            {area ? (
              <Link
                to={`/research/${area.id}`}
                className="inline-flex items-center gap-2 text-xs text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors duration-200 max-w-full"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent-primary)]/60 shrink-0" aria-hidden="true" />
                <span className="truncate">{area.name}</span>
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs text-[var(--text-tertiary)] max-w-full">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--border-secondary)] shrink-0" aria-hidden="true" />
                <span className="truncate">{pub.journal}</span>
              </span>
            )}
          </div>
        </div>

        {/* Action */}
        <Link
          to={`/publications/${pub.id}`}
          className={`inline-flex items-center gap-2 self-start sm:self-center shrink-0 font-medium text-[var(--accent-primary)] border border-[var(--accent-primary)]/30 rounded-sm hover:bg-[var(--accent-primary)] hover:text-white hover:border-[var(--accent-primary)] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] ${
            compact ? "px-3 py-2 text-xs" : "px-4 py-2.5 text-sm"
          }`}
          aria-label={`View paper: ${pub.title}`}
        >
          <BookOpen className={compact ? "w-3.5 h-3.5" : "w-4 h-4"} aria-hidden="true" />
          <span>View Paper</span>
          <ArrowUpRight className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
        </Link>
      </div>
    </motion.article>
  );
}
