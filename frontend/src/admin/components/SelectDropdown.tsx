"use client";

import { useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { Check, ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

interface SelectDropdownProps {
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  error?: boolean;
  className?: string;
  ariaLabel?: string;
  /** Render the trigger at a smaller size (used in compact rows). */
  size?: "md" | "sm";
}

export function SelectDropdown({
  value,
  options,
  onChange,
  placeholder = "Select…",
  disabled = false,
  error = false,
  className = "",
  ariaLabel,
  size = "md",
}: SelectDropdownProps) {
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(-1);
  const [menuStyle, setMenuStyle] = useState<{ top: number; left: number; width: number; maxHeight: number } | null>(null);
  const rootRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const listboxId = useId();
  const reduceMotion = useReducedMotion();

  const selected = options.find((o) => o.value === value) ?? null;
  const selectedIndex = useMemo(() => options.findIndex((o) => o.value === value), [options, value]);
  const hasValue = Boolean(selected && selected.value !== "");

  const updatePosition = () => {
    const trigger = triggerRef.current;
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const gap = 6;
    const viewportPadding = 8;
    const spaceBelow = window.innerHeight - rect.bottom - viewportPadding;
    const spaceAbove = rect.top - viewportPadding;
    // Prefer below; flip above only when clearly tighter below.
    const openAbove = spaceBelow < 180 && spaceAbove > spaceBelow;
    const maxHeight = Math.max(140, Math.min(280, (openAbove ? spaceAbove : spaceBelow) - gap));
    const top = openAbove
      ? Math.max(viewportPadding, rect.top - gap - Math.min(maxHeight, 280))
      : rect.bottom + gap;

    setMenuStyle({
      top,
      left: Math.min(rect.left, window.innerWidth - rect.width - viewportPadding),
      width: rect.width,
      maxHeight,
    });
  };

  useLayoutEffect(() => {
    if (!open) return;
    updatePosition();
    // Reposition on scroll/resize (capture scrolls from modal body too).
    const onScroll = () => updatePosition();
    const onResize = () => updatePosition();
    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, true);
    return () => {
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll, true);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      const t = e.target as Node;
      if (rootRef.current?.contains(t) || menuRef.current?.contains(t)) return;
      setOpen(false);
    };
    document.addEventListener("mousedown", onPointerDown);
    document.addEventListener("touchstart", onPointerDown);
    return () => {
      document.removeEventListener("mousedown", onPointerDown);
      document.removeEventListener("touchstart", onPointerDown);
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    // When opened, focus the selected (or first enabled) option.
    const firstEnabled = options.findIndex((o) => !o.disabled);
    const next = selectedIndex >= 0 && !options[selectedIndex]?.disabled ? selectedIndex : firstEnabled;
    setActiveIndex(next);
  }, [open, options, selectedIndex]);

  useEffect(() => {
    if (!open || activeIndex < 0) return;
    optionRefs.current[activeIndex]?.scrollIntoView?.({ block: "nearest" });
  }, [open, activeIndex]);

  const close = (focusTrigger = true) => {
    setOpen(false);
    if (focusTrigger) triggerRef.current?.focus();
  };

  const commit = (option: SelectOption) => {
    if (option.disabled) return;
    onChange(option.value);
    close(true);
  };

  const moveActive = (direction: 1 | -1) => {
    if (options.length === 0) return;
    let i = activeIndex;
    for (let step = 0; step < options.length; step++) {
      i = (i + direction + options.length) % options.length;
      if (!options[i]?.disabled) {
        setActiveIndex(i);
        return;
      }
    }
  };

  const onTriggerKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (disabled) return;
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          moveActive(1);
        }
        break;
      case "ArrowUp":
        e.preventDefault();
        if (!open) {
          setOpen(true);
        } else {
          moveActive(-1);
        }
        break;
      case "Enter":
      case " ":
        e.preventDefault();
        if (!open) {
          setOpen(true);
        } else if (activeIndex >= 0 && options[activeIndex]) {
          commit(options[activeIndex]);
        }
        break;
      case "Escape":
        if (open) {
          e.preventDefault();
          close(true);
        }
        break;
      case "Tab":
        if (open) setOpen(false);
        break;
      default:
        break;
    }
  };

  const onMenuKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        moveActive(1);
        break;
      case "ArrowUp":
        e.preventDefault();
        moveActive(-1);
        break;
      case "Home":
        e.preventDefault();
        setActiveIndex(options.findIndex((o) => !o.disabled));
        break;
      case "End": {
        e.preventDefault();
        for (let i = options.length - 1; i >= 0; i--) {
          if (!options[i].disabled) {
            setActiveIndex(i);
            break;
          }
        }
        break;
      }
      case "Enter":
      case " ":
        e.preventDefault();
        if (activeIndex >= 0 && options[activeIndex]) commit(options[activeIndex]);
        break;
      case "Escape":
        e.preventDefault();
        close(true);
        break;
      case "Tab":
        setOpen(false);
        break;
      default:
        break;
    }
  };

  const triggerSize = size === "sm" ? "px-3 py-2 text-sm" : "px-3 py-2.5";

  return (
    <div ref={rootRef} className={`relative ${className}`}>
      <button
        ref={triggerRef}
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={open ? listboxId : undefined}
        aria-label={ariaLabel}
        onClick={() => !disabled && setOpen((v) => !v)}
        onKeyDown={onTriggerKeyDown}
        className={[
          "w-full rounded-lg border bg-[var(--bg-primary)] text-left transition-colors duration-150",
          "focus:outline-none focus:ring-2 focus:ring-[var(--accent-primary)]",
          "disabled:opacity-60 disabled:cursor-not-allowed",
          triggerSize,
          error ? "border-red-500 focus:ring-red-500" : "border-[var(--border-primary)] hover:border-[var(--text-tertiary)]",
          open ? "ring-2 ring-[var(--accent-primary)] border-[var(--accent-primary)]" : "",
        ].join(" ")}
      >
        <span className="flex items-center justify-between gap-3">
          <span className={`block truncate ${hasValue ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]"}`}>
            {selected ? selected.label : placeholder}
          </span>
          <ChevronDown
            className={`w-4 h-4 shrink-0 text-[var(--text-tertiary)] transition-transform duration-200 ${open ? "rotate-180 text-[var(--accent-primary)]" : ""}`}
            aria-hidden="true"
          />
        </span>
      </button>

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {open && menuStyle && (
              <motion.div
                ref={menuRef}
                id={listboxId}
                role="listbox"
                aria-label={ariaLabel}
                tabIndex={-1}
                onKeyDown={onMenuKeyDown}
                initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: -10 }}
                animate={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
                exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: "fixed",
                  top: menuStyle.top,
                  left: menuStyle.left,
                  width: menuStyle.width,
                  maxHeight: menuStyle.maxHeight,
                  zIndex: 80,
                  transformOrigin: "top",
                }}
                className="overflow-auto rounded-lg border border-[var(--border-primary)] bg-[var(--bg-primary)] shadow-lg shadow-black/8 p-1.5"
              >
                {options.map((option, index) => {
                  const isSelected = option.value === value;
                  const isActive = index === activeIndex;
                  return (
                    <button
                      key={`${option.value}-${index}`}
                      ref={(el) => {
                        optionRefs.current[index] = el;
                      }}
                      type="button"
                      role="option"
                      aria-selected={isSelected}
                      disabled={option.disabled}
                      onMouseEnter={() => !option.disabled && setActiveIndex(index)}
                      onClick={() => commit(option)}
                      className={[
                        "w-full flex items-center justify-between gap-3 px-3 py-2 rounded-md text-sm text-left transition-colors duration-100",
                        option.disabled
                          ? "text-[var(--text-tertiary)] opacity-50 cursor-not-allowed"
                          : isSelected
                            ? "bg-[var(--accent-primary)]/10 text-[var(--accent-primary)]"
                            : isActive
                              ? "bg-[var(--bg-tertiary)] text-[var(--text-primary)]"
                              : "text-[var(--text-secondary)] hover:bg-[var(--bg-tertiary)] hover:text-[var(--text-primary)]",
                      ].join(" ")}
                    >
                      <span className="truncate">{option.label}</span>
                      {isSelected && <Check className="w-4 h-4 shrink-0" aria-hidden="true" />}
                    </button>
                  );
                })}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}

