"use client";

import { useState, useCallback, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useGallery } from "@/lib/useContent";
import type { GalleryItem } from "@/data/gallery";

export function Gallery() {
  const gallery = useGallery();
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const closeLightbox = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i - 1 + gallery.length) % gallery.length
      ),
    [gallery.length]
  );

  const next = useCallback(
    () =>
      setActiveIndex((i) =>
        i === null ? null : (i + 1) % gallery.length
      ),
    [gallery.length]
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (activeIndex === null) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeIndex, closeLightbox, prev, next]);

  // Lock body scroll while the lightbox is open
  useEffect(() => {
    document.body.style.overflow = activeIndex !== null ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [activeIndex]);

  const active: GalleryItem | null =
    activeIndex === null ? null : gallery[activeIndex] ?? null;

  return (
    <>
      {/* Page Header */}
      <section
        className="py-16 lg:py-24 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]"
        aria-labelledby="page-title"
      >
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <Link
              to="/news-and-events"
              className="inline-flex items-center gap-2 text-sm text-[var(--text-tertiary)] hover:text-[var(--accent-primary)] transition-colors mb-6"
            >
              <ChevronLeft className="w-4 h-4" aria-hidden="true" />
              Back to News & Events
            </Link>
            <p className="text-sm font-medium text-[var(--accent-primary)] uppercase tracking-wider mb-3">
              Gallery
            </p>
            <h1
              id="page-title"
              className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-[var(--text-primary)] tracking-tight mb-4"
            >
              Lab in Action
            </h1>
            <p className="text-lg text-[var(--text-secondary)] max-w-3xl leading-relaxed">
              A collection of moments from our workshops, field deployments, and
              everyday research life at Smart Lab.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 lg:py-24" aria-label="All gallery photos">
        <div className="mx-auto max-w-[1400px] px-4 md:px-8">
          {gallery.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center text-[var(--text-tertiary)]"
            >
              No photos to show yet.
            </motion.div>
          ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
            {gallery.map((item, index) => (
              <motion.figure
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  delay: (index % 3) * 0.05,
                  ease: [0.25, 0.46, 0.45, 0.94],
                }}
                className="group"
              >
                <button
                  type="button"
                  onClick={() => setActiveIndex(index)}
                  className="block w-full overflow-hidden rounded-xl border border-[var(--border-primary)] bg-[var(--bg-tertiary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-primary)]"
                  aria-label={`View ${item.caption}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.alt ?? item.caption}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                </button>
                <figcaption className="px-1 pt-3 text-sm text-[var(--text-secondary)] leading-snug">
                  {item.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
          )}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[70] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={active.caption}
            onClick={closeLightbox}
          >
            <motion.figure
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.2 }}
              className="max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="overflow-hidden rounded-xl bg-[var(--bg-tertiary)]">
                <img
                  src={active.src}
                  alt={active.alt ?? active.caption}
                  className="w-full max-h-[70vh] object-contain"
                />
              </div>
              <figcaption className="mt-4 text-center text-white/90 text-sm md:text-base leading-snaxed">
                {active.caption}
              </figcaption>

              <div className="mt-3 flex items-center justify-center gap-4 text-white/60 text-xs">
                <span>
                  {(activeIndex ?? 0) + 1} / {gallery.length}
                </span>
              </div>
            </motion.figure>

            {/* Controls */}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                closeLightbox();
              }}
              className="absolute top-4 right-4 p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Close"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                prev();
              }}
              className="absolute left-2 md:left-6 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-7 h-7" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                next();
              }}
              className="absolute right-2 md:right-6 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
              aria-label="Next image"
            >
              <ChevronRight className="w-7 h-7" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
