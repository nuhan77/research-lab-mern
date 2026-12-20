import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ChevronDown, Search, SlidersHorizontal, X } from "lucide-react";

export interface SearchBarProps {
  /** Current search query (controlled). */
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  /** Accessible name for the search input. */
  label: string;
  /** Whether the filter panel is expanded. */
  filtersOpen: boolean;
  onToggleFilters: () => void;
  /** Id of the panel the Filters button controls (for aria-controls). */
  filtersPanelId: string;
  /** Number of non-search filters currently applied. */
  activeFilterCount?: number;
  /** Optional keyboard hint rendered when the field is empty. */
  shortcutHint?: string;
  className?: string;
}

/**
 * Shared search input + "Filters" toggle.
 *
 * Micro-interactions are intentionally subtle: the icon tilts on focus, the
 * clear button springs in, the count badge pops, and the chevron rotates as
 * the panel opens. All looping/spring motion respects reduced-motion.
 */
export function SearchBar({
  value,
  onChange,
  placeholder,
  label,
  filtersOpen,
  onToggleFilters,
  filtersPanelId,
  activeFilterCount = 0,
  shortcutHint = "/",
  className,
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [focused, setFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const hasValue = value.length > 0;

  // Press "/" anywhere on the page to jump into the search field.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }

      const target = event.target as HTMLElement | null;
      const tag = target?.tagName;
      if (
        tag === "INPUT" ||
        tag === "TEXTAREA" ||
        tag === "SELECT" ||
        target?.isContentEditable
      ) {
        return;
      }

      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape") {
      if (hasValue) {
        onChange("");
      } else {
        inputRef.current?.blur();
      }
    }
  };

  const activeButton = filtersOpen || activeFilterCount > 0;

  return (
    <div className={`flex flex-col gap-3 sm:flex-row ${className ?? ""}`}>
      <div className="relative flex-1">
        {/* Soft focus glow — fades in behind the field. */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-2xl bg-[var(--accent-primary)]/15 blur-lg"
          initial={false}
          animate={{ opacity: focused ? 1 : 0 }}
          transition={{
            duration: prefersReducedMotion ? 0 : 0.3,
            ease: "easeOut",
          }}
        />

        <div className="relative">
          <motion.span
            aria-hidden="true"
            className={`pointer-events-none absolute left-4 top-1/2 z-10 -translate-y-1/2 transition-colors duration-200 ${
              focused
                ? "text-[var(--accent-primary)]"
                : "text-[var(--text-tertiary)]"
            }`}
            initial={false}
            animate={
              prefersReducedMotion
                ? undefined
                : { scale: focused ? 1.08 : 1, rotate: focused ? -6 : 0 }
            }
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Search className="h-5 w-5" aria-hidden="true" />
          </motion.span>

          <input
            ref={inputRef}
            type="search"
            placeholder={placeholder}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={handleKeyDown}
            aria-label={label}
            aria-keyshortcuts={shortcutHint}
            className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] py-3.5 pl-12 pr-12 text-sm text-[var(--text-primary)] shadow-sm outline-none transition-colors duration-200 placeholder:text-[var(--text-tertiary)] focus:border-[var(--accent-primary)] focus:ring-4 focus:ring-[var(--accent-primary)]/10 sm:text-base [&::-webkit-search-cancel-button]:hidden"
          />

          {/* Clear button */}
          <AnimatePresence initial={false}>
            {hasValue && (
              <motion.button
                key="clear"
                type="button"
                onClick={() => {
                  onChange("");
                  inputRef.current?.focus();
                }}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.6, rotate: -45 }
                }
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.6, rotate: 45 }
                }
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: "spring", stiffness: 520, damping: 30 }
                }
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[var(--text-tertiary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                aria-label="Clear search"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </motion.button>
            )}
          </AnimatePresence>

          {/* Keyboard hint */}
          <AnimatePresence initial={false}>
            {!focused && !hasValue && (
              <motion.kbd
                key="shortcut"
                aria-hidden="true"
                initial={prefersReducedMotion ? false : { opacity: 0, x: 6 }}
                animate={{ opacity: 1, x: 0 }}
                exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 6 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.2 }}
                className="pointer-events-none absolute right-3.5 top-1/2 hidden h-6 min-w-6 -translate-y-1/2 items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-1.5 font-sans text-[11px] font-medium text-[var(--text-tertiary)] sm:flex"
              >
                {shortcutHint}
              </motion.kbd>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Filters toggle */}
      <motion.button
        type="button"
        onClick={onToggleFilters}
        aria-expanded={filtersOpen}
        aria-controls={filtersPanelId}
        whileHover={prefersReducedMotion ? undefined : { y: -1 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
        className={`inline-flex items-center justify-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-medium transition-colors duration-200 ${
          activeButton
            ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
            : "border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"
        }`}
      >
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={
            prefersReducedMotion
              ? undefined
              : { rotate: filtersOpen ? 90 : 0, scale: filtersOpen ? 1.05 : 1 }
          }
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex"
        >
          <SlidersHorizontal className="h-4 w-4" />
        </motion.span>

        Filters

        <AnimatePresence initial={false}>
          {activeFilterCount > 0 && (
            <motion.span
              key="filter-count"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 520, damping: 28 }
              }
              className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[var(--accent-primary)] px-1.5 text-xs text-white"
            >
              {activeFilterCount}
            </motion.span>
          )}
        </AnimatePresence>

        <motion.span
          aria-hidden="true"
          initial={false}
          animate={
            prefersReducedMotion ? undefined : { rotate: filtersOpen ? 180 : 0 }
          }
          transition={{
            duration: prefersReducedMotion ? 0 : 0.28,
            ease: "easeInOut",
          }}
          className="flex"
        >
          <ChevronDown className="h-4 w-4" />
        </motion.span>
      </motion.button>
    </div>
  );
}
