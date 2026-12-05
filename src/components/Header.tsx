
"use client";

import { useState, useEffect, useLayoutEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Sun, Moon, ChevronDown, Search } from "lucide-react";
import { useTheme } from "@/hooks/useTheme";
import { LogoIcon } from "@/assets/svg/logo";
import { navItems } from "@/data/navigation";

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [indicator, setIndicator] = useState<{ left: number; width: number } | null>(null);
  const { theme, toggleTheme } = useTheme();
  const location = useLocation();
  const navRefs = useRef<Map<string, HTMLElement>>(new Map());
  const navContainerRef = useRef<HTMLDivElement>(null);

  const getActiveKey = (pathname: string): string => {
    // First, try exact matches
    for (const item of navItems) {
      if (item.href === pathname) {
        return item.key;
      }
    }

    // Then try prefix matches (longest first for most specific match)
    // Exclude "/" from prefix matching since everything starts with "/"
    const sortedItems = [...navItems]
      .filter((item) => item.href !== "/")
      .sort((a, b) => b.href.length - a.href.length);

    for (const item of sortedItems) {
      if (pathname.startsWith(item.href)) {
        return item.key;
      }
    }

    // Fall back to "more" for unmatched routes
    return "more";
  };

  const activeKey = getActiveKey(location.pathname);

  // Measure the active nav label and position the underline against the
  // nav container. Using getBoundingClientRect avoids offsetLeft being
  // relative to the dropdown wrapper instead of the nav container.
  useLayoutEffect(() => {
    const updateIndicator = () => {
      const el = navRefs.current.get(activeKey);
      const container = navContainerRef.current;
      if (!el || !container) return;

      const elRect = el.getBoundingClientRect();
      const containerRect = container.getBoundingClientRect();
      // Extend the line a little on each side (x-axis) so it's wider than the text
      const xExtension = 12;
      setIndicator({
        left: elRect.left - containerRect.left - xExtension / 2,
        width: elRect.width + xExtension,
      });
    };

    updateIndicator();

    window.addEventListener("resize", updateIndicator);
    // Re-measure once web fonts have loaded (widths can change)
    if (document.fonts?.ready) {
      document.fonts.ready.then(updateIndicator).catch(() => {});
    }

    return () => window.removeEventListener("resize", updateIndicator);
  }, [activeKey]);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileMenuOpen(false);
        setOpenDropdown(null);
      }
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleDropdownToggle = (key: string) => {
    setOpenDropdown(openDropdown === key ? null : key);
  };

  const closeOnEscape = () => {
    setIsMobileMenuOpen(false);
    setOpenDropdown(null);
    setIsSearchOpen(false);
  };

  // Native browser keyboard event
  useEffect(() => {
    const handleDocumentKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeOnEscape();
      }
    };

    document.addEventListener("keydown", handleDocumentKeyDown);
    return () => document.removeEventListener("keydown", handleDocumentKeyDown);
  }, []);

  // React keyboard event
  const handleKeyDown = (e: React.KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape") {
      closeOnEscape();
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-[var(--bg-primary)]/95 backdrop-blur-md border-b border-[var(--border-primary)] shadow-sm"
          : "bg-transparent"
      }`}
      role="banner"
    >
      <nav
        className="mx-auto max-w-[1400px] px-4 md:px-8"
        aria-label="Main navigation"
        onKeyDown={handleKeyDown}
      >
        <div className="flex h-16 md:h-20 items-center justify-between gap-4">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center gap-3 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] rounded-md -ml-1"
            aria-label="NEXUS Research Laboratory - Home"
          >
            <LogoIcon
              variant={theme === "dark" ? "light" : "default"}
              size={36}
              aria-hidden="true"
            />
            <span className="hidden sm:block font-serif text-xl md:text-2xl font-medium text-[var(--text-primary)] tracking-tight">
              NEXUS
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div ref={navContainerRef} className="hidden lg:flex lg:items-center lg:gap-1 relative">
            {/* Animated underline indicator */}
            {indicator && (
              <motion.div
                className="absolute bottom-0 h-0.5 bg-[var(--accent-primary)] rounded-full"
                initial={false}
                animate={{ left: indicator.left, width: indicator.width }}
                transition={{ type: "spring", stiffness: 500, damping: 40, mass: 0.6 }}
                aria-hidden="true"
              />
            )}

            {navItems.map((item) => {
              if (item.type === "link") {
                return (
                  <Link
                    key={item.key}
                    to={item.href}
                    className="relative px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] z-10"
                  >
                    <span
                      ref={(el) => {
                        if (el) navRefs.current.set(item.key, el);
                        else navRefs.current.delete(item.key);
                      }}
                    >
                      {item.label}
                    </span>
                  </Link>
                );
              }

              return (
                <div
                  key={item.key}
                  className="relative"
                  onMouseEnter={() => setOpenDropdown(item.key)}
                  onMouseLeave={() => setOpenDropdown(null)}
                >
                  <button
                    type="button"
                    className="flex items-center gap-1 px-3 py-2 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)] z-10"
                    aria-haspopup="true"
                    aria-expanded={openDropdown === item.key}
                    aria-label={`${item.label} menu`}
                  >
                    <span
                      ref={(el) => {
                        if (el) navRefs.current.set(item.key, el);
                        else navRefs.current.delete(item.key);
                      }}
                    >
                      {item.label}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        openDropdown === item.key ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  <AnimatePresence>
                    {openDropdown === item.key && item.children && (
                      <motion.div
                        initial={{ opacity: 0, y: -8, scaleY: 0.95 }}
                        animate={{ opacity: 1, y: 0, scaleY: 1 }}
                        exit={{ opacity: 0, y: -8, scaleY: 0.95 }}
                        transition={{
                          duration: 0.15,
                          ease: [0.25, 0.46, 0.45, 0.94],
                        }}
                        className="absolute top-full left-0 mt-1 min-w-[220px] rounded-xl bg-[var(--bg-primary)] border border-[var(--border-primary)] shadow-lg py-2 overflow-hidden"
                        role="menu"
                      >
                        <div className="px-2 py-1 border-b border-[var(--border-primary)]">
                          <p className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[var(--text-tertiary)]">
                            {item.label}
                          </p>
                        </div>

                        {item.children.map((child) => (
                          <Link
                            key={child.key}
                            to={child.href}
                            className="block px-3 py-2 text-sm text-[var(--text-secondary)] hover:text-[var(--accent-primary)] transition-colors duration-150 rounded-lg"
                            role="menuitem"
                            onClick={() => setOpenDropdown(null)}
                          >
                            {child.label}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2">
            {/* Search Button */}
            <button
              type="button"
              className="hidden sm:flex p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Open search"
            >
              <Search className="w-5 h-5" aria-hidden="true" />
            </button>

            {/* Theme Toggle */}
            <button
              type="button"
              onClick={toggleTheme}
              className="p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
              aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            >
              {theme === "light" ? (
                <Moon className="w-5 h-5" aria-hidden="true" />
              ) : (
                <Sun className="w-5 h-5" aria-hidden="true" />
              )}
            </button>

            {/* Mobile Menu Button */}
            <button
              type="button"
              className="lg:hidden p-2 text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6" aria-hidden="true" />
              ) : (
                <Menu className="w-6 h-6" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{
                duration: 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="lg:hidden overflow-hidden border-t border-[var(--border-primary)] bg-[var(--bg-primary)]"
            >
              <div className="px-4 py-4 space-y-1">
                {navItems.map((item) => {
                  if (item.type === "link") {
                    return (
                      <Link
                        key={item.key}
                        to={item.href}
                        className="block px-3 py-3 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 rounded-lg"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {item.label}
                      </Link>
                    );
                  }

                  return (
                    <div key={item.key}>
                      <button
                        type="button"
                        className="w-full flex items-center justify-between px-3 py-3 text-base font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors duration-150 rounded-lg"
                        onClick={() => handleDropdownToggle(item.key)}
                        aria-expanded={openDropdown === item.key}
                      >
                        {item.label}
                        <ChevronDown
                          className={`w-5 h-5 transition-transform duration-200 ${
                            openDropdown === item.key ? "rotate-180" : ""
                          }`}
                          aria-hidden="true"
                        />
                      </button>

                      <AnimatePresence>
                        {openDropdown === item.key && item.children && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: "auto" }}
                            exit={{ opacity: 0, height: 0 }}
                            className="mt-1 ml-4 space-y-1 border-l-2 border-[var(--accent-primary)] pl-3"
                          >
                            {item.children.map((child) => (
                              <Link
                                key={child.key}
                                to={child.href}
                                className="block px-2 py-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors duration-150"
                                onClick={() => {
                                  setIsMobileMenuOpen(false);
                                  setOpenDropdown(null);
                                }}
                              >
                                {child.label}
                              </Link>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-[var(--bg-primary)]/98 backdrop-blur-sm flex items-start justify-center pt-24 px-4"
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            onClick={() => setIsSearchOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{
                duration: 0.2,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="w-full max-w-2xl bg-[var(--bg-primary)] border border-[var(--border-primary)] rounded-2xl shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative">
                <label htmlFor="search-input" className="sr-only">
                  Search NEXUS Lab
                </label>
                <Search
                  className="absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 text-[var(--text-tertiary)]"
                  aria-hidden="true"
                />
                <input
                  id="search-input"
                  type="search"
                  autoFocus
                  placeholder="Search publications, projects, people, news..."
                  className="w-full px-14 py-4 text-lg text-[var(--text-primary)] placeholder-[var(--text-tertiary)] bg-transparent border-none outline-none"
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="absolute right-5 top-1/2 -translate-y-1/2 p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)] transition-colors"
                  aria-label="Close search"
                >
                  <X className="w-6 h-6" aria-hidden="true" />
                </button>
              </div>

              <div className="border-t border-[var(--border-primary)] px-6 py-4">
                <p className="text-sm text-[var(--text-tertiary)]">
                  Press{" "}
                  <kbd className="px-2 py-0.5 bg-[var(--bg-tertiary)] border border-[var(--border-primary)] rounded text-[var(--text-secondary)] font-mono">
                    Esc
                  </kbd>{" "}
                  to close
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
