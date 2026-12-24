
import { useCallback, useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Search, SlidersHorizontal, ChevronDown, X, Check, RotateCcw } from "lucide-react";

// ==================================================
// TYPES
// ==================================================

export interface SearchFilterOption {
  label: string;
  value: string;
}

export interface SearchFilter {
  id: string;
  label: string;
  value: string;
  defaultValue: string;
  options: SearchFilterOption[];
  onChange: (value: string) => void;
  description?: string;
}

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  label: string;
  filters?: SearchFilter[];
  filtersOpen?: boolean;
  onToggleFilters?: () => void;
  onCloseFilters?: () => void;
  shortcutHint?: string;
  filtersPanelId?: string;
  className?: string;
}

// ==================================================
// MAIN SEARCH BAR
// ==================================================

export function SearchBar({
  value,
  onChange,
  placeholder,
  label,
  filters = [],
  filtersOpen,
  onToggleFilters,
  onCloseFilters,
  shortcutHint = "/",
  filtersPanelId,
  className = "",
}: SearchBarProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const filterButtonRef = useRef<HTMLButtonElement>(null);

  const generatedId = useId();
  const panelId = filtersPanelId ?? generatedId;

  const prefersReducedMotion = useReducedMotion();

  const [focused, setFocused] = useState(false);
  const [internalFiltersOpen, setInternalFiltersOpen] = useState(false);
  const [panelWidth, setPanelWidth] = useState(624);

  // Keep the floating panel up to 30% wider than its default 480px,
  // but never wider than the search bar container.
  useEffect(() => {
    const element = rootRef.current;
    if (!element) return;

    const update = () =>
      setPanelWidth(
        Math.min(624, element.offsetWidth, window.innerWidth - 32)
      );

    update();

    const observer = new ResizeObserver(update);
    observer.observe(element);
    window.addEventListener("resize", update);

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", update);
    };
  }, []);

  const isControlled = filtersOpen !== undefined;
  const isOpen = isControlled ? filtersOpen : internalFiltersOpen;

  const hasValue = value.trim().length > 0;

  // Active filters are calculated automatically.
  const activeFilters = filters.filter(
    (filter) => filter.value !== filter.defaultValue
  );

  const activeFilterCount = activeFilters.length;
  const hasActiveFilters = activeFilterCount > 0;
  const hasAnythingSelected = hasValue || hasActiveFilters;

  const smoothEase = [0.22, 1, 0.36, 1] as const;

  // -----------------------------------------------
  // FILTER PANEL STATE
  // -----------------------------------------------

  const toggleFilters = useCallback(() => {
    if (!isControlled) {
      setInternalFiltersOpen((previous) => !previous);
    }

    onToggleFilters?.();
  }, [isControlled, onToggleFilters]);

  const closeFilters = useCallback(() => {
    if (!isControlled) {
      setInternalFiltersOpen(false);
    } else if (onCloseFilters) {
      onCloseFilters();
    } else {
      onToggleFilters?.();
    }
  }, [isControlled, onCloseFilters, onToggleFilters]);

  // -----------------------------------------------
  // CLOSE ON OUTSIDE CLICK
  // -----------------------------------------------

