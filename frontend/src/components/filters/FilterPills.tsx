import { motion, useReducedMotion } from "motion/react";

export interface FilterOption {
  label: string;
  value: string;
}

export interface FilterPillsProps {
  label: string;
  /** Accepts plain strings or explicit label/value pairs. */
  options: ReadonlyArray<string | FilterOption>;
  value: string;
  onChange: (value: string) => void;
  /** Unique id so the sliding highlight does not jump between groups. */
  groupId: string;
  className?: string;
}

/**
 * A labelled group of toggle pills. The selected background slides between
 * options with a shared layout animation.
 */
export function FilterPills({
  label,
  options,
  value,
  onChange,
  groupId,
  className,
}: FilterPillsProps) {
  const prefersReducedMotion = useReducedMotion();

  const normalized: FilterOption[] = options.map((option) =>
    typeof option === "string" ? { label: option, value: option } : option
  );

  return (
    <div className={`space-y-3 ${className ?? ""}`}>
      <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
        {label}
      </h3>

      <div className="flex flex-wrap gap-2" role="group" aria-label={label}>
        {normalized.map((option) => {
          const selected = value === option.value;

          return (
            <motion.button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              aria-pressed={selected}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
              className={`relative isolate rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 ${
                selected
                  ? "border-[var(--accent-primary)] text-white"
                  : "border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
              }`}
            >
              {selected && (
                <motion.span
                  aria-hidden="true"
                  layoutId={`filter-pill-${groupId}`}
                  className="absolute inset-0 -z-10 rounded-full bg-[var(--accent-primary)] shadow-md"
                  transition={
                    prefersReducedMotion
                      ? { duration: 0 }
                      : { type: "spring", stiffness: 420, damping: 34 }
                  }
                />
              )}
              {option.label}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
