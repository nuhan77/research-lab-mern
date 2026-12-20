import type { ReactNode } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

export interface FilterPanelProps {
  /** Matches the SearchBar's `filtersPanelId`. */
  id: string;
  open: boolean;
  onClose: () => void;
  title: string;
  description?: string;
  /** Live count of results for the current filters. */
  resultCount: number;
  /** Plural noun shown in the footer, e.g. "projects". */
  resultLabel: string;
  hasActiveFilters: boolean;
  onClear: () => void;
  children: ReactNode;
  className?: string;
}

/**
 * Expandable filter panel shell shared by every listing page.
 * Handles the height/opacity transition, header, result count and footer.
 */
export function FilterPanel({
  id,
  open,
  onClose,
  title,
  description,
  resultCount,
  resultLabel,
  hasActiveFilters,
  onClear,
  children,
  className,
}: FilterPanelProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          id={id}
          key={id}
          initial={{ opacity: 0, height: 0, y: -8 }}
          animate={{ opacity: 1, height: "auto", y: 0 }}
          exit={{ opacity: 0, height: 0, y: -8 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.28, ease: [0.22, 1, 0.36, 1] }
          }
          className="overflow-hidden"
        >
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={
              prefersReducedMotion
                ? { duration: 0 }
                : { duration: 0.3, delay: 0.06 }
            }
            className={`space-y-5 rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-secondary)]/55 p-5 shadow-sm sm:p-6 ${
              className ?? ""
            }`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                  {title}
                </h2>
                {description && (
                  <p className="mt-1 text-sm text-[var(--text-tertiary)]">
                    {description}
                  </p>
                )}
              </div>

              <motion.button
                type="button"
                onClick={onClose}
                whileHover={prefersReducedMotion ? undefined : { rotate: 90 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                transition={
                  prefersReducedMotion ? { duration: 0 } : { duration: 0.2 }
                }
                className="rounded-lg p-2 text-[var(--text-tertiary)] transition-colors hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                aria-label="Close filters"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </motion.button>
            </div>

            {/* Divider draws itself in */}
            <motion.div
              aria-hidden="true"
              initial={prefersReducedMotion ? false : { scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { duration: 0.4, delay: 0.1, ease: "easeOut" }
              }
              className="h-px origin-left bg-[var(--border-primary)]"
            />

            {children}

            {/* Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-primary)] pt-4">
              <p className="text-sm text-[var(--text-tertiary)]">
                <span className="relative inline-flex h-5 overflow-hidden align-bottom">
                  <AnimatePresence mode="popLayout" initial={false}>
                    <motion.span
                      key={resultCount}
                      initial={
                        prefersReducedMotion ? false : { y: 12, opacity: 0 }
                      }
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -12, opacity: 0 }}
                      transition={{
                        duration: prefersReducedMotion ? 0 : 0.18,
                        ease: "easeOut",
                      }}
                      className="font-semibold text-[var(--text-primary)]"
                    >
                      {resultCount}
                    </motion.span>
                  </AnimatePresence>
                </span>{" "}
                {resultLabel} found
              </p>

              <div className="flex items-center gap-3">
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={onClear}
                    className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-primary)]"
                  >
                    Clear all
                  </button>
                )}

                <motion.button
                  type="button"
                  onClick={onClose}
                  whileHover={prefersReducedMotion ? undefined : { y: -1 }}
                  whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                  className="rounded-lg bg-[var(--accent-primary)] px-5 py-2 text-sm font-medium text-white transition-colors hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                >
                  Apply filters
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
