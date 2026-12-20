import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { X } from "lucide-react";

export interface ActiveFilter {
  /** Stable key used for the exit animation. */
  key: string;
  /** Text shown inside the chip. */
  label: string;
  onRemove: () => void;
}

export interface ActiveFiltersProps {
  filters: ActiveFilter[];
  onClearAll: () => void;
  className?: string;
}

/**
 * Animated summary of the currently applied filters. Chips spring in and out
 * as filters change, and the row reflows with a layout transition.
 */
export function ActiveFilters({
  filters,
  onClearAll,
  className,
}: ActiveFiltersProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <AnimatePresence initial={false}>
      {filters.length > 0 && (
        <motion.div
          key="active-filters"
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.22, ease: "easeInOut" }
          }
          className={`overflow-hidden ${className ?? ""}`}
        >
          <div className="flex flex-wrap items-center gap-2 pb-1">
            <span className="text-sm text-[var(--text-tertiary)]">
              Active:
            </span>

            <AnimatePresence mode="popLayout" initial={false}>
              {filters.map((filter) => (
                <motion.span
                  layout={!prefersReducedMotion}
                  key={filter.key}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.82, y: 6 }
                  }
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.85 }
                  }
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 480, damping: 32 }
                  }
                  className="inline-flex items-center gap-1 rounded-full border border-[var(--accent-primary)]/20 bg-[var(--accent-primary)]/10 px-3 py-1 text-sm text-[var(--accent-primary)]"
                >
                  {filter.label}

                  <motion.button
                    type="button"
                    onClick={filter.onRemove}
                    whileTap={
                      prefersReducedMotion ? undefined : { scale: 0.75 }
                    }
                    className="rounded-full p-0.5 transition-colors hover:bg-[var(--accent-primary)]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    aria-label={`Remove filter: ${filter.label}`}
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </motion.button>
                </motion.span>
              ))}
            </AnimatePresence>

            <motion.button
              type="button"
              onClick={onClearAll}
              whileHover={prefersReducedMotion ? undefined : { x: 1 }}
              className="ml-1 text-sm text-[var(--text-tertiary)] transition-colors hover:text-[var(--accent-primary)]"
            >
              Clear all
            </motion.button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
