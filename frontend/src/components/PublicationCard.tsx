
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowUpRight, BookOpen } from "lucide-react";
import type { Publication } from "@/api";
import { useResearchArea } from "@/lib/useContent";
import { getAuthorNames } from "@/utils/authors";

interface PublicationCardProps {
  publication: Publication;
  delay?: number;
  variant?: "default" | "compact";
  className?: string;
}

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
        ${className}
      `}
    >
      {/* Subtle left accent */}
      <div className="absolute left-0 top-5 bottom-5 w-[2px] rounded-full bg-[var(--accent-primary)] scale-y-0 origin-center transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-y-100" />

      <div
        className={`
          flex
          ${compact
            ? "flex-col gap-4 p-4"
            : "flex-col gap-5 p-5 sm:flex-row sm:items-center sm:gap-7 md:p-6"
          }
        `}
      >
        {/* Main content */}
        <div className="min-w-0 flex-1">

          {/* Metadata */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-primary)]">
              {pub.type}
            </span>

            <span className="h-1 w-1 rounded-full bg-[var(--border-secondary)]" />

            <time
              dateTime={String(pub.year)}
              className="font-mono text-xs tabular-nums text-[var(--text-tertiary)]"
            >
              {pub.year}
            </time>
          </div>

          {/* Title */}
          <h3
            className={`
              mt-2.5 font-serif font-medium
              leading-snug tracking-[-0.02em]
              text-[var(--text-primary)]
              transition-colors duration-300
              group-hover:text-[var(--accent-primary)]
              ${compact
                ? "text-base"
                : "text-lg md:text-xl"
              }
            `}
          >
            <Link
              to={`/publications/${pub.id}`}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] rounded-sm"
            >
              {pub.title}
            </Link>
          </h3>

          {/* Authors */}
          <p
            className={`
              mt-2 leading-relaxed text-[var(--text-secondary)]
              ${compact ? "text-xs line-clamp-2" : "text-sm"}
            `}
          >
            {getAuthorNames(pub.authors).join(", ")}
          </p>

          {/* Research area */}
          <div className="mt-3">
            {area ? (
              <Link
                to={`/research/${area.id}`}
                className="inline-flex items-center gap-2 text-xs text-[var(--text-tertiary)] transition-colors duration-300 hover:text-[var(--accent-primary)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent-primary)]/60" />
                <span>{area.name}</span>
                <ArrowUpRight className="h-3 w-3 opacity-0 -translate-y-0.5 transition-all duration-300 group-hover:opacity-70 group-hover:translate-y-0" />
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 text-xs text-[var(--text-tertiary)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--border-secondary)]" />
                <span>{pub.journal}</span>
              </span>
            )}
          </div>
        </div>

        {/* View paper button */}
        <div className={`shrink-0 ${compact ? "w-full" : "self-start sm:self-center"}`}>
          <Link
            to={`/publications/${pub.id}`}
            aria-label={`View paper: ${pub.title}`}
            className={`
              group/btn relative isolate inline-flex
              items-center justify-center gap-2
              overflow-hidden rounded-md
              border border-[var(--border-primary)]
              bg-[var(--bg-secondary)]
              font-medium text-[var(--text-primary)]
              transition-colors duration-300
              hover:border-[var(--accent-primary)]
              focus-visible:outline-none
              focus-visible:ring-2
              focus-visible:ring-[var(--accent-primary)]
              focus-visible:ring-offset-2
              focus-visible:ring-offset-[var(--bg-primary)]
              active:scale-[0.97]
              ${compact
                ? "w-full px-3 py-2 text-xs"
                : "px-4 py-3 text-sm"
              }
            `}
          >
            {/* Sliding background */}
            <span className="absolute inset-0 -z-10 origin-left scale-x-0 bg-[var(--accent-primary)] transition-transform duration-400 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/btn:scale-x-100" />

            {/* Icon */}
            <BookOpen
              className={`
                relative z-10
                transition-colors duration-300
                group-hover/btn:text-white
                ${compact ? "h-3.5 w-3.5" : "h-4 w-4"}
              `}
              aria-hidden="true"
            />

            {/* Label */}
            <span className="relative z-10 transition-colors duration-300 group-hover/btn:text-white">
              View Paper
            </span>

            {/* Arrow */}
            <span className="relative z-10 flex h-4 w-4 items-center justify-center overflow-hidden">
              <ArrowUpRight
                className="
                  absolute h-3.5 w-3.5
                  transition-all duration-300
                  group-hover/btn:translate-x-4
                  group-hover/btn:-translate-y-4
                  group-hover/btn:opacity-0
                "
                aria-hidden="true"
              />

              <ArrowUpRight
                className="
                  absolute h-3.5 w-3.5
                  -translate-x-4 translate-y-4 opacity-0
                  transition-all duration-300
                  group-hover/btn:translate-x-0
                  group-hover/btn:translate-y-0
                  group-hover/btn:opacity-100
                  text-white
                "
                aria-hidden="true"
              />
            </span>
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