useEffect(() => {
  if (!isOpen) return;

  const handleOutsideClick = (event: PointerEvent) => {
    const target = event.target;

    if (target instanceof Element && target.closest("[data-search-filter-menu]")) {
      return;
    }

    if (
      target instanceof Node &&
      rootRef.current &&
      !rootRef.current.contains(target)
    ) {
      closeFilters();
    }
  };

  document.addEventListener("pointerdown", handleOutsideClick);

  return () => {
    document.removeEventListener("pointerdown", handleOutsideClick);
  };
}, [isOpen, closeFilters]);

  // -----------------------------------------------
  // KEYBOARD SHORTCUTS
  // -----------------------------------------------

  useEffect(() => {
    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape" && isOpen) {
        closeFilters();
        filterButtonRef.current?.focus();
        return;
      }

      if (
        event.key !== shortcutHint ||
        event.metaKey ||
        event.ctrlKey ||
        event.altKey
      ) {
        return;
      }

      const target = event.target;

      if (target instanceof HTMLElement) {
        if (
          target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable
        ) {
          return;
        }
      }

      event.preventDefault();
      inputRef.current?.focus();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, shortcutHint, closeFilters]);

  // -----------------------------------------------
  // SEARCH INPUT
  // -----------------------------------------------

  const handleInputKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Escape" && hasValue) {
      event.stopPropagation();
      onChange("");
    }
  };

  const clearSearch = () => {
    onChange("");
    inputRef.current?.focus();
  };

  // -----------------------------------------------
  // CLEAR ALL FILTERS
  // -----------------------------------------------

  const clearAllFilters = () => {
    onChange("");

    filters.forEach((filter) => {
      if (filter.value !== filter.defaultValue) {
        filter.onChange(filter.defaultValue);
      }
    });
  };

  // -----------------------------------------------
  // ANIMATIONS
  // -----------------------------------------------

  const panelTransition = prefersReducedMotion
    ? { duration: 0 }
    : {
        height: { duration: 0.38, ease: smoothEase },
        opacity: { duration: 0.25, ease: smoothEase },
        y: { duration: 0.3, ease: smoothEase },
      };

  const contentTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.28, delay: 0.06, ease: smoothEase };

  const iconTransition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.25, ease: smoothEase };

  // -----------------------------------------------
  // RENDER
  // -----------------------------------------------

  return (
    <div ref={rootRef} className={`relative z-30 w-full ${className}`}>

      {/* ==========================================
          SEARCH INPUT AND FILTER BUTTON
      ========================================== */}

      <div className="flex flex-col gap-3 sm:flex-row">

        {/* SEARCH INPUT */}

        <div className="relative min-w-0 flex-1">

          <Search className={`absolute left-4 top-1/2 z-10 h-5 w-5 -translate-y-1/2 transition-colors duration-200 ${focused ? "text-[var(--accent-primary)]" : "text-[var(--text-tertiary)]"}`} aria-hidden="true" />

          <input
            ref={inputRef}
            type="search"
            placeholder={placeholder}
            value={value}
            onChange={(event) => onChange(event.target.value)}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onKeyDown={handleInputKeyDown}
            aria-label={label}
            aria-keyshortcuts={shortcutHint}
            className="w-full rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] py-3.5 pl-12 pr-12 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none shadow-sm transition-[border-color,box-shadow] duration-200 focus:border-[var(--accent-primary)] focus:ring-4 focus:ring-[var(--accent-primary)]/10 sm:text-base [&::-webkit-search-cancel-button]:hidden"
          />

          {/* CLEAR SEARCH / SHORTCUT */}

          <AnimatePresence initial={false}>
            {hasValue ? (
              <motion.button
                key="clear"
                type="button"
                onClick={clearSearch}
                initial={{ opacity: 0, scale: 0.75 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.75 }}
                transition={iconTransition}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1.5 text-[var(--text-tertiary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
              >
                <X className="h-4 w-4" />
              </motion.button>
            ) : (
              !focused && (
                <motion.kbd
                  key="shortcut"
                  initial={{ opacity: 0, x: 5 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 5 }}
                  transition={iconTransition}
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3.5 top-1/2 hidden h-6 min-w-6 -translate-y-1/2 items-center justify-center rounded-md border border-[var(--border-primary)] bg-[var(--bg-secondary)] px-1.5 font-sans text-[11px] font-medium text-[var(--text-tertiary)] sm:flex"
                >
                  {shortcutHint}
                </motion.kbd>
              )
            )}
          </AnimatePresence>
        </div>

        {/* ========================================
            FILTER BUTTON AND ABSOLUTE PANEL
        ======================================== */}

        <div className="relative flex shrink-0 justify-end">

          {/* FILTER BUTTON */}

          <motion.button
            ref={filterButtonRef}
            type="button"
            onClick={toggleFilters}
            aria-expanded={isOpen}
            aria-controls={panelId}
            layout
            whileHover={prefersReducedMotion ? undefined : { y: -1 }}
            whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
            transition={{
              layout: { type: "spring", stiffness: 420, damping: 32 },
              y: { duration: 0.2 },
            }}
            className={`inline-flex shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-xl border px-5 py-3.5 text-sm font-medium transition-[background-color,border-color,color] duration-200 ${isOpen || hasActiveFilters ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] shadow-sm" : "border-[var(--border-primary)] bg-[var(--bg-primary)] text-[var(--text-secondary)] hover:border-[var(--accent-primary)]/50 hover:text-[var(--accent-primary)]"}`}
          >
            <SlidersHorizontal className="h-4 w-4 shrink-0" aria-hidden="true" />

            <span>Filters</span>

            {/* ANIMATED FILTER COUNT */}

            <AnimatePresence initial={false} mode="popLayout">
              {hasActiveFilters && (
                <motion.span
                  key="filter-count"
                  layout
                  initial={{ opacity: 0, width: 0, scale: 0.5 }}
                  animate={{ opacity: 1, width: "auto", scale: 1 }}
                  exit={{ opacity: 0, width: 0, scale: 0.5 }}
                  transition={{
                    layout: { type: "spring", stiffness: 420, damping: 32 },
                    opacity: { duration: 0.18 },
                    width: { duration: 0.25, ease: smoothEase },
                    scale: { duration: 0.2 },
                  }}
                  className="flex h-5 min-w-5 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[var(--accent-primary)] px-1.5 text-xs font-semibold tabular-nums text-white"
                >
                  {activeFilterCount}
                </motion.span>
              )}
            </AnimatePresence>

            <motion.span
              animate={{ rotate: isOpen ? 180 : 0 }}
              transition={iconTransition}
              className="flex shrink-0"
              aria-hidden="true"
            >
              <ChevronDown className="h-4 w-4" />
            </motion.span>
          </motion.button>

          {/* ======================================
              FLOATING FILTER PANEL

              Absolute positioning means it does
              not increase the page height.
          ====================================== */}

          <AnimatePresence initial={false}>
            {isOpen && filters.length > 0 && (
              <motion.div
                key="filter-panel"
                id={panelId}
                role="region"
                aria-label="Search filters"
                initial={{ height: 0, opacity: 0, y: -5 }}
                animate={{ height: "auto", opacity: 1, y: 0 }}
                exit={{ height: 0, opacity: 0, y: -5 }}
                transition={panelTransition}
                style={{
                  transformOrigin: "top right",
                  width: panelWidth,
                }}
                className="absolute right-0 top-full z-50 mt-3 overflow-hidden rounded-2xl border border-[var(--border-primary)] bg-[var(--bg-primary)] shadow-xl shadow-black/10"
              >
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={contentTransition}
                  className="max-h-[min(70vh,600px)]  overflow-y-auto"
                >

                  {/* PANEL HEADER */}

                  <div className="sticky top-0 z-10 flex items-center justify-between gap-3 border-b border-[var(--border-primary)] bg-[var(--bg-primary)] px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]">
                        <SlidersHorizontal className="h-4 w-4" />
                      </div>

                      <div>
                        <h3 className="text-sm font-semibold text-[var(--text-primary)]">
                          Refine results
                        </h3>
                        <p className="mt-0.5 text-xs text-[var(--text-tertiary)]">
                          Customize your search
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={closeFilters}
                      aria-label="Close filters"
                      className="rounded-lg p-2 text-[var(--text-tertiary)] transition-colors duration-200 hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {/* CUSTOM FILTER DROPDOWNS */}

                  <div className="grid grid-cols-1 gap-5 p-5 sm:grid-cols-2 sm:p-6">
                    {filters.map((filter) => (
                      <FilterDropdown
                        key={filter.id}
                        filter={filter}
                        prefersReducedMotion={!!prefersReducedMotion}
                      />
                    ))}
                  </div>

                  {/* PANEL FOOTER */}

                  <div className="flex items-center justify-between gap-3 border-t border-[var(--border-primary)] px-5 py-4">
                    <span className="text-xs text-[var(--text-tertiary)]">
                      {activeFilterCount} active {activeFilterCount === 1 ? "filter" : "filters"}
                    </span>

                    <button
                      type="button"
                      onClick={clearAllFilters}
                      disabled={!hasAnythingSelected}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-primary)] transition-opacity hover:opacity-70 disabled:cursor-not-allowed disabled:opacity-40"
                    >
                      <RotateCcw className="h-3.5 w-3.5" />
                      Clear all
                    </button>
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* ==========================================
          ACTIVE SELECTIONS

          Normal document flow.
          Only the filter panel is absolute.
      ========================================== */}

      <AnimatePresence initial={false}>
        {hasAnythingSelected && (
          <motion.div
            key="active-selections"
            initial={{ opacity: 0, height: 0, y: -5 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -5 }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 0.28, ease: smoothEase }}
            className="overflow-hidden"
          >
            <div className="mt-4 border-t border-[var(--border-primary)]/70 pt-3">
              <div className="flex flex-wrap items-center gap-2" aria-live="polite">

                {/* SECTION LABEL */}

                <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-[var(--text-tertiary)]">
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                  Active:
                </span>

                {/* SEARCH QUERY */}

                {hasValue && (
                  <motion.span
                    layout
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--border-primary)] bg-[var(--bg-secondary)] py-1 pl-3 pr-1.5 text-xs"
                  >
                    <span className="text-[var(--text-tertiary)]">Search:</span>
                    <span className="max-w-[180px] truncate font-medium text-[var(--text-primary)]">{value}</span>
                    <button
                      type="button"
                      onClick={clearSearch}
                      aria-label="Remove search query"
                      className="rounded-full p-1 text-[var(--text-tertiary)] transition-colors hover:bg-[var(--bg-primary)] hover:text-[var(--text-primary)]"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </motion.span>
                )}

                {/* SELECTED FILTERS */}

                <AnimatePresence initial={false}>
                  {activeFilters.map((filter) => {
                    const selectedOption = filter.options.find((option) => option.value === filter.value);
                    const displayValue = selectedOption?.label ?? filter.value;

                    return (
                      <motion.span
                        layout
                        key={filter.id}
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/20 bg-[var(--accent-primary)]/10 py-1 pl-3 pr-1.5 text-xs"
                      >
                        <span className="text-[var(--accent-primary)]/70">{filter.label}:</span>
                        <span className="max-w-[180px] truncate font-semibold text-[var(--accent-primary)]">{displayValue}</span>
                        <button
                          type="button"
                          onClick={() => filter.onChange(filter.defaultValue)}
                          aria-label={`Remove ${filter.label} filter`}
                          className="rounded-full p-1 text-[var(--accent-primary)] transition-colors hover:bg-[var(--accent-primary)]/15"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </motion.span>
                    );
                  })}
                </AnimatePresence>

                {/* CLEAR ALL */}

                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="ml-auto inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--text-tertiary)] transition-colors hover:bg-[var(--bg-secondary)] hover:text-[var(--accent-primary)]"
                >
                  <RotateCcw className="h-3 w-3" />
                  Clear all
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ==================================================
// CUSTOM DROPDOWN
// Internal to SearchBar. No separate import needed.
// ==================================================

function FilterDropdown({
  filter,
  prefersReducedMotion,
}: {
  filter: SearchFilter;
  prefersReducedMotion: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  const generatedId = useId();

  const [isOpen, setIsOpen] = useState(false);

  const [position, setPosition] = useState<{
    top: number;
    left: number;
    width: number;
    maxHeight: number;
    side: "top" | "bottom";
  } | null>(null);

  const selectedOption = filter.options.find(
    (option) => option.value === filter.value
  );

  const smoothEase = [0.22, 1, 0.36, 1] as const;

  // -----------------------------------------------
  // POSITION THE DROPDOWN RELATIVE TO ITS BUTTON
  // -----------------------------------------------

  useLayoutEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const trigger = triggerRef.current;

      if (!trigger) return;

      const rect = trigger.getBoundingClientRect();

      const margin = 8;
      const spacing = 7;

      const width = Math.min(rect.width, window.innerWidth - margin * 2);
      const left = Math.max(
        margin,
        Math.min(rect.left, window.innerWidth - width - margin)
      );

      const desiredHeight = Math.min(
        224,
        filter.options.length * 42 + 12
      );

      const spaceBelow = window.innerHeight - rect.bottom - margin;
      const spaceAbove = rect.top - margin;

      const openUp =
        spaceBelow < Math.min(desiredHeight, 120) &&
        spaceAbove > spaceBelow;

      const availableSpace = openUp ? spaceAbove : spaceBelow;

      const maxHeight = Math.max(
        48,
        Math.min(224, availableSpace)
      );

      const actualHeight = Math.min(desiredHeight, maxHeight);

      const top = openUp
        ? Math.max(margin, rect.top - actualHeight - spacing)
        : rect.bottom + spacing;

      setPosition({
        top,
        left,
        width,
        maxHeight,
        side: openUp ? "top" : "bottom",
      });
    };

    updatePosition();

    // Keep the dropdown attached to its trigger during scrolling.
    window.addEventListener("resize", updatePosition);
    window.addEventListener("scroll", updatePosition, true);

    return () => {
      window.removeEventListener("resize", updatePosition);
      window.removeEventListener("scroll", updatePosition, true);
    };
  }, [isOpen, filter.options.length]);

  // -----------------------------------------------
  // CLOSE ON OUTSIDE CLICK
  // -----------------------------------------------

  useEffect(() => {
    if (!isOpen) return;

    const handleOutsideClick = (event: PointerEvent) => {
      const target = event.target;

      if (!(target instanceof Node)) return;

      if (triggerRef.current?.contains(target)) return;
      if (menuRef.current?.contains(target)) return;

      setIsOpen(false);
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () => {
      document.removeEventListener("pointerdown", handleOutsideClick);
    };
  }, [isOpen]);

  // -----------------------------------------------
  // KEYBOARD HANDLING
  // -----------------------------------------------

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.key === "Escape") {
        event.stopPropagation();
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  // -----------------------------------------------
  // ANIMATION
  // -----------------------------------------------

  const dropdownTransition = prefersReducedMotion
    ? { duration: 0 }
    : {
        duration: 0.2,
        ease: smoothEase,
      };

  // -----------------------------------------------
  // RENDER
  // -----------------------------------------------

  return (
    <>
      {/* DROPDOWN TRIGGER */}

      <div ref={rootRef} className="relative flex min-w-0 flex-col gap-2">
        <label className="text-xs font-semibold uppercase tracking-wider text-[var(--text-secondary)]">
          {filter.label}
        </label>

        <motion.button
          ref={triggerRef}
          type="button"
          onClick={() => setIsOpen((previous) => !previous)}
          aria-haspopup="listbox"
          aria-expanded={isOpen}
          aria-controls={`filter-options-${generatedId}`}
          whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
          className={`flex w-full items-center justify-between gap-3 rounded-xl border px-3.5 py-2 text-left text-sm outline-none transition-[border-color,background-color,box-shadow] duration-200 focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)]/20 ${
            isOpen
              ? "border-[var(--accent-primary)] bg-[var(--accent-primary)]/[0.04] shadow-sm"
              : "border-[var(--border-primary)] bg-[var(--bg-secondary)] hover:border-[var(--accent-primary)]/50"
          }`}
        >
          <span className={`min-w-0 truncate ${selectedOption ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}>
            {selectedOption?.label ?? "Choose an option"}
          </span>

          <motion.span
            animate={{ rotate: isOpen ? 180 : 0 }}
            transition={dropdownTransition}
            className={`flex shrink-0 items-center justify-center rounded-md p-1 ${
              isOpen
                ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                : "text-[var(--text-tertiary)]"
            }`}
          >
            <ChevronDown className="h-4 w-4" />
          </motion.span>
        </motion.button>

        {filter.description && (
          <p className="text-xs text-[var(--text-tertiary)]">
            {filter.description}
          </p>
        )}
      </div>

      {/* PORTAL DROPDOWN MENU */}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {isOpen && position && (
              <motion.div
                ref={menuRef}
                key="dropdown-menu"
                id={`filter-options-${generatedId}`}
                data-search-filter-menu="true"
                role="listbox"
                aria-label={filter.label}
                initial={{
                  opacity: 0,
                  y: position.side === "bottom" ? -6 : 6,
                  scale: 0.98,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  y: position.side === "bottom" ? -4 : 4,
                  scale: 0.98,
                }}
                transition={dropdownTransition}
                style={{
                  position: "fixed",
                  top: position.top,
                  left: position.left,
                  width: position.width,
                  maxHeight: position.maxHeight,
                  zIndex: 40,
                  transformOrigin:
                    position.side === "bottom" ? "top center" : "bottom center",
                }}
                className="overflow-y-auto rounded-xl border border-[var(--border-primary)] bg-[var(--bg-primary)] p-1.5 shadow-xl shadow-black/10"
              >
                {filter.options.map((option) => {
                  const isSelected = option.value === filter.value;

                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      onClick={() => {
                        filter.onChange(option.value);
                        setIsOpen(false);
                      }}
                      className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors duration-150 ${
                        isSelected
                          ? "bg-[var(--accent-primary)]/10 font-medium text-[var(--accent-primary)]"
                          : "text-[var(--text-secondary)] hover:bg-[var(--bg-secondary)] hover:text-[var(--text-primary)]"
                      }`}
                    >
                      <span className="min-w-0 truncate">
                        {option.label}
                      </span>

                      {isSelected && (
                        <Check className="h-4 w-4 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
